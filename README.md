# visualzone.dev

The portfolio site for Visual Zone Development: one page per product, plus changelogs and feature guides. Built with Angular and deployed on Railway.

## Run it

```bash
npm install
npm start          # http://localhost:4200
npm test           # Vitest unit tests
npm run build:prod # production build in dist/
```

## Where things live

| What | Where |
|---|---|
| The product list (order, status, card text, links) | `src/app/shared/services/projects.service.ts` |
| The home page, including the hero and the "Just shipped" spotlights | `src/app/features/home/` |
| Each product's page | `src/app/features/projects/<id>/` |
| Shared parts (screenshot carousel, device frames, release notes) | `src/app/shared/components/` |
| Images | `public/assets/images/` |

## Keeping it current

- **Project order:** the home grid shows products in the order of the list in `projects.service.ts`. Put the ones to promote first, and retired work last.
- **Status:** `live`, `soon` or `retired`. A retired project still shows as past work but never links anywhere.
- **Changelogs:** every product's release notes are data in `src/app/features/projects/<id>/<id>-changelog/<id>-release-notes.ts`, newest first, rendered by the shared `app-release-notes` component. A line can use `**Label:**` and backticks for code, and an entry can have `details` sub-points. GitFlex's card version and every "Just shipped" date come from the newest entry, so adding a release updates them. `release-notes-data.spec.ts` checks every file's dates and order.
- **Automatic updates:** the `portfolio-sync` skill in the toolkit plugin reads each product's repo, adds new entries here and opens a pull request for review. A weekly scheduled task runs it.
- **Games for PushPlay:** the `games` list in `pushplay.component.ts`. Covers are the game's 720×500 library art, saved as WebP in `public/assets/images/pushplay/games/`.
