## Purpose

Short, actionable guidance for AI coding agents working on Eternalia_frontend.
Focus: how the app is structured, development workflows, project-specific conventions, and concrete examples to avoid guesswork.

## Quick start (commands)

- Run dev server: `npm run dev` (Nuxt 3 + Vite)
- Build for production: `npm run build`
- Generate static site: `npm run generate`
- Preview built site: `npm run preview`
- Note: `postinstall` runs `nuxt prepare` per `package.json`.

## Big-picture architecture

- Framework: Nuxt 3 (see `nuxt.config.ts`). Vite is used as the bundler. `components: true` is enabled so components are auto-imported.
- UI: Bootstrap 5 + custom SCSS variables. Bootstrap and bootstrap-icons are listed in `package.json` and included from `nuxt.config.ts`.
- File-based routing: `pages/` implements routes using Nuxt's file-based routing. Dynamic segments use bracket syntax (e.g. `pages/[language]/[word].vue`).
- Layouts & components: `layouts/default.vue` composes `components/app/*` (AppHeader, AppFooter, AppSideMenu, etc.). Shared UI lives under `components/common/`.
- Types & utilities: Type definitions and small helpers live in `utils/types/` and `utils/functions/` respectively.

## Project-specific conventions

- Component organization: group by purpose
  - `components/app/` — layout-level components (header/footer/side menu)
  - `components/common/` — reusable UI primitives (Accordion, PageTitle, Note)
  - feature folders (e.g. `components/Tip/`) for feature-scoped components
- Naming: PascalCase component filenames, auto-imported by Nuxt. Use the exported tag (e.g. `<AppHeader />`) directly in templates.
- SCSS variables: global variables are in `assets/variables/` and are `@forward`ed by `assets/variables/global.scss`. Nuxt's `vite.css.preprocessorOptions.scss.additionalData` injects this global file into all SCSS — so you can reference e.g. `map.get($eternalia-color, "background", "header")` directly (example: `components/app/Header.vue`).
- Layout composition: `layouts/default.vue` expects `components/app/ContentsContainer.vue`, `AppSideMenu`, etc.; prefer composing pages inside that layout rather than replicating header/footer.
- Pages: nested directories in `pages/` reflect nested routes (admin flows under `pages/manages/`, dictionaries under `pages/dictionaries/`). Match URLs by following the folder structure.

## Integration points & external dependencies

- Bootstrap + bootstrap-icons — global CSS added in `nuxt.config.ts`.
- Nuxt server code: there is a `server/` directory (currently only `tsconfig.json`) — use `server/` for API endpoints or server middleware following Nuxt server conventions (e.g. `server/api/` routes) if added.
- TypeScript: project uses TS (top-level `tsconfig.json` and `server/tsconfig.json` referencing Nuxt-generated tsconfig).

## Patterns and examples (concrete)

- Auto-imported components (no imports in script):
  - `layouts/default.vue` uses `<AppHeader />`, `<AppFooter />` without imports because `components: true` is enabled in `nuxt.config.ts`.
- SCSS global variables available automatically:
  - `nuxt.config.ts` adds `@use "@/assets/variables/global.scss" as *;` via `additionalData` so variables/maps are in scope in every `.scss` file.
- Small utility functions live in `utils/functions/` and are simple single-export helpers (example: `ValuableBooleanString` in `utils/functions/propsCheck.ts`).
- Types live under `utils/types/` grouped by domain (dictionary, manage, story, tip). Prefer adding new types there instead of scattering type declarations.

## Debugging & developer workflow notes

- Devtools are enabled in `nuxt.config.ts` (`devtools: { enabled: true }`). Use Vue Devtools and browser console for component/state inspection.
- Typical iterative flow: `npm run dev` -> edit component/page -> refresh. Because Vite is used, HMR is available for fast feedback.

## What to avoid / common pitfalls

- Don’t add global SCSS imports in individual components—use the global `additionalData` setup so variables remain consistent.
- Avoid creating duplicate layout elements; prefer composing within `layouts/default.vue` and `components/app/*`.

## If you modify structure

- When adding new top-level pages, mirror the intended URL via `pages/` directory structure. For admin/manage flows, place them under `pages/manages/`.
- If you add server routes, use `server/api/` and update `server/tsconfig.json` as needed.

## Where to look (key files)

- `nuxt.config.ts` — bundler, CSS, components auto-import, devtools
- `package.json` — dev/build scripts (use `npm run dev/build/generate/preview`)
- `layouts/default.vue` — app shell pattern
- `components/app/` and `components/common/` — layout and shared components
- `assets/variables/global.scss` — global SCSS variables and `@forward`ed partials
- `utils/functions/` and `utils/types/` — helpers and domain types

---

If anything here is unclear or you'd like the file to cover more (for example, CI steps, deployment targets, or more in-depth examples for common edits), tell me which area to expand and I'll update the instructions.
