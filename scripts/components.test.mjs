import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SHIPPED } from "./build-components.mjs";

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const css = readFileSync(path.join(dist, "components.css"), "utf8");
const tokenNames = new Set([...readFileSync(path.join(dist, "tokens.css"), "utf8").matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const load = async (name) => (await import(path.join(dist, "components", `${name}.mjs`)))[name];
const render = (Component, props) => renderToStaticMarkup(h(Component, props));

// Props that exercise every variant of a component; one entry per shipped component.
const SAMPLES = {
  Button: [{ children: "Read the docs" }, { variant: "accent", size: "lg", block: true, href: "/x", iconLeft: h("i"), children: "Go" }],
};

test("components.css uses tokens only and loads nothing", () => {
  const used = new Set([...css.matchAll(/var\(\s*(--[a-z0-9-]+)/g)].map((m) => m[1]));
  assert.deepEqual([...used].filter((t) => !tokenNames.has(t)), [], "undeclared token");
  const px = [...css.matchAll(/(-?\d*\.?\d+)px/g)].map((m) => m[1]).filter((v) => !["0", "1", "-1"].includes(v));
  assert.deepEqual(px, [], "literal px value");
  assert.doesNotMatch(css, /url\(|@import|expression\(|!important|var\(--[a-z0-9-]+\s*,/);
  assert.match(css, /\.sl-button\[disabled\][^{]*\{[^}]*opacity:\s*var\(--opacity-disabled\)/);
});

test("shipped components render no style attribute and no style element", async () => {
  for (const [, name] of SHIPPED) {
    const Component = await load(name);
    for (const props of SAMPLES[name]) {
      const html = render(Component, props);
      assert.ok(html.length > 0, name);
      assert.doesNotMatch(html, /\sstyle=|<style\b/i, name);
    }
  }
});

test("every class a component renders is defined in components.css", async () => {
  const declared = new Set([...css.matchAll(/\.(sl-[a-z0-9_-]+)/g)].map((m) => m[1]));
  for (const [, name] of SHIPPED) {
    const Component = await load(name);
    for (const props of SAMPLES[name]) {
      for (const [, attr] of render(Component, props).matchAll(/ class="([^"]*)"/g)) {
        for (const cls of attr.split(" ")) if (cls.startsWith("sl-")) assert.ok(declared.has(cls), `${name}: .${cls} is not in components.css`);
      }
    }
  }
});

test("each compiled component has a .d.ts declaring its exports and no style prop", async () => {
  for (const [, name] of SHIPPED) {
    const types = readFileSync(path.join(dist, "components", `${name}.d.ts`), "utf8");
    const declared = new Set([...types.matchAll(/export\s+(?:function|const)\s+(\w+)/g)].map((m) => m[1]));
    assert.deepEqual(Object.keys(await import(path.join(dist, "components", `${name}.mjs`))).sort(), [...declared].sort(), name);
    assert.doesNotMatch(types, /\bstyle\??:/);
  }
});

test("Button: default, every variant and size are classes on a button", async () => {
  const Button = await load("Button");
  assert.match(render(Button, { children: "Read the docs" }), /^<button class="sl-button sl-button--primary sl-button--md" type="button">Read the docs<\/button>$/);
  for (const variant of ["primary", "accent", "solid", "secondary", "ghost"]) {
    assert.match(render(Button, { variant }), new RegExp(`sl-button--${variant}(?![-\\w])`));
    assert.match(css, new RegExp(`\\.sl-button--${variant}[\\s.{,:]`));
  }
  for (const size of ["sm", "md", "lg"]) assert.match(render(Button, { size }), new RegExp(`sl-button--${size}(?![-\\w])`));
  assert.match(render(Button, { block: true }), /sl-button--block/);
  assert.match(render(Button, { variant: "nope", size: "nope" }), /sl-button--primary sl-button--md/);
});

test("Button: href renders one anchor, as renders the given element", async () => {
  const Button = await load("Button");
  const link = render(Button, { href: "/docs", children: "Go" });
  assert.match(link, /^<a class="sl-button [^"]*" href="\/docs">Go<\/a>$/);
  assert.doesNotMatch(link, /<button/);
  assert.match(render(Button, { as: "div", href: "/docs" }), /^<div class="sl-button [^"]*" href="\/docs">/);
});

test("Button: className is appended, a disabled link is aria-disabled, icons are wrapped", async () => {
  const Button = await load("Button");
  assert.match(render(Button, { className: "hero-cta" }), /class="sl-button sl-button--primary sl-button--md hero-cta"/);
  assert.match(render(Button, { href: "/x", disabled: true }), /aria-disabled="true"/);
  assert.match(render(Button, { disabled: true }), /<button[^>]*disabled=""/);
  assert.match(render(Button, { iconLeft: h("i"), children: "Go" }), /<span class="sl-button__icon"><i><\/i><\/span>Go/);
  assert.match(css, /\.sl-button--primary:hover/);
  assert.match(css, /\.sl-button:focus-visible/);
});
