# CLAUDE.md

Guidance for developers working in this repository. Also see `AGENTS.md` and `DEPLOYMENT.md`.

## Project Overview

Personal blog for JayhaShf: an Astro 7 static site forked from Firefly/Fuwari with a custom Node.js admin backend in `backend/`. Frontend content and many settings live in `src/`, while the backend manages settings, posts, media uploads and a SQLite outbox that syncs changes to GitHub only when "立即同步" is clicked.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Dev server at `localhost:4321` |
| `pnpm build` | Full production pipeline: GitHub cards → LQIP → VNDB covers (no-op unless configured) → `astro build` → pio pruning → font subsetting → inline script minification → Pagefind |
| `pnpm preview` | Preview production build |
| `pnpm check` | Astro diagnostics |
| `pnpm type-check` | `tsc --noEmit --isolatedDeclarations` |
| `pnpm lint` / `pnpm format` | Biome check/format for `./src` and `./scripts` |
| `pnpm new-post <filename>` | Scaffold a new post |
| `pnpm lqips` | Regenerate `src/constants/lqips.json` |
| `pnpm --dir backend test` | Backend node:test unit tests |
| `pnpm --dir backend start` | Run the backend server |

Requirements: Node.js >= 22.23.4 and pnpm 12.23.0. Backend also uses pnpm with a committed `backend/pnpm-lock.yaml`; `backend/Dockerfile` uses Corepack + frozen lockfile.

## Architecture

### Frontend

- Astro components for static layout; Svelte 5 islands for interactive UI.
- Swup handles page transitions between `#swup-container`; scripts that attach to dynamic content must use event delegation or `astro:page-load`.
- Configuration lives in `src/config/`; build-time code-only configs include analytics, cover image, display settings, effects, expressive code, fonts, mermaid, navbar presets, pio, plantuml, sidebar.
- Backend-managed configs are stored in `src/config/generated/*.json`; frontend config modules read and normalize them. `src/config/README.md` has the full ownership table.
- `src/content/posts/` is the only content collection for posts. `src/content/spec/` holds `friends.mdx` and `guestbook.md`.
- Dynamic entries, projects, gallery albums, bookmarks, about content, profile and most site settings are JSON-driven via `generated/`.
- Path aliases: `@/* → ./src/*`, plus `@components/*`, `@assets/*`, `@constants/*`, `@utils/*`, `@i18n/*`, `@layouts/*`.

### Backend (`backend/`)

- Node 22+ ESM HTTP server (`src/server.js`), SQLite state (`src/db.js`), GitHub/local repo abstraction (`src/repo.js`), manual sync outbox (`src/sync.js`), post normalization (`src/posts.js`), media handling (`src/media.js`), preview rendering (`src/preview.js`), settings schemas/validation (`src/settings.js`).
- Saving settings/posts/media queues outbox writes; `POST /api/sync` flushes them as a single GitHub commit. There is a 2-minute undo window for deletes.
- Saving settings validates shapes plus upload references (`/uploads/...` must exist in the repo or pending outbox/media DB).
- Backend tests use `node:test` in `backend/test/`.
- Backend static frontend is `backend/public/app.js` and `styles.css`.

## Scroll Performance Constraints

Keep scroll-linked utilities rAF-throttled and cheap on mobile:

- `src/utils/fullscreen-wallpaper-utils.ts`: blur is quantized to 2px steps, max blur cached; avoid per-frame `getComputedStyle` or continuous `filter: blur()`.
- `src/utils/grid-layout-utils.ts`: `updateSidebarStickySpacing()` must not read layout (`offsetHeight` etc.); sidebar visibility is cached on init/navigation.
- Fullscreen blur ramp can be disabled per device via `backgroundWallpaper.fullscreen.blurRamp.enable.{desktop,mobile}`.

## Build Pipeline

`scripts/generate-github-card-data.ts` → `scripts/generate-lqips.ts` → `scripts/generate-vndb-covers.ts` → `astro build --force` → `scripts/prune-pio-assets.ts` → `scripts/subset-fonts.ts` → `scripts/minify-inline-scripts.ts` → `scripts/run-pagefind.ts`.

- LQIP data is generated into `src/constants/lqips.json` and committed; run `pnpm lqips` after adding/removing images.
- `generate-vndb-covers.ts` no-ops unless `vndb` has a userId, `downloadCovers: true` and `mode: "static"`.
- Live2D/Spine model assets are not bundled in `public/pio`; enable pio config and add models if needed. `prune-pio-assets.ts` still strips unused pio files from `dist/`.
- Backend tests run with `node --test`.

## Code Style & Commit Conventions

- Biome: tabs, double quotes; `pnpm lint` / `pnpm format` target `src` and `scripts`.
- Keep `src/types` aligned with `src/config`.
- Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`).
- For content/rendering edits run `pnpm check`, `pnpm type-check`, and `pnpm build`; for admin changes run backend tests and browser smoke checks.
- Do not commit secrets or real service tokens; keep platform-specific values in environment variables.
