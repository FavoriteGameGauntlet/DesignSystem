# Favorite Game Gauntlet — Design System

## Context
**Favorite Game Gauntlet (FGG)** is a ~month-long event for a group of friends. Everyone works through games from their backlog, and progress turns into a fight for territories on a shared hex map. The pitch: everyone has games they never get round to — here they get a reason, and you get company who is also playing and cheering you on.

Product surface assumed: one event web app (map, personal game list, leaderboard, activity feed). Primary language: **Russian**.

### Sources
- Logo files only (22 SVGs, uploaded as `uploads/fgg-*.svg`, copied to `assets/logo/`). No codebase, Figma, product screens, fonts or copy deck were provided.
- Everything beyond the logo (scales, type pairing, components) is **derived** from the logo and the event description and should be validated.

## Index
- `tokens.json` — every colour (light and dark), type style, space, radius, shadow and timing token, each with a usage note; `tokens.css` is compiled from it
- `src/styles/base.css` — the `@font-face` rules for the self-hosted fonts, the `--type-*` role shorthands and the base rules (page colours, links, focus ring)
- The foundation specimens (Colors, Type, Spacing) are the page's Colors, Typography and Spacing views; the Brand specimens are the Logo and HexMotif sections of the showcase.
- `src/components/` — Vue 3 components (see list below), one `.vue` file and `README.md` per component folder; `src/index.ts` exports them
- `showcase/` — the page that shows every component; `npm run dev` serves it, `npm run build` builds the library into `dist/`
- `assets/logo/` — all logo lockups; `assets/logo.svg` = primary horizontal
- `fonts/` — Exo 2 (roman and italic), Onest and JetBrains Mono as variable `woff2`, Latin and Cyrillic subsets; licences in `fonts/LICENSE.txt`

