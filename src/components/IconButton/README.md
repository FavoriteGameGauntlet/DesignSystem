Square icon-only button for toolbars, card actions, close buttons.
```vue
<IconButton icon="x" label="Закрыть" />
```
Variants ghost (default), outline, primary (amber), secondary (navy). Always pass `label`.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `icon` | string | — | Lucide icon name |
| `label` | string | — | Accessible name, also the tooltip title; required |
| `size` | `sm` \| `md` \| `lg` | `md` | |
| `variant` | `ghost` \| `outline` \| `primary` \| `secondary` | `ghost` | `primary` is amber, `secondary` is navy |

## Guidelines

- Always pass `label`; the icon alone is not a name.
- Use for toolbars, card actions and close buttons; a visible text action is a `Button`.
