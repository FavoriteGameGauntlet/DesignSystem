Lucide icon (CDN, 2px stroke) rendered as a currentColor mask — use for every UI glyph.
```vue
<Icon name="trophy" :size="20" />
```
Takes any Lucide name. Inherits text color.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | string | — | Lucide icon name, kebab-case (`gamepad-2`) |
| `size` | number | `20` | Square size in px |
| `color` | string | `currentColor` | Any CSS colour |

## Guidelines

- Fifteen glyphs are built in and need no network: `map`, `gamepad-2`, `trophy`, `bell`, `hexagon`, `clock`, `flag`, `plus`, `search`, `x`, `check`, `chevron-down`, `settings`, `heart`, `arrow-right`. Any other Lucide name loads from the CDN (`lucide-static` 0.460.0 on unpkg), so it needs network access.
- The glyph is a mask, so it takes the surrounding text colour; pass `color` to override.
- Decorative by default (`aria-hidden`): put the meaning in a label next to it.
