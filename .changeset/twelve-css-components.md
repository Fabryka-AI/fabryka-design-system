---
"@fabryka-ai/design-system": minor
---

Add twelve class-based React components: Button, IconButton, Card, Tag, StatusBadge, Input,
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
