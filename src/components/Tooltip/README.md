Small navy hover hint — icon buttons, map tiles.
```vue
<Tooltip content="Нейтральная территория"><HexTile /></Tooltip>
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `content` | string | — | Text of the hint |
| `placement` | `top` \| `bottom` | `top` | |
| default slot | — | — | The element it points at |

## Guidelines

- Opens on hover and keyboard focus, so the child must be focusable or wrap a focusable element.
- Short noun phrases only; never put the sole instance of important information in a tooltip.
