# INTEGRATIONS

## External Services

- No third-party API integration detected in app runtime code.
- No cloud service SDK usage detected in `src/`.

## Authentication Integration

- Local in-app auth check only (no OAuth, no JWT verification service).
- Login endpoint: `src/app/api/login/route.js`.
- Auth state persisted via httpOnly cookie named `auth-token`.

## Storage and Database

- No database client or ORM found in `package.json`.
- Credentials are hardcoded in route handler for test purposes.

## Browser/Client Integration Points

- Form submission from `src/app/login/page.js` to `/api/login`.
- Client navigation with `useRouter` (`push` and `refresh`).

## Server Integration Points

- Cookie read in server component `src/app/dashboard/page.js`.
- Request interception in `src/proxy.js` for `/dashboard` matcher.

## DevOps / CI Integrations

- No CI pipeline config files identified in current root snapshot.
- No container or deployment descriptors observed.

## Webhooks and Background Jobs

- No webhook endpoints detected.
- No scheduled/background worker integration detected.

## Notes

- Current integration profile is intentionally minimal for demo/testing.
- Natural next integration candidates: database-backed users and session store.
