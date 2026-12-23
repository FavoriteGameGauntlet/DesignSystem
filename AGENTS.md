# Favorite Game Gauntlet (Design System)

Before any work, including questions and reviews, read `AGENTS.md` from the approved `master` of private `FavoriteGameGauntlet/Harness`. Try `../Harness/AGENTS.md` relative to this file, then beside the main checkout in a linked worktree. If neither copy is suitable, read it through GitHub. If access fails, stop and report it.

## Guides by task

- Start with the [library index](README.md#index). Follow the [Russian copy guidelines](README.md#content-fundamentals) and [visual foundations](README.md#visual-foundations).
- For tokens, consult [tokens.json](tokens.json) and the corresponding [CSS variables](tokens.css). For a Vue component, read its own README in `src/components/` and check its public export in [src/index.ts](src/index.ts) and examples in `showcase/`.
- For implementation changes, use the [package scripts](package.json). Run `npm run typecheck` for types and `npm run build` for the library and declarations. Use `npm run dev` for the showcase when checking visual changes.
