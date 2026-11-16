Pill chip for genres, platforms and filters.
```vue
<Tag selected interactive @click="toggle">RPG</Tag>
```
`selected` fills navy; `removable` adds a ×.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `selected` | boolean | `false` | Filled navy, for active filter chips |
| `interactive` | boolean | `false` | Pointer cursor and hover fill; listen to `click` on the chip itself |
| `removable` | boolean | `false` | Adds a × that emits `remove` |

Span attributes such as `@click` pass through.

## Guidelines

- A Tag is a chip you can act on (filter, remove); a status label is a `Badge`.
- Toggle `selected` from the click handler of the chip to build a filter row.
