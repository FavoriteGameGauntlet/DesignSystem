Modal with 20px radius, navy-blur overlay and a sunken action footer.
```jsx
<Dialog title="Отметить прохождение" onClose={close} actions={<Button>Готово</Button>}>…</Dialog>
```
`inline` renders the box only.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | boolean | `true` | Renders nothing when false |
| `title` | node | — | Heading in the box |
| `actions` | node | — | Footer buttons, right-aligned on a sunken strip |
| `onClose` | `() => void` | — | Close handler |
| `width` | number | `480` | Box width in px |
| `inline` | boolean | `false` | Renders the box only, without the fixed overlay |

## Guidelines

- The overlay is a fixed layer with a navy blur; use `inline` only in previews and documentation.
- Put the confirming `Button` last in `actions`, the quiet one before it.
