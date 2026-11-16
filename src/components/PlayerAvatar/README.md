Hexagonal participant avatar in the player's territory color.
```vue
<PlayerAvatar name="Маша К" color="var(--player-2)" :size="40" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | string | — | Initials are taken from it |
| `color` | string | `var(--player-1)` | Player colour, `var(--player-N)` |
| `size` | number | `40` | Width in px; height is width × 1.1 |
| `src` | string | — | Photo URL; initials when omitted |
| `ring` | boolean | `false` | Coloured hex ring around a photo or initials |

## Guidelines

- A hexagon in the participant's territory colour, so one person has one colour on cards, map and leaderboard.
