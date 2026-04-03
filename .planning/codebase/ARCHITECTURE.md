# ARCHITECTURE

## High-Level Pattern

- Monolithic Next.js app using App Router conventions.
- Presentation and route logic are colocated by route path.
- Authentication behavior implemented with route handler + cookie + proxy guard.

## Request Flow (Login)

1. User opens `src/app/login/page.js`.
2. Form posts credentials to `/api/login`.
3. Route handler `src/app/api/login/route.js` validates input.
4. On success, handler sets `auth-token` cookie.
5. Client redirects to `/dashboard` via router.

## Request Flow (Protected Page)

1. User requests `/dashboard`.
2. `src/proxy.js` checks for `auth-token` cookie.
3. Missing cookie -> redirect to `/login`.
4. With cookie -> allow request.
5. Server component `src/app/dashboard/page.js` checks cookie again and renders.

## Layering

- UI layer: route pages under `src/app/login` and `src/app/dashboard`.
- API layer: route handler under `src/app/api/login`.
- Request guard layer: `src/proxy.js`.
- Global shell layer: `src/app/layout.js` and `src/app/globals.css`.

## Entrypoints

- App entry route redirected by `src/app/page.js` to `/login`.
- API entry for auth at `/api/login`.

## Architectural Strengths

- Straightforward demo flow with low cognitive overhead.
- Uses native Next.js primitives for routing and request handling.

## Architectural Limits

- Auth logic is hardcoded and not reusable across domains.
- No data layer abstraction.
- No separation between auth policy and transport details.
