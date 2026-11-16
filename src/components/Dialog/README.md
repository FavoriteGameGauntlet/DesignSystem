Modal with 20px radius, navy-blur overlay and a sunken action footer.
```vue
<Dialog title="Отметить прохождение" @close="close">
	…
	<template #actions><Button>Готово</Button></template>
</Dialog>
```
`inline` renders the box only.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | boolean | `true` | Renders nothing when false |
| `title` | string | — | Heading in the box |
| `closable` | boolean | `true` | Shows the × button; the button and a click on the overlay emit `close` |
| `width` | number \| string | `480` | Box width in px, or any CSS length |
| `inline` | boolean | `false` | Renders the box only, without the fixed overlay |

Slots: default (the body) and `actions` (footer buttons, right-aligned on a sunken strip). Event: `close`.

## Guidelines

- The overlay is a fixed layer with a navy blur; use `inline` only in previews and documentation.
- Put the confirming `Button` last in `actions`, the quiet one before it.
