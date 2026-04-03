---
mode: quick-full
description: Auditar fluxo de login e aplicar correcoes pequenas seguras
must_haves:
  truths:
    - Usuario deve conseguir encerrar sessao explicitamente.
    - Rota /login nao deve ficar acessivel para usuario ja autenticado.
  artifacts:
    - Botao/logout funcional em dashboard.
    - Guard de rota ajustado para /dashboard e /login.
  key_links:
    - src/app/dashboard/page.js
    - src/proxy.js
---

# Quick Task 260403-skg Plan

## Task 1
- files: src/app/dashboard/page.js
- action: Adicionar acao de logout no servidor e botao na UI da dashboard para encerrar sessao e redirecionar para /login.
- verify: Login valido -> abrir dashboard -> clicar logout -> retornar para /login e perder acesso direto a /dashboard.
- done: Dashboard com acao de logout funcional.

## Task 2
- files: src/proxy.js
- action: Ajustar proxy para redirecionar usuario autenticado que tenta acessar /login para /dashboard, mantendo protecao de /dashboard para nao autenticados.
- verify: Com cookie auth-token, acessar /login redireciona para /dashboard.
- done: Guard bidirecional de auth consistente.
