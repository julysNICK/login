# Phase 01 Context

## Goal
Estabelecer fluxo base de autenticacao para ambiente de teste:
- login com credenciais de teste
- rota privada protegida
- redirecionamentos de sessao basicos

## Acceptance
- Credencial invalida retorna erro de autenticacao.
- Credencial valida gera sessao via cookie.
- Usuario sem cookie nao acessa dashboard.
- Usuario autenticado nao fica em /login.
