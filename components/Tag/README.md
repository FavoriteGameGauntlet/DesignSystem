Pill chip for genres, platforms and filters.
```jsx
<Tag selected onClick={toggle}>RPG</Tag>
```
`selected` fills navy; `onRemove` adds a × .

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `selected` | boolean | `false` | Filled navy, for active filter chips |
| `onRemove` | `() => void` | — | Adds a × and calls back when it is pressed |

Span attributes such as `onClick` pass through.

## Guidelines

- A Tag is a chip you can act on (filter, remove); a status label is a `Badge`.
- Toggle `selected` from the click handler of the chip to build a filter row.
