# REQUIREMENTS

## Scope

### Must

- Login funcional com validacao de credenciais de teste.
- Protecao de rota privada com cookie de autenticacao.
- Fluxo de logout para encerrar sessao.

### Should

- Redirecionar usuario autenticado ao abrir `/login`.
- Mensagens de erro claras no login.

### Nice-to-have

- Testes automatizados de rota de auth.
- Melhorias de usabilidade no formulario.

## Acceptance Criteria

1. Credenciais validas autenticam e levam ao dashboard.
2. Sem cookie, acesso a `/dashboard` redireciona para `/login`.
3. Acao de logout remove cookie e volta para `/login`.
4. Com cookie ativo, acesso a `/login` redireciona para `/dashboard`.
