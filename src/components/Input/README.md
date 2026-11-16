Text field with uppercase label, hint and error; 44px tall, amber focus ring.
```vue
<Input v-model="name" label="Название игры" icon="search" placeholder="Hades, Celeste…" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | — | Uppercase caption above the field |
| `hint` | string | — | Helper line below |
| `error` | string | — | Message below; turns the border red |
| `v-model` | string \| number | — | Field value |
| `icon` | string | — | Leading Lucide icon |

All native `<input>` attributes pass through.

## Guidelines

- 44px tall with an amber focus ring; always give it a `label`.
- Show `error` after the person has left the field, not while typing.