### Components
- **core/**: Icon, Button, IconButton, Badge, Tag, Card
- **forms/**: Input, Select, Checkbox, Radio, Switch
- **feedback/**: ProgressBar, Toast, Tooltip, Dialog
- **navigation/**: Tabs
- **game/**: PlayerAvatar, HexTile, GameCard, StatTile

No source component library exists, so this is a standard set sized to the product.

## Content fundamentals
- **Language:** Russian first; Latin only for game titles, platforms and the brand name. The brand name is never translated.
- **Voice:** a friend in the group chat. Address the user as **ты**, never «вы». Warm, slightly playful, never corporate. Short sentences.
- **Gendered verbs:** the product talks about real people — use their grammatical gender («Маша захватила», «Дима прошёл»); in generic UI use neutral forms or «(а)» sparingly («Давно хотел(а) пройти»).
- **Gaming verbs over product verbs:** захватить, пройти, бросить, отбить, наиграть. Avoid «выполнить задачу», «завершить».
- **Casing:** sentence case in body and headings in source; display headings, buttons, labels and badges are rendered UPPERCASE via CSS (`text-transform`) — write them in normal case.
- **Numbers:** concrete and tabular — «12/37», «24 ч», «+3 тер.». Relative times: «12 мин», «вчера».
- **Emoji:** not used in UI. Encouragement comes from wording and color, not 🎉.
- Examples: «Захватить» · «Пройдено!» · «Маша захватила «Северный лес»» · «Осталось 17 дней» · «Когда отметишь игру пройденной, получишь 3 очка захвата».

## Visual foundations
- **Colors:** two brand colors from the logo — **Gauntlet Navy `#1B1740`** (ink, dark surfaces) and **Signal Amber `#FFB000`** (the bar in the G; CTAs, active states, progress) — plus **Mist `#F6F4FB`** (light text on navy / light page). All neutrals are navy-tinted, never grey. Amber is the only accent; one amber CTA per view, and never inside the map canvas. Twelve **player colors** (`--player-1…12`) exist solely for territory ownership and per-player data; player 1 is the viewer («ты») and deliberately shares the amber value, so on the map amber means «твоя территория». Keep the capture button in the panel beside the map, never over the hex grid. Players 9–12 (lime, lavender, clay, olive) are the lighter, quieter end of the set: always pair a colour with the player's name or initials, and never rely on colour alone to tell two neighbouring territories apart.
- **Themes:** light (Mist page, white cards) and `[data-theme="dark"]` on any ancestor (navy page, `--navy-800` cards). The event app defaults to dark. Components never hard-code navy for fills: use `--surface-contrast`/`--text-on-contrast` (navy in light → mist in dark; secondary buttons, selected tags, navy badges, inverse stats) and `--surface-floating` (toasts, tooltips: navy → navy-700 + border). Use `-on-dark`/`-white` logo files on dark surfaces.
- **Type:** Display = **Exo 2** 700–800, uppercase, +0.04em tracking — closest Google match to the squared, wide wordmark. Body = **Onest** (good Cyrillic). Numbers/codes = **JetBrains Mono**. Big stats use Exo 2 800.
- **Motif:** the pointy-top **hexagon** from the symbol is the territory tile, the avatar shape and the map grid (`--hex-clip`). The **short amber bar** from the G is reused as: card top accent, active-tab underline, active nav marker.
- **Backgrounds:** flat color. No gradients, no textures, no full-bleed photography by default. Only exception: diagonal hatching marks contested territories and empty cover placeholders.
- **Imagery:** use player-supplied game covers (16:9) for games. See the [Brand illustration guide](assets/illustrations/README.md).
- **Corner radii:** soft, matching the rounded hex corners — 3 / 6 (buttons, inputs) / 10 / 14 (cards) / 20 (dialogs) / pill (tags, progress).
- **Cards:** white (or navy-800), 14px radius, 1px `--border-subtle`, `--shadow-1`; interactive cards lift 2px to `--shadow-2` on hover. Optional accent bar at the top-left.
- **Borders:** 1.5px default, 2px for outline buttons and checkboxes.
- **Shadows:** short, navy-tinted (`--shadow-1/2/3`).
- **Hover:** fills shift one step on the scale (amber-500→400, navy-900→700, transparent→sunken). **Press:** one step darker + 1px down. No opacity hovers.
- **Focus:** 3px amber ring (`--shadow-focus`).
- **Animation:** quick ease-out (120–180ms) for UI; a slight overshoot (`--ease-snap`, 320ms) only for game moments — capturing a tile, switch thumb, hex hover scale. No looping or decorative animation.
- **Transparency/blur:** only the dialog overlay (navy 56–70% + 4px blur).
- **Layout:** fixed 248px sidebar + 64px top bar in-app; content max 1200px; 4px spacing grid.

## Iconography
- The `Icon` component paints a 24 × 24 mask in the text colour with a 2-unit stroke and rounded joins. It bundles 15 Lucide glyphs, [sidebar navigation icons](src/components/Icon/README.md#sidebar-navigation) and the [FGG trigger family](src/components/Icon/README.md#game-triggers). Other Lucide 0.460.0 names load from `unpkg.com`. Inline any additional glyphs before shipping.
- Common glyphs: `map`, `gamepad-2`, `trophy`, `flag` (capture), `hexagon` (territory), `clock`, `bell`, `plus`, `x`, `check`.
- No emoji, no unicode glyphs as icons (except the × in Tag remove).
- Logo usage: horizontal lockup in the app sidebar; symbol alone for favicon/avatars of the event; `-small` symbol variants for ≤32px; `-on-dark`/`-white` on navy; `-mono`/`-black` for single-color print.

## Fonts
The brand supplied no font files; Exo 2, Onest and JetBrains Mono are substitutes (SIL OFL 1.1, from the google/fonts repository), subset to Latin, Latin Extended and Cyrillic and self-hosted in `fonts/` as variable `woff2`. Weights: Exo 2 100–900 (roman and italic), Onest 100–900, JetBrains Mono 100–800. They are declared in `tokens.json` (`type.fonts`) and in `src/styles/base.css`; nothing is loaded from Google. Characters outside those ranges (CJK game titles, say) fall back to `system-ui`.
