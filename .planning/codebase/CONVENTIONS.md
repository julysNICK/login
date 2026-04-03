# CONVENTIONS

## Coding Style

- JavaScript with ES module imports/exports.
- Functional React components only.
- Uses semicolons and double quotes consistently.
- Minimal comments; code is mostly self-descriptive.

## Next.js Conventions in Use

- App Router directory conventions (`src/app/*`).
- API route handlers in `route.js`.
- Server component behavior in dashboard page.
- Proxy guard pattern in `src/proxy.js`.

## Naming Conventions

- Component names in PascalCase (`LoginPage`, `DashboardPage`).
- Variables in camelCase (`carregando`, `authToken`).
- Constants in upper snake case for fixed credentials.

## UI Conventions

- Tailwind utility classes inline in JSX.
- Portuguese labels/messages in user-facing text.
- Strong visual contrast and card-centric layout.

## Error Handling Conventions

- API returns JSON error payload with HTTP status.
- Client catches fetch errors and shows message in form.
- Fallback messaging present for unknown errors.

## Security Conventions (Current)

- Uses `httpOnly` cookie.
- Cookie `secure` toggled by environment.
- No credential hashing or user persistence yet (demo scope).

## Documentation Conventions

- Operational notes maintained in root markdown files.
- GSD-generated planning docs under `.planning/`.
