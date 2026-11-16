Single-choice radio with amber dot.
```jsx
<Radio name="len" value="short" checked={v==='short'} onChange={setV} label="До 10 часов" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | string | — | Value of this option; required |
| `checked` | boolean | — | Controlled value |
| `onChange` | `(value: string) => void` | — | Receives the option's `value` |
| `name` | string | — | Group name |
| `label` | node | — | |
| `disabled` | boolean | `false` | |

## Guidelines

- Use a group of two to five options; more than that is a `Select`.
