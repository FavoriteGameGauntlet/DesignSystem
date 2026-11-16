On/off toggle for settings (notifications, spoiler mode).
```jsx
<Switch checked={on} onChange={setOn} label="Скрывать спойлеры" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `checked` | boolean | — | Controlled value |
| `onChange` | `(checked: boolean) => void` | — | Receives the new value |
| `label` | node | — | |
| `disabled` | boolean | `false` | |

## Guidelines

- For settings that take effect at once (notifications, spoiler mode); a choice submitted with a form is a `Checkbox`.
