Section switcher; active tab gets the amber bar.
```jsx
<Tabs items={[{value:'all',label:'Все',count:12},'В процессе']} value={tab} onChange={setTab} />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | `Array<string \| {value, label, count?}>` | — | A string is its own value and label |
| `value` | string | — | Active item; required |
| `onChange` | `(value: string) => void` | — | |
| `variant` | `underline` \| `pill` | `underline` | `underline` = amber bar under the active tab (page sections); `pill` = segmented control |

## Guidelines

- Controlled: keep `value` in state and update it from `onChange`.
