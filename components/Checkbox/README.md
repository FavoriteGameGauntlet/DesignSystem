Amber-filled checkbox — achievements, rules agreement, multi-select lists.
```jsx
<Checkbox checked={done} onChange={setDone} label="Финальный босс" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `checked` | boolean | — | Controlled value |
| `onChange` | `(checked: boolean) => void` | — | Receives the new value, not an event |
| `label` | node | — | Text next to the box |
| `disabled` | boolean | `false` | |

## Guidelines

- For achievements, agreement and multi-select lists; a single immediate setting is a `Switch`.
