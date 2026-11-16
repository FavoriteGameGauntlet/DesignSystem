On/off toggle for settings (notifications, spoiler mode).
```vue
<Switch v-model="on" label="Скрывать спойлеры" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `v-model` | boolean | `false` | On/off state |
| `label` | string | — | |
| `disabled` | boolean | `false` | |

## Guidelines

- For settings that take effect at once (notifications, spoiler mode); a choice submitted with a form is a `Checkbox`.
