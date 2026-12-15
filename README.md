# @fabryka-ai/design-system

The Fabryka AI design system: production CSS design tokens, thirteen class-based
React components and the official brand asset SVGs behind
[fabryka.ai](https://fabryka.ai). It ships three exports: tokens
(`tokens.css` / `tokens.scoped.css`), components (`components.css` and
`components/<Name>`) and the brand SVGs (`brand/<file>.svg`). The full identity
description, guidelines, component sources and the `fabryka-design` AI skill live in
[`design-system/`](design-system/readme.md); the brand SVGs in
[`design-system/assets/`](design-system/assets/README.md).

## Install

```bash
npm install @fabryka-ai/design-system
```

The package ships CSS custom properties, class-based React components and the
brand SVGs:

- `@fabryka-ai/design-system/tokens.css` — tokens on `:root` and `[data-theme="carbon"]`
- `@fabryka-ai/design-system/tokens.scoped.css` — the same tokens scoped under
  `[data-fabryka-ds]`, for a page that cannot own `:root`. Import one or the
  other, never both.
- `@fabryka-ai/design-system/components.css` — the styles for the thirteen
  components. Import after `tokens.css`.
- `@fabryka-ai/design-system/components/<Name>` — a component module, e.g.
  `components/Button` (see [Components](#components)).
- `@fabryka-ai/design-system/brand/<file>.svg` — the official Fabryka marks and
  lockups (see [License](#license)).

## Use

```css
@import "@fabryka-ai/design-system/tokens.css";
```

Consume semantic roles (`--surface`, `--text-body`, `--text-accent`, `--space-*`,
`--size-*`, `--weight-*`, `--radius-*`, `--z-*`) rather than the palette. The
palette names are compatibility aliases.

## Components

Thirteen React components render class names only — no `style` attributes, no `<style>`
elements, no external requests — so they work under a nonce Content Security Policy.

```css
@import "@fabryka-ai/design-system/tokens.css";
@import "@fabryka-ai/design-system/components.css";
```

```jsx
import { Button } from "@fabryka-ai/design-system/components/Button";

<Button variant="primary" href="/docs">Read the docs</Button>
```

Load `tokens.css` before `components.css`. `react` is a peer dependency (`>=18`). Pass
`className` to position a component; never target its `sl-*` classes. `Tabs` is a client
component (`"use client"`); the others also render on the server. Labels and messages are
always supplied by the application.

## Build and test

```bash
npm run build:tokens     # regenerate dist/tokens.css and dist/tokens.scoped.css
npm run test:tokens      # node:test — build, hygiene and contrast gates
npm run build:components # compile the thirteen components and regenerate dist/components.css
npm run test:types       # TypeScript checks of public component imports
npm run test:components  # node:test — rendering, exports map and hygiene gates
npm run sync:manifest    # regenerate design-system/_ds_manifest.json and _adherence.oxlintrc.json
npm run build            # regenerate design-system/_ds_bundle.js after changing component sources
npm run check            # verify source hashes and load all exported components
```

`dist/` is generated and git-ignored. Run `build:tokens` before `npm pack`; the
`prepack` script does it, but a consistency check on CI needs the files on disk.

## Versioning

Releases go through [Changesets](https://github.com/changesets/changesets) and are
published from CI with [npm provenance](https://docs.npmjs.com/generating-provenance-statements).
While the package is below 1.0: additions are minor bumps, fixes and alias changes
are patch bumps, and a token removal or rename is a documented breaking change
released as a minor bump. The changelog must state every token that changed and
every component prop that changed. History: the 0.1.x line continues from `@slayerlabs/ui-design` (see CHANGELOG and
NOTICE); 0.1.2 is the first release under this name and license, with tokens
identical to 0.1.1.

## License

Two layers, © 2026 Fabryka AI:

- **Code, tokens and scripts:** [PolyForm Noncommercial License 1.0.0](LICENSE) —
  free to use, change and share for noncommercial purposes. Commercial use
  requires a separate agreement with Fabryka AI (dual licensing remains open).
- **Brand asset SVGs** (the factory symbol marks and lockups under
  `design-system/assets/`): [CC BY-NC 4.0](LICENSE.brand) with attribution.

The Fabryka name, logo, wordmark and factory symbol are the property of Fabryka
AI; no trademark rights are granted and no endorsement or affiliation may be
claimed. Details in [NOTICE](NOTICE), which also carries the plain-text
`Required Notice:` line the license terms reference.

## Contributing

Issues and pull requests are welcome. House rule (mirrors the consuming
application's standard): a component belongs in the design system only if it
knows nothing about Fabryka — it imports nothing from an app framework, contains
no copy, and knows no menu, API, operator data or logo. The application supplies
translated text and branding. Contributions are accepted under the project's
licenses above.
