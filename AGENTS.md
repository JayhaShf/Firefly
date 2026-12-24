# Repository Guidelines

## Project Structure & Module Organization

JayhaShf's blog is an Astro 7 static site with Svelte islands, TypeScript configuration, and a custom Node.js admin backend in `backend/`. Frontend source lives in `src/`: routes in `src/pages`, layouts in `src/layouts`, UI in `src/components`, styles in `src/styles`, content in `src/content`, helpers in `src/utils`, and Markdown/HTML plugins in `src/plugins`. Configuration lives in `src/config`; backend-managed settings are JSON files in `src/config/generated/` with schemas in `src/types`. Static files served directly belong in `public`, source-managed images in `src/assets`, build scripts in `scripts`, and deployment automation in `.github/workflows`.

The admin backend lives in `backend/`: `backend/src` (server, SQLite DB, settings validation, repo/sync, media, posts, preview), `backend/public` (admin UI static assets), and `backend/test` (node:test tests). Production runtime/config instructions are in `DEPLOYMENT.md`.

## Build, Test, and Development Commands

Use `pnpm` (enforced by root `preinstall`); package manager is pnpm 12.23.0 and Node.js >= 22.23.4.

- `pnpm dev` or `pnpm start`: run the local Astro dev server.
- `pnpm check`: run Astro diagnostics.
- `pnpm type-check`: run TypeScript with `--noEmit`.
- `pnpm format`: format `src` and `scripts` with Biome.
- `pnpm lint`: run Biome checks and safe fixes on `src` and `scripts`.
- `pnpm build`: GitHub card data, LQIPs, Astro build, pio pruning, font subsets, inline script minify, and Pagefind search output in `dist`.
- `pnpm preview`: preview the production build locally.
- `pnpm new-post <filename>`: scaffold a new content post.
- `pnpm --dir backend test`: run backend node:test unit tests.
- `pnpm --dir backend start`: run the admin backend server (see `DEPLOYMENT.md` for env vars).

## Coding Style & Naming Conventions

Biome is the formatter and linter. Tabs for indentation, double quotes for JavaScript/TypeScript strings. Keep Astro and Svelte components in `PascalCase` (`PostCard.astro`, `Search.svelte`), config modules in `camelCase` (ending with `Config.ts` where applicable), and utilities in descriptive kebab case such as `date-utils.ts`. Keep `src/types` aligned with `src/config`. Avoid unrelated formatting churn.

Backend code is ESM Node.js. Validate setting shapes in `backend/src/settings.js`; backend-managed frontend settings must be written to `src/config/generated/*.json` through the backend save flow so they enter the outbox sync queue.

## Testing Guidelines

No frontend unit test framework is configured. Before submitting changes, run `pnpm check`, `pnpm type-check`, and `pnpm build` for rendering, content, or generated asset work. For backend changes, run `pnpm --dir backend test` and node syntax checks (`node --check backend/src/*.js`). For visual or interactive changes, verify with `pnpm dev` or `pnpm preview` and include screenshots in the PR. Name future tests near the feature they cover, using the local file name as the stem.

## Commit & Pull Request Guidelines

Use Conventional Commits matching current history: `feat: ...`, `fix: ...`, `chore: ...`, `docs: ...`. Keep commits and PRs focused on one concern. PRs should include a concise summary, linked issues when relevant, validation commands run, and screenshots for UI changes. Discuss major features or design changes in an issue or discussion before implementation.

## Security & Configuration Tips

Do not commit secrets, tokens, or service keys in config files. Keep deployment-specific settings in the target platform environment, and review generated files such as `dist`, `src/constants/lqips.json`, and `src/constants/icons.ts` before committing them. The backend validates `/uploads/...` references before saving settings; never point settings at files that are not committed or pending sync.
