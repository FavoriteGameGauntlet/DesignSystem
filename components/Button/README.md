Action button with uppercase Exo 2 label; amber `primary` is the single main CTA per view.
```jsx
<Button variant="primary" icon="flag">Захватить</Button>
<Button variant="outline" size="sm">Отмена</Button>
```
Variants: primary, secondary, outline, ghost, danger. Sizes sm/md/lg. `icon`/`iconRight` take Lucide names.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `primary` \| `secondary` \| `outline` \| `ghost` \| `danger` | `primary` | `primary` is the amber CTA, one per view |
| `size` | `sm` \| `md` \| `lg` | `md` | |
| `icon` | string | — | Lucide icon name before the label |
| `iconRight` | string | — | Lucide icon name after the label |
| `fullWidth` | boolean | `false` | Stretches to the container |

All native `<button>` attributes pass through.

## Guidelines

- One `primary` per view; pair it with `outline` or `ghost` for the quiet action.
- Labels are set uppercase in Exo 2: write them as sentences, not shouting.
- Icon-only actions belong to `IconButton`, which requires an accessible label.
