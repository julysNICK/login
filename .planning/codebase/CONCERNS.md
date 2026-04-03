# CONCERNS

## High-Priority Concerns

- Hardcoded credentials in `src/app/api/login/route.js` are unsafe for real usage.
- Hardcoded token value (`teste-auth-token`) allows predictable session behavior.
- No logout endpoint/UI yet, making session lifecycle incomplete.

## Security Concerns

- Authentication is demo-only; no password hashing, no user store.
- Cookie presence is used as auth truth without signature validation.
- Missing brute-force/rate-limiting protections on login endpoint.

## Reliability Concerns

- No automated tests for login flow and proxy guard.
- Manual-only verification is fragile for future changes.
- Error messages are simple; edge-case diagnostics are limited.

## Architecture Concerns

- Auth logic tightly coupled to route handler and static constants.
- No domain/service layer for reuse or extensibility.
- Guard currently applies only to `/dashboard`; scaling protected routes may require broader strategy.

## Operational Concerns

- `.planning` artifacts are being tracked; this may be noisy depending on team preferences.
- Local demo scope is clear, but production migration path is not documented.

## Suggested Next Improvements

1. Implement logout route and UI action.
2. Replace hardcoded credentials with environment-backed user source.
3. Add basic automated tests (API + route protection).
4. Introduce signed token/session validation.
5. Expand route protection strategy for additional private pages.
