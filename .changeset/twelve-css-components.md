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
