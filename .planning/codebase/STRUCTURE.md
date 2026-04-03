# STRUCTURE

## Root Layout

- `src/` -> application source
- `public/` -> static assets
- `.github/` -> GSD skills, workflows, agents for Copilot
- `.planning/` -> GSD artifacts and operational docs

## App Router Tree

- `src/app/layout.js` -> global HTML/body shell + fonts
- `src/app/page.js` -> root route redirect to `/login`
- `src/app/login/page.js` -> client login form
- `src/app/dashboard/page.js` -> protected dashboard page
- `src/app/api/login/route.js` -> POST auth endpoint
- `src/proxy.js` -> route guard for `/dashboard`

## Configuration Files

- `package.json` -> scripts and dependencies
- `next.config.mjs` -> Next.js config file
- `eslint.config.mjs` -> lint configuration
- `postcss.config.mjs` -> Tailwind/PostCSS setup
- `jsconfig.json` -> path aliases and JS tooling

## Planning and Documentation

- `GSD-RELATORIO.md` -> session report of GSD actions
- `GSD-TESTAR-EXISTENTE.md` -> usage guide for testing existing code
- `.planning/todos/*` -> pending/done work items

## Naming and Placement Conventions

- Route-first organization under `src/app`.
- Feature directories reflect URL paths (`login`, `dashboard`).
- API route follows Next.js convention `app/api/<segment>/route.js`.

## Current Complexity Level

- Small codebase, single feature slice.
- Easy to navigate and suitable for iterative experiments.
