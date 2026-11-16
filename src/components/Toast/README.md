Navy notification pill for events — a friend finished a game, a territory changed hands.
```vue
<Toast tone="capture" title="Маша захватила «Северный лес»">+3 территории за Hollow Knight</Toast>
```
Navy in light theme, navy-700 with border in dark (`--surface-floating`); tone sets the icon color.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tone` | `info` \| `success` \| `danger` \| `capture` | `info` | Sets the icon colour; `capture` is the amber flag for territory taken |
| `title` | string | — | Main line |
| `closable` | boolean | `false` | Shows a close button that emits `close` |

The default slot is the secondary line.

## Guidelines

- Navy in the light theme, navy-700 with a border in dark (`--surface-floating`).
- Use for events that happen to someone else or in the background; confirmations of the user's own action belong next to the control.
