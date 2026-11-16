Small uppercase status label — game status, week, "new".
```vue
<Badge tone="success" dot>Пройдено</Badge>
```
Tones: neutral, accent, navy, success, danger, info.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tone` | `neutral` \| `accent` \| `navy` \| `success` \| `danger` \| `info` | `neutral` | Colour of the label; `success`, `danger`, `info` use the semantic tokens |
| `dot` | boolean | `false` | Leading status dot |

## Guidelines

- Use for state (game status, week, "new"), never for actions: a Badge is not clickable.
- Keep to one or two words; the label is set uppercase.
- Pick the tone by meaning: `success` finished, `danger` dropped, `info` in progress, `accent` highlights.
