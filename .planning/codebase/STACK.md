# STACK

## Overview

- Project type: Next.js web app (App Router)
- Primary goal: simple login flow for testing
- Runtime: Node.js (via `next` scripts in `package.json`)

## Languages

- JavaScript (application code)
- CSS (global styles in `src/app/globals.css`)
- Markdown (project docs and GSD artifacts)

## Frameworks and Libraries

- `next@16.2.2`
- `react@19.2.4`
- `react-dom@19.2.4`
- `tailwindcss@^4`
- `@tailwindcss/postcss@^4`
- `eslint@^9`
- `eslint-config-next@16.2.2`

## Build and Scripts

- `npm run dev` -> `next dev`
- `npm run build` -> `next build`
- `npm run start` -> `next start`
- `npm run lint` -> `eslint`

## Key Runtime Features in Use

- App Router routes in `src/app/*`
- Route handlers in `src/app/api/*`
- Server component cookie access in `src/app/dashboard/page.js`
- Request gate via proxy file `src/proxy.js`

## Styling Stack

- Tailwind CSS utility classes directly in components
- Shared global styles in `src/app/globals.css`
- Fonts loaded via `next/font/google` in `src/app/layout.js`

## Tooling Notes

- GSD installed for Copilot under `.github/`
- GSD planning artifacts under `.planning/`
