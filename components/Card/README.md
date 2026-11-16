Rounded 14px surface with 1px subtle border and soft navy shadow; the base for every panel.
```jsx
<Card interactive accent="var(--player-2)">…</Card>
```
`accent` draws the short top bar echoing the logo's amber stroke.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `padding` | number \| string | `20` | Inner padding |
| `interactive` | boolean | `false` | Hover lift for clickable cards |
| `accent` | boolean \| string | `false` | Short top bar: `true` = amber, or any CSS colour such as `var(--player-2)` |
| `elevated` | boolean | `false` | Stronger shadow |

## Guidelines

- The base for every panel: 14px radius, 1px subtle border, soft navy shadow.
- Use `accent` as a single short bar, not a full border; a player colour ties the card to its owner.
- Make a card `interactive` only if it is clickable as a whole.
