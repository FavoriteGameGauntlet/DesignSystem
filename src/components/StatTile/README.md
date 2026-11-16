Big-number stat for dashboards — territories, hours, games finished.
```vue
<StatTile label="Территории" value="12" suffix="/37" icon="hexagon" delta="+3" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | — | Caption; required |
| `value` | string \| number | — | The big number; required |
| `suffix` | string | — | Small amber unit after the value (`/37`, `ч`) |
| `icon` | string | — | Lucide icon name |
| `delta` | string | — | Change indicator such as `+2` or `-1` |
| `inverse` | boolean | `false` | Navy fill |

## Guidelines

- For dashboards: territories, hours, games finished. One number per tile.
