The icon inherits the text colour through a CSS mask.
```vue
<Icon name="trophy" :size="20" />
<Icon name="trigger-point-increased" :size="18" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | string | — | Lucide or FGG icon name in kebab-case |
| `size` | number | `20` | Square size in px |
| `color` | string | `currentColor` | Any CSS colour |

## Guidelines

- Fifteen Lucide glyphs are built in and need no network: `map`, `gamepad-2`, `trophy`, `bell`, `hexagon`, `clock`, `flag`, `plus`, `search`, `x`, `check`, `chevron-down`, `settings`, `heart`, `arrow-right`. Any other Lucide name loads from the CDN (`lucide-static` 0.460.0 on unpkg), so it needs network access.
- The glyph is a mask, so it takes the surrounding text colour; pass `color` to override.
- Decorative by default (`aria-hidden`): put the meaning in a label next to it.

## Sidebar navigation

Use `nav-history` for «История» (a branch with an arrow and hexagonal event nodes) and `nav-manual-change` for «Ручное изменение» (a quill drawing a line). Reserve these icons for destinations. Use `clock` for elapsed time, `pencil` for editing and `trigger-manual-granted` for the event.

Edit [navigationGlyphs.ts](navigationGlyphs.ts) and check both themes with and without labels. The sidebar draws the 24 × 24 artwork at 20 px in an 18 px slot. Run `npm run export:navigation` after the library build to generate the standalone SVGs in `dist/navigation/`.

## Game triggers

Use `trigger-event` for a generic event, `trigger-group` for grouped conditions and `trigger-skip` for a skipped action. A specific event has its own mark, such as `trigger-timer-ended`. Keep the original resource and navigation icons in their own roles.

[triggerGlyphs.ts](triggerGlyphs.ts) contains the offline artwork shown in the Components showcase. A plus means receipt, a cross means removal, an arrow means transfer and a pointer means use. A gem represents a perk, a battery its charges and a ticket its uses.

Edit the shared silhouette or action mark on the 24 × 24 grid. Check the result next to its label at 16 and 18 px on both themes. Run `npm run export:triggers` after the library build to write standalone SVGs to `dist/triggers/`. The exporter uses the same SVG markup as `Icon`. Copy the generated files unchanged to clients that bundle their own assets.
