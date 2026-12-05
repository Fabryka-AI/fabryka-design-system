import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import assert from "node:assert/strict";
import { SHIPPED } from "./build-components.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));

const COMPONENT_FILES = ["dist/components.css", ...SHIPPED.map(([, name]) => `dist/components/${name}.mjs`), ...SHIPPED.map(([, name]) => `dist/components/${name}.d.ts`)];
const EXPECTED_FILES = new Set([
  "package.json",
  "README.md",
  "LICENSE",
  "LICENSE.brand",
  "NOTICE",
  "dist/tokens.css",
  "dist/tokens.scoped.css",
  "design-system/readme.md",
  "design-system/assets/README.md",
  "design-system/assets/fabryka-mark.svg",
  "design-system/assets/fabryka-mark-ink.svg",
  "design-system/assets/fabryka-mark-paper.svg",
  "design-system/assets/fabryka-lockup-ink.svg",
  "design-system/assets/fabryka-lockup-paper.svg",
  ...COMPONENT_FILES,
]);

function packedFiles() {
  const out = JSON.parse(execFileSync("npm", ["pack", "--dry-run", "--json"], { cwd: root, encoding: "utf8" }));
  const files = out[0].files?.map((f) => f.path) ?? [];
  return files;
}

function globMatches(pattern, file) {
  // `files` supports only * and ** globs; the package uses bare * only.
  const re = new RegExp("^" + pattern.split("*").map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*") + "$");
  return re.test(file);
}

test("tarball contains exactly the intended files", () => {
  const packed = packedFiles();
  assert.deepEqual(
    new Set(packed),
    EXPECTED_FILES,
    `pack drift: ${packed.filter((f) => !EXPECTED_FILES.has(f))} unexpected, ${[...EXPECTED_FILES].filter((f) => !packed.includes(f))} missing`,
  );
});

test("every brand SVG on disk is covered by files globs and named in LICENSE.brand", () => {
  const assetsDir = path.join(root, "design-system", "assets");
  const brandSvgs = readdirSync(assetsDir).filter((f) => f.startsWith("fabryka-") && f.endsWith(".svg"));
  assert.ok(brandSvgs.length > 0, "expected at least one fabryka-*.svg under design-system/assets");
  const brand = readFileSync(path.join(root, "LICENSE.brand"), "utf8");
  const globs = pkg.files.filter((f) => f.includes("assets/fabryka"));
  for (const file of brandSvgs.map((f) => `design-system/assets/${f}`)) {
    assert.ok(
      globs.some((glob) => globMatches(glob, file)),
      `${file} is not matched by any files glob: a brand asset could ship outside the package`,
    );
    assert.ok(brand.includes(path.basename(file)), `${path.basename(file)} is not named in LICENSE.brand: it would ship outside the CC BY-NC layer`);
  }
});
