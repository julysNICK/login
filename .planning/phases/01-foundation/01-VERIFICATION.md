# Phase 01 Verification

status: passed

## Verified scenarios
- Login invalido retorna 401.
- Login valido retorna 200 e cookie auth-token.
- /dashboard sem cookie redireciona para /login.
- /login com cookie redireciona para /dashboard.
