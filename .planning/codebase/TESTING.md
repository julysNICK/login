# TESTING

## Current Test Setup

- No automated unit/integration/E2E test suite detected.
- No test framework dependency found in `package.json`.
- Validation currently performed by manual smoke testing.

## Existing Validation Practices

- Build validation via `npm run build`.
- Manual route and login checks in browser.
- GSD workflow artifacts used to track manual verification steps.

## Recommended Minimal Test Plan

- API route tests for `POST /api/login`:
  - valid credentials -> 200 + cookie set
  - invalid credentials -> 401 + error message
  - malformed body -> 400
- UI tests for `src/app/login/page.js`:
  - submit state toggles loading label
  - error message displays when auth fails
- Guard tests for `src/proxy.js`:
  - redirects unauthenticated request to `/login`

## Suggested Tooling (If Added)

- Unit/integration: Vitest + Testing Library
- E2E: Playwright
- API contract checks: supertest or Next test utilities

## Manual Regression Checklist (Current)

1. Open `/login` and submit valid credentials.
2. Confirm redirect to `/dashboard`.
3. Delete cookie and retry `/dashboard`.
4. Confirm redirect back to `/login`.
5. Submit wrong password and verify error text.

## Gaps and Risks

- No automated safety net for regressions.
- Auth behavior can break silently during refactors.
