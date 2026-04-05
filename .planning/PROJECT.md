# PROJECT

## What This Is

Aplicacao Next.js simples para validar fluxo de autenticacao (login/logout), protecao de rotas e uso do GSD em projeto existente.

## Core Value

Ter um ambiente pequeno e rapido para testar mudancas de autenticacao com baixo risco e feedback rapido.

## Requirements

### Validated

- Fluxo basico de login com cookie httpOnly.
- Rota protegida (`/dashboard`) com redirecionamento para `/login` quando nao autenticado.

### Active

- [ ] Melhorar ciclo de sessao (logout e redirecionamentos).
- [ ] Tornar mensagens e UX de auth mais consistentes.
- [ ] Adicionar validacao automatizada minima do fluxo.

### Out of Scope

- Integracao com provedor externo de auth.
- Persistencia real de usuarios em banco para este ciclo.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Usar App Router + cookie httpOnly | Simplicidade para demonstrar auth server-side | Implementado |
| Usar GSD para validar codigo existente | Ganhar rastreabilidade em planejamento/execucao | Em andamento |

---
*Last updated: 2026-04-03 after bootstrap initialization*
