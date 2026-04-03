# Quick Task 260403-skg Summary

## Description
Auditar fluxo de login e aplicar correcoes pequenas seguras.

## Implemented

1. Logout server-side no dashboard:
- Adicionada server action `logout` em `src/app/dashboard/page.js`.
- Acao remove cookie `auth-token` e redireciona para `/login`.
- Botao `Sair` adicionado na interface da dashboard.

2. Guard de rota melhorado:
- `src/proxy.js` agora protege `/dashboard` para nao autenticados.
- `src/proxy.js` agora redireciona autenticados de `/login` para `/dashboard`.
- `matcher` ajustado para `[/dashboard, /login]`.

## Validation

- Build de producao executado com sucesso (`npm run build`).
- Verificacao logica:
  - Sem cookie -> `/dashboard` redireciona para `/login`.
  - Com cookie -> `/login` redireciona para `/dashboard`.
  - Dashboard permite logout e retorno a `/login`.

## Files changed

- `src/app/dashboard/page.js`
- `src/proxy.js`
