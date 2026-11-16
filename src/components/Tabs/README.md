Section switcher; active tab gets the amber bar.
```vue
<Tabs v-model="tab" :items="[{ value: 'all', label: 'Все', count: 12 }, 'В процессе']" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | `Array<string \| {value, label, count?}>` | — | A string is its own value and label |
| `v-model` | string | — | `value` of the active item |
| `variant` | `underline` \| `pill` | `underline` | `underline` = amber bar under the active tab (page sections); `pill` = segmented control |

## Guidelines

- Bind the active item with `v-model`.
