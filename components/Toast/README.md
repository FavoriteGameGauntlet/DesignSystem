Navy notification pill for events — a friend finished a game, a territory changed hands.
```jsx
<Toast tone="capture" title="Маша захватила «Северный лес»">+3 территории за Hollow Knight</Toast>
```
Navy in light theme, navy-700 with border in dark (`--surface-floating`); tone sets the icon color.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tone` | `info` \| `success` \| `danger` \| `capture` | `info` | Sets the icon colour; `capture` is the amber flag for territory taken |
| `title` | node | — | Main line |
| `onClose` | `() => void` | — | Shows a close button |

`children` is the secondary line.

## Guidelines

- Navy in the light theme, navy-700 with a border in dark (`--surface-floating`).
- Use for events that happen to someone else or in the background; confirmations of the user's own action belong next to the control.
