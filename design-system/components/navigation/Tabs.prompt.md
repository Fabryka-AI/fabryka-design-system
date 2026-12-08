# Tabs
Numbered tab rail (01 / 02 / 03) with a red active underline — for product/section switching.

```jsx
<Tabs
  tabs={["Production", "Laboratory", "CodeSOTA"]}
  aria-label="Environment"
  renderPanel={(value) => <EnvironmentDetails environment={value} />}
/>
```

Pass `numbered={false}` only in dense UI where the indices would crowd.

Use Left and Right Arrow to move focus and Enter or Space to activate the focused tab.
Omit `renderPanel` for a standalone group of selection buttons.
