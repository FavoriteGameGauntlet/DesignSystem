Card for one game in a player's list: cover, status badge, territory reward, progress and owner.
```vue
<GameCard title="Hollow Knight" platform="Switch" status="playing" :progress="62" :hours="24" :reward="3" player="Маша" player-color="var(--player-2)" />
```

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | — | Game name; required |
| `platform` | string | — | |
| `cover` | string | — | Cover image URL; a striped placeholder is drawn without it |
| `status` | `backlog` \| `playing` \| `done` \| `dropped` | `playing` | Shown as a `Badge` |
| `progress` | number | — | 0–100 |
| `hours` | number | — | |
| `player` | string | — | Owner name |
| `playerColor` | string | `var(--player-1)` | Owner colour, `var(--player-N)` |
| `reward` | number | — | Territories awarded on completion |
| `interactive` | boolean | `false` | Hover lift; listen to `click` on the card itself |

## Guidelines

- Takes the owner's colour from the same `--player-N` token the map uses, so a card and its territory match.
