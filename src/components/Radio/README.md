Single-choice radio with amber dot.
```vue
<Radio v-model="len" name="len" value="short" label="До 10 часов" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | string | — | Value of this option; required |
| `v-model` | string | — | `value` of the selected option in the group |
| `name` | string | — | Group name |
| `label` | string | — | |
| `disabled` | boolean | `false` | |

## Guidelines

- Use a group of two to five options; more than that is a `Select`.
