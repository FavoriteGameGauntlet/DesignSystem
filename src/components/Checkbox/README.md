Amber-filled checkbox — achievements, rules agreement, multi-select lists.
```vue
<Checkbox v-model="done" label="Финальный босс" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `v-model` | boolean | `false` | Checked state |
| `label` | string | — | Text next to the box |
| `disabled` | boolean | `false` | |

## Guidelines

- For achievements, agreement and multi-select lists; a single immediate setting is a `Switch`.
