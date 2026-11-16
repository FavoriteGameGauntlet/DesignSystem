Native select styled like Input, with chevron.
```vue
<Select v-model="platform" label="Платформа" :options="['PC', 'PS5', 'Switch']" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `v-model` | string | — | Selected `value` |
| `options` | `Array<string \| {value, label}>` | — | A string is its own value and label |
| `label` | string | — | |
| `hint` | string | — | |
| `error` | string | — | |
| `placeholder` | string | — | Empty first option |

All native `<select>` attributes pass through.

## Guidelines

- Same height, label and error behaviour as `Input`, so the two sit side by side in a form.
