A single territory on the map — pointy-top hexagon filled with the owner's color.
```jsx
<HexTile color="var(--player-1)" label="3" selected />
```
Neutral when no `color`; `contested` adds hatching.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `color` | string | `var(--territory-neutral)` | Owner colour, `var(--player-N)`; neutral when omitted |
| `size` | number | `56` | Width in px; height is width × 1.1547 |
| `label` | node | — | Centred text |
| `selected` | boolean | `false` | Selection outline |
| `contested` | boolean | `false` | Diagonal hatching for a disputed territory |
| `onClick` | `() => void` | — | |

## Guidelines

- The only pointy-top hexagon, built from `--hex-clip`; it is the map's unit.
- Fill with a player colour; do not tint it with state colours.
