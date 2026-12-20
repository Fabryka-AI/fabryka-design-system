# PromoBand
Full-width band that points to one destination (community, API, a course) between page sections.

```jsx
<PromoBand kicker="Laboratory" title="INT4 vs FP8 batching efficiency"
  icon={<Icon name="arrow-right" size={24} />}
  actions={<Button variant="secondary" href="/lab">Read the docs</Button>}>
  One or two sentences about the destination.
</PromoBand>
```

The caller supplies every word, the icon and the actions, and positions the band with `className`
(for example a full-bleed margin). The band sets only vertical padding: inline padding and alignment
with the page gutter are the caller's. The icon is decorative and keeps its own paint; a fill-based
mark should set `fill="currentColor"`. Keep one band per destination and never stack two bands.
