# PromoBand
Full-width band that points to one destination (community, API, a course) between page sections.

```jsx
<PromoBand kicker="Community" title="Meet the community" icon={<DiscordMark aria-hidden="true" />}
  actions={<a className="button" href="https://discord.example">Join the community ↗</a>}>
  Everyday conversation, questions and collaboration.
</PromoBand>
```

The caller supplies every word, the icon and the actions, and positions the band with `className`
(for example a full-bleed margin). Keep one band per destination and never stack two bands.
