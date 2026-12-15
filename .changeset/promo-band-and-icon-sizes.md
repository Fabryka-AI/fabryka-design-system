---
"@fabryka-ai/design-system": minor
---

Add the `PromoBand` component and three icon size tokens.

- `PromoBand` (`components/PromoBand`): a full-width band on `--surface-sunken` with an optional
  mono kicker, a heading that names the section (`headingLevel` 2–6, default 2), short text
  (`children`), a decorative framed `icon` (hidden from assistive technology) and caller-supplied
  `actions`. It contains no copy; the caller positions it with `className`. The body and the actions
  share one row and the actions wrap below the body when the row is narrower than `--col-min-field`.
- New tokens: `--icon-xs` (12px, inline disclosure glyphs), `--icon-sm` (16px, control glyphs) and
  `--icon-md` (24px, standalone marks such as social icons). No token changed or was removed.
