import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as babel from "@babel/core";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// The single list of shipped components; later tasks append to it.
export const SHIPPED = [["core", "Button"], ["core", "IconButton"], ["core", "Card"], ["core", "Tag"], ["core", "StatusBadge"], ["core", "PromoBand"], ["forms", "Input"], ["forms", "Select"], ["forms", "Checkbox"], ["forms", "Radio"], ["forms", "Switch"], ["navigation", "Tabs"], ["navigation", "SectionMarker"]];

export function buildComponentsCss() {
  return SHIPPED.map(([group, name]) =>
    readFileSync(path.join(root, "design-system", "components", group, `${name}.css`), "utf8"),
  ).join("\n");
}

export function compileComponents() {
  return SHIPPED.map(([group, name]) => {
    const file = path.join(root, "design-system", "components", group, `${name}.jsx`);
    const source = readFileSync(file, "utf8");
    const code = babel.transformSync(source, {
      filename: file,
      configFile: false,
      babelrc: false,
      plugins: [["@babel/plugin-transform-react-jsx", { runtime: "classic" }]],
    }).code;
    return { name, code };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = path.join(root, "dist");
  mkdirSync(path.join(dist, "components"), { recursive: true });
  writeFileSync(path.join(dist, "components.css"), buildComponentsCss());
  for (const { name, code } of compileComponents()) {
    writeFileSync(path.join(dist, "components", `${name}.mjs`), code);
  }
  for (const [group, name] of SHIPPED) {
    copyFileSync(
      path.join(root, "design-system", "components", group, `${name}.d.ts`),
      path.join(dist, "components", `${name}.d.ts`),
    );
  }
}
