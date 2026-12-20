import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SHIPPED } from "./build-components.mjs";

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const root = path.resolve(dist, "..");
const css = readFileSync(path.join(dist, "components.css"), "utf8");
const tokenNames = new Set([...readFileSync(path.join(dist, "tokens.css"), "utf8").matchAll(/(--[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const load = async (name) => (await import(path.join(dist, "components", `${name}.mjs`)))[name];
const render = (Component, props) => renderToStaticMarkup(h(Component, props));

// Props that exercise every variant of a component; one entry per shipped component.
const SAMPLES = {
  Button: [{ children: "Read the docs" }, { variant: "accent", size: "lg", block: true, href: "/x", iconLeft: h("i"), children: "Go" }],
  IconButton: [{ icon: h("i"), label: "Copy" }, { icon: h("i"), label: "Open", variant: "ghost", size: "sm" }],
  Card: [{ children: "Body" }, { label: "Machine", index: "004", tone: "carbon", hoverable: true, children: "Body" }],
  Tag: [{ children: "AWQ" }, { tone: "outlineRed", size: "sm", children: "CTX" }],
  StatusBadge: [{ state: "running", label: "Running" }, { state: "fail", label: "Fail", showDot: false }],
  Input: [{ label: "API key", prefix: "sk-", suffix: "TOK", placeholder: "fbk" }, { label: "Endpoint", error: "Unreachable", size: "sm" }],
  Select: [{ label: "Route", options: ["agents", "chat"] }],
  Checkbox: [{ label: "Stream", defaultChecked: true, hint: "SSE" }, { label: "Off", disabled: true }],
  Radio: [{ name: "quant", options: [{ value: "fp8", label: "FP8" }, "awq"], defaultValue: "awq" }],
  Switch: [{ label: "Autosave", defaultChecked: true }, { checked: false, onChange: () => {} }],
  Tabs: [{ tabs: ["Production", { value: "lab", label: "Laboratory" }], defaultValue: "lab" }, { tabs: ["A"], value: "A", numbered: false }],
  SectionMarker: [{ title: "Measurement" }, { number: "02", title: "Production", meta: "Warsaw", rule: "hair", className: "spine" }],
  PromoBand: [{ title: "Meet the community", children: "Text" }, { kicker: "Community", title: "Meet", icon: h("svg"), actions: h("a", { href: "/x" }, "Join"), headingLevel: 3, className: "band", children: "Text" }],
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

test("a caller-passed style is discarded in every shipped component", async () => {
  for (const [, name] of SHIPPED) {
    const Component = await load(name);
    const html = render(Component, { ...SAMPLES[name][0], style: "color: red" });
    assert.doesNotMatch(html, /\sstyle=/, name);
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

test("Button: className is appended, disabled link variants render native disabled buttons, icons are wrapped", async () => {
  const Button = await load("Button");
  assert.match(render(Button, { className: "hero-cta" }), /class="sl-button sl-button--primary sl-button--md hero-cta"/);
  function RouterLink() {
    throw new Error("A disabled Button must not render its router link");
  }
  for (const as of [undefined, RouterLink]) {
    const html = render(Button, { as, href: "/x", disabled: true, "aria-label": "Settings" });
    assert.match(html, /^<button[^>]*type="button" disabled="" aria-label="Settings"/);
    assert.doesNotMatch(html, /href=/);
  }
  assert.match(render(Button, { disabled: true }), /<button[^>]*disabled=""/);
  assert.match(render(Button, { iconLeft: h("i"), children: "Go" }), /<span class="sl-button__icon"><i><\/i><\/span>Go/);
  assert.match(css, /\.sl-button--primary:hover/);
  assert.match(css, /\.sl-button:focus-visible/);
});

test("IconButton: label becomes aria-label, a string icon is rejected", async () => {
  const IconButton = await load("IconButton");
  assert.match(render(IconButton, { icon: h("i"), label: "Copy" }), /^<button class="sl-icon-button sl-icon-button--secondary sl-icon-button--md" type="button" aria-label="Copy"><i><\/i><\/button>$/);
  assert.match(render(IconButton, { icon: h("i"), label: "Open", variant: "ghost", size: "sm" }), /sl-icon-button--ghost sl-icon-button--sm/);
  assert.throws(() => render(IconButton, { icon: "copy", label: "Copy" }), /IconButton: icon must be a React node/);
  assert.match(css, /\.sl-icon-button:focus-visible/);
});

test("Card: header only with label or index, tone and flags are classes", async () => {
  const Card = await load("Card");
  assert.match(render(Card, { children: "Body" }), /^<div class="sl-card sl-card--paper"><div class="sl-card__body">Body<\/div><\/div>$/);
  assert.match(render(Card, { label: "Machine", index: "004", tone: "carbon", hoverable: true, flush: true, className: "grid-card", children: "Body" }),
    /^<div class="sl-card sl-card--carbon sl-card--hoverable sl-card--flush grid-card"><div class="sl-card__header"><span class="sl-card__label">Machine<\/span><span class="sl-card__index">004<\/span><\/div><div class="sl-card__body">/);
  assert.match(css, /\.sl-card--hoverable:hover/);
});

test("Tag: tones and sizes are classes", async () => {
  const Tag = await load("Tag");
  assert.match(render(Tag, { children: "AWQ" }), /^<span class="sl-tag sl-tag--default sl-tag--md">AWQ<\/span>$/);
  assert.match(render(Tag, { tone: "outlineRed", size: "sm", children: "CTX" }), /sl-tag--outline-red sl-tag--sm/);
});

test("StatusBadge: label is required copy from the caller, the dot animation lives in CSS", async () => {
  const StatusBadge = await load("StatusBadge");
  assert.match(render(StatusBadge, { state: "running", label: "Running" }), /^<span class="sl-status sl-status--running sl-status--pulse"><span class="sl-status__dot"><\/span><span class="sl-status__label">Running<\/span><\/span>$/);
  assert.doesNotMatch(render(StatusBadge, { state: "fail", label: "Fail", showDot: false }), /sl-status__dot|sl-status--pulse/);
  assert.match(css, /@keyframes sl-blink/);
  assert.match(css, /\.sl-status--pulse \.sl-status__dot\s*\{[^}]*animation:/);
});

test("Input: label is tied to the input, hint and error are described", async () => {
  const Input = await load("Input");
  const html = render(Input, { label: "API key", prefix: "sk-", suffix: "TOK", hint: "Stored locally", placeholder: "fbk" });
  const label = /^<label class="sl-field sl-field--md" for="([^"]+)">/.exec(html);
  const input = /<input[^>]*>/.exec(html)[0];
  const messageId = /aria-describedby="([^"]+)"/.exec(input)?.[1];
  assert.ok(label, "root label");
  assert.equal(/ id="([^"]+)"/.exec(input)[1], label[1], "label htmlFor matches the input id");
  assert.match(html, /<span class="sl-field__label">API key<\/span><span class="sl-field__control"><span class="sl-field__prefix">sk-<\/span>/);
  assert.match(input, /class="sl-field__input" id="[^"]+" placeholder="fbk"/);
  assert.equal(messageId, `${label[1]}-message`);
  assert.match(html, /<span class="sl-field__suffix">TOK<\/span>/);
  assert.match(html, /<span class="sl-field__message" id="[^"]+-message">Stored locally<\/span>/);
  assert.match(render(Input, { label: "Endpoint", error: "Unreachable" }), /sl-field--invalid/);
  assert.match(render(Input, { label: "Endpoint", error: "Unreachable" }), /aria-invalid="true"/);
  assert.match(render(Input, { label: "E", size: "sm" }), /sl-field--sm/);
  const external = { id: "endpoint", "aria-describedby": "help details", "aria-invalid": "grammar" };
  assert.match(render(Input, external), /aria-invalid="grammar" aria-describedby="help details"/);
  assert.match(render(Input, { ...external, hint: "Hint" }), /aria-invalid="grammar" aria-describedby="help details endpoint-message"/);
  assert.match(render(Input, { ...external, error: "Bad endpoint" }), /aria-invalid="true" aria-describedby="help details endpoint-message"/);
  assert.match(css, /\.sl-field__control:focus-within/);
});

test("Select: native select with caller options and a CSS chevron", async () => {
  const Select = await load("Select");
  const html = render(Select, { label: "Route", options: ["agents", { value: "chat", label: "Chat" }], defaultValue: "chat" });
  assert.match(html, /^<label class="sl-field sl-field--md" for="([^"]+)">/);
  assert.match(html, /<select class="sl-field__input"[^>]*><option value="agents">agents<\/option><option value="chat"[^>]*>Chat<\/option><\/select><span class="sl-field__chevron" aria-hidden="true"><\/span>/);
  assert.doesNotMatch(html, /▾/);
});

test("Tabs: tablist semantics, active class, client directive", async () => {
  const Tabs = await load("Tabs");
  const html = render(Tabs, {
    tabs: ["Production", { value: "lab", label: "Laboratory" }],
    defaultValue: "lab",
    "aria-label": "Environment",
    renderPanel: (value) => value,
  });
  assert.match(html, /^<div class="sl-tabs" role="tablist" aria-label="Environment">/);
  assert.match(html, /<button[^>]*role="tab"[^>]*aria-selected="true"[^>]*class="sl-tab sl-tab--active"/);
  assert.match(html, /<span class="sl-tab__number" aria-hidden="true">02<\/span><span class="sl-tab__label">Laboratory<\/span>/);
  const selector = render(Tabs, { tabs: ["A"], value: "A", numbered: false });
  assert.match(selector, /role="group"/);
  assert.match(selector, /aria-pressed="true"/);
  assert.doesNotMatch(selector, /sl-tab__number|role="tab"/);
  const active = /<button id="([^"]+)" role="tab" aria-selected="true" aria-controls="([^"]+)" tabindex="0"/.exec(html);
  assert.ok(active);
  assert.ok(html.includes(`<div id="${active[2]}" role="tabpanel" aria-labelledby="${active[1]}" tabindex="0">lab</div>`));
  assert.match(html, /role="tab" aria-selected="false"[^>]*tabindex="-1"/);
  assert.match(html, /role="tabpanel"[^>]*hidden=""/);
  const source = readFileSync(path.join(dist, "components", "Tabs.mjs"), "utf8");
  assert.match(source, /^["']use client["'];/);
});

test("SectionMarker: rule variant and caller className", async () => {
  const SectionMarker = await load("SectionMarker");
  const html = render(SectionMarker, { number: "02", title: "Production", meta: "Warsaw", rule: "hair", className: "spine" });
  assert.match(html, /^<div class="sl-section-marker sl-section-marker--hair spine"><div class="sl-section-marker__rule"><\/div><div class="sl-section-marker__head"><span class="sl-section-marker__number">§02<\/span><span class="sl-section-marker__title">Production<\/span><\/div><span class="sl-section-marker__meta">Warsaw<\/span><\/div>$/);
  assert.match(render(SectionMarker, { title: "X", rule: "nope" }), /sl-section-marker--heavy/);
  assert.match(css, /\.sl-tab:focus-visible/);
});

test("Checkbox, Radio and Switch render native inputs with their state", async () => {
  const Checkbox = await load("Checkbox"), Radio = await load("Radio"), Switch = await load("Switch");
  const box = render(Checkbox, { label: "Stream", defaultChecked: true, hint: "SSE" });
  assert.match(box, /^<label class="sl-checkbox"><input class="sl-checkbox__input" type="checkbox"[^>]*checked=""[^>]*\/><span class="sl-checkbox__label">Stream<\/span><span class="sl-checkbox__hint">SSE<\/span><\/label>$/);
  const radio = render(Radio, { name: "quant", options: ["FP8", "AWQ"], defaultValue: "AWQ" });
  assert.match(radio, /^<div class="sl-radio" role="radiogroup">/);
  assert.equal([...radio.matchAll(/<input[^>]*type="radio"[^>]*name="quant"/g)].length, 2);
  assert.match(radio, /checked=""[^>]*value="AWQ"/);
  assert.match(render(Switch, { label: "Autosave", defaultChecked: true }), /<input[^>]*type="checkbox" role="switch"[^>]*checked=""/);
  assert.doesNotMatch(render(Switch, { checked: false }), />ON<|>OFF</);
  assert.match(css, /\.sl-switch__input:focus-visible/);
  assert.match(css, /\.sl-checkbox__input:focus-visible/);
  assert.match(css, /\.sl-radio__input:focus-visible/);
});

test("PromoBand: a section labelled by its heading, with optional kicker, decorative icon and actions", async () => {
  const PromoBand = await load("PromoBand");
  const full = render(PromoBand, { kicker: "Community", title: "Meet", icon: h("svg"), actions: h("a", { href: "/x" }, "Join"), headingLevel: 3, className: "band", children: "Text" });
  const id = /aria-labelledby="([^"]+)"/.exec(full)[1];
  assert.equal(full, `<section class="sl-promo-band band" aria-labelledby="${id}"><span class="sl-promo-band__icon" aria-hidden="true"><svg></svg></span><div class="sl-promo-band__body"><p class="sl-promo-band__kicker">Community</p><h3 id="${id}" class="sl-promo-band__title">Meet</h3><div class="sl-promo-band__text">Text</div></div><div class="sl-promo-band__actions"><a href="/x">Join</a></div></section>`);
  const bare = render(PromoBand, { title: "Meet", children: "Text" });
  const bareId = /aria-labelledby="([^"]+)"/.exec(bare)[1];
  assert.equal(bare, `<section class="sl-promo-band" aria-labelledby="${bareId}"><div class="sl-promo-band__body"><h2 id="${bareId}" class="sl-promo-band__title">Meet</h2><div class="sl-promo-band__text">Text</div></div></section>`);
  assert.match(render(PromoBand, { title: "X", headingLevel: 7 }), /<h2 /);
  assert.match(css, /\.sl-promo-band__body\s*\{[^}]*flex:\s*1 1 var\(--col-min-field\)/);
  assert.match(css, /\.sl-promo-band__actions\s*\{[^}]*flex:\s*0 1 auto/, "actions shrink and wrap on narrow screens");
  const promoCss = css.slice(css.indexOf(".sl-promo-band"));
  assert.doesNotMatch(promoCss.slice(0, promoCss.indexOf(".sl-promo-band__actions")), /\bfill\s*:/, "the icon keeps its own paint, so outline icons are not filled");
});

test("exactly the thirteen core, forms and navigation components ship", () => {
  assert.deepEqual(SHIPPED.map(([, name]) => name), ["Button", "IconButton", "Card", "Tag", "StatusBadge", "PromoBand", "Input", "Select", "Checkbox", "Radio", "Switch", "Tabs", "SectionMarker"]);
  assert.deepEqual(Object.keys(SAMPLES).sort(), SHIPPED.map(([, name]) => name).sort());
});

test("every shipped component resolves through the package exports map", () => {
  const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
  assert.equal(pkg.exports["./components.css"], "./dist/components.css");
  assert.deepEqual(pkg.exports["./components/*"], { types: "./dist/components/*.d.ts", default: "./dist/components/*.mjs" });
  for (const [, name] of SHIPPED) {
    assert.ok(existsSync(path.join(dist, "components", `${name}.d.ts`)), name);
    assert.ok(existsSync(path.join(dist, "components", `${name}.mjs`)), name);
  }
  assert.deepEqual(pkg.peerDependencies, { react: ">=18" });
});
