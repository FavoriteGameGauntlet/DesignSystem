Rounded progress track — game completion, event timeline, territory share.
```vue
<ProgressBar :value="62" label="Прогресс" show-value />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | number | `0` | Current amount |
| `max` | number | `100` | |
| `color` | string | `var(--accent)` | Fill colour; use a `--player-N` token for per-player progress |
| `size` | `sm` \| `md` \| `lg` | `md` | |
| `label` | string | — | Caption above the track |
| `showValue` | boolean | `false` | Shows the value next to the label |

## Guidelines

- For completion, event timeline and territory share. The fill is amber unless `color` is given.
- Do not use it for waiting of unknown length: it has no indeterminate state.
- `value` is clamped between 0 and `max`.
