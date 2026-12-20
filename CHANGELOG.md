## 0.3.0

### Minor Changes

- d68b62f: Add the `PromoBand` component and three icon size tokens.
  
  - `PromoBand` (`components/PromoBand`): a full-width band on `--surface-sunken` with an optional
    mono kicker, a heading that names the section (`headingLevel` 2–6, default 2), short text
    (`children`), a decorative framed `icon` (hidden from assistive technology) and caller-supplied
    `actions`. It contains no copy; the caller positions it with `className`. The body and the actions
    share one row and the actions wrap below the body when the row is narrower than `--col-min-field`.
  - New tokens: `--icon-xs` (12px, inline disclosure glyphs), `--icon-sm` (16px, control glyphs) and
    `--icon-md` (24px, standalone marks such as social icons). No token changed or was removed.

## 0.2.0

### Minor Changes

- 561514c: Add twelve class-based React components: Button, IconButton, Card, Tag, StatusBadge, Input,
  Select, Checkbox, Radio, Switch, Tabs and SectionMarker. They render no style attributes and
  load nothing from the network. New exports: `./components.css` and `./components/<Name>`.
  `react` (>= 18) is now a peer dependency. Checkbox, Radio and Switch render native inputs;
  `StatusBadge` requires `label`; `Switch` has no `legend`; `Button` accepts `as`; `Card` replaces
  `pad` with `flush`; no component accepts `style` or `wrapStyle`. Adds the token `--opacity-disabled`
  (disabled control opacity).
  
  Breaking changes:
  
  - `IconButton`'s `icon` prop is now a React node; string icon names throw.
  - `Radio`'s `name` and `Checkbox`'s `label` are now required.
  - `Input` and `Select` accept `hint?: React.ReactNode`.
  - `IconButton` renders `aria-label` instead of `title`.
  - `Card`, `Tag` and `StatusBadge` types no longer accept `style`.

## 0.1.3 — 2026-12-05

Pipeline release: first version published by CI over npm trusted publishing (OIDC). No token changes;
the shipped tokens are identical to 0.1.2.

# Changelog

## 0.1.2

### Patch Changes

- 67ec789: First release under the @fabryka-ai scope and the PolyForm Noncommercial license. Existing tokens are content-identical to @slayerlabs/ui-design 0.1.1 (verified byte-for-byte at the seed); adds the three Discord colour tokens ported from ui-design's feat/discord-brand-colour branch.

## 0.1.2 — 2026-12-04

First release under the `@fabryka-ai/design-system` scope and the PolyForm Noncommercial license
(see LICENSE and NOTICE). Every `@slayerlabs/ui-design` 0.1.1 token keeps its unchanged value;
three colour tokens are added. No token was renamed or removed.

### Patch Changes

- 67ec789: First release under the @fabryka-ai scope and the PolyForm Noncommercial license. Existing tokens are content-identical to @slayerlabs/ui-design 0.1.1 (verified byte-for-byte at the seed); adds the three Discord colour tokens ported from ui-design's `feat/discord-brand-colour` branch.

### Added

- `--surface-discord` (`#5865F2`, Discord Blurple), `--surface-discord-hover` (`#4752C4`) and
  `--text-on-discord` (`#FFFFFF`) for links to Discord only. White text gives 4.61:1 on the surface
  and 6.42:1 on the hover surface.

## 0.1.1 — 2026-11-02

Patch release. No token was renamed, removed or added. Every `:root` value is unchanged. In the
`[data-theme="carbon"]` scope `--focus-ring` changes (it was failing WCAG 1.4.11 on `--surface-card`),
and two tokens stop depending on where `data-theme="carbon"` is placed; see below.

### Fixed

- A colour literal is declared once. `--surface-raised` and `--surface-card` are `var(--paper)`,
  `--rule` and `--grey-light` are `var(--paper-4)`, `--ink-2` is `var(--carbon-3)`.
- Synonym tokens are aliases instead of copies of the same value: `--radius-card` → `--radius-0`,
  `--track-mono` → `--track-eyebrow`, `--leading-hero-lead` → `--leading-lead`,
  `--weight-section` → `--weight-medium`, `--weight-feature` → `--weight-semibold`,
  `--size-meta` → `--size-mono`. The weight roles alias the scale steps, not the reverse, so retuning
  a role does not move every generic `--weight-medium` / `--weight-semibold` use.
- Ten declarations in `[data-theme="carbon"]` resolved to their `:root` value and were removed:
  `--border-accent`, `--border-accent-heavy`, `--figure-accent`, `--rule-accent`, `--rule-accent-hover`,
  `--surface-accent-hover`, `--surface-footer`, `--surface-hero`, `--swatch-steel`, `--text-footer`.
  They keep working through `:root`.
- `--focus-ring` in the carbon scope is `var(--text-accent-on-carbon)` (`#F08A68`) instead of `--red`,
  which gave 2.94:1 on `--surface-card` and now gives 7.10:1.
- Two tokens resolved differently on a nested `[data-theme="carbon"]` element than with carbon on
  `<html>`, because a nested element inherits a root-only token already resolved against `:root`.
  `--surface-translucent` is re-declared in carbon, so a nested carbon band gets the dark translucent
  surface. `--rule-on-image` is `var(--paper-4)`-based instead of `var(--rule)`-based, because imagery
  does not change with the theme. Neither token sits inside a carbon section in the app today.

### Added

- `scripts/tokens.mjs`, one reader shared by the token tests, and `scripts/token-hygiene.test.mjs`,
  which fails on a new copied colour literal, a new synonym that copies instead of aliasing, a carbon
  declaration that changes nothing, a root-only token whose value depends on where carbon is applied,
  or a focus ring below 3:1 on any surface.

## 0.1.0

The first tokens-only package: `dist/tokens.css` and `dist/tokens.scoped.css`.
