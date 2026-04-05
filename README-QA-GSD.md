# README de QA - Como executar e usar o GSD no projeto

Este documento padroniza como o time de QA deve rodar o GSD neste projeto para validar funcionalidades, registrar bugs e acompanhar pendencias.

## 1. Regra de ouro

Os comandos GSD devem ser executados no chat do Copilot.

Nao rode comandos `gsd` no PowerShell, CMD ou terminal integrado.

Exemplos:
- Correto: `/gsd:quick --full` no chat do Copilot
- Incorreto: `/gsd:quick --full` no terminal

## 2. Pre-requisitos

1. VS Code com GitHub Copilot Chat habilitado.
2. Projeto aberto na pasta raiz correta.
3. GSD instalado localmente no projeto.

## 3. Instalar ou atualizar o GSD (quando necessario)

Execute no terminal apenas para instalar/atualizar o pacote:

```bash
npx --yes get-shit-done-cc@latest --copilot --local
```

Depois, use os comandos no chat do Copilot.

## 4. Comandos essenciais para QA (uso diario)

### 4.1 Ver ajuda e comandos disponiveis

```text
/gsd:help
```

### 4.2 Auditoria rapida e completa de uma feature

```text
/gsd:quick --full
```

Prompt sugerido para QA:

```text
Audite a funcionalidade de login existente de ponta a ponta.
1) Gere os cenarios de teste necessarios para o fluxo.
2) Execute os testes e validacoes.
3) Retorne em formato de relatorio:
   - Passed
   - Failed
   - Steps to reproduce
   - Expected vs Actual
   - Evidence
   - Severity
4) Se houver ajuste pequeno e seguro, aplique e revalide.
```

### 4.3 Validar entrega por fase (UAT)

```text
/gsd:verify-work <fase>
```

Exemplo:

```text
/gsd:verify-work 1
```

### 4.4 Registrar bug/achado como pendencia

```text
/gsd:add-todo "[BUG] login redireciona errado apos logout"
```

### 4.5 Ver lista de pendencias

```text
/gsd:check-todos
```

### 4.6 Gerar testes para fase concluida

```text
/gsd:add-tests <fase>
```

## 5. Fluxo recomendado para QA (passo a passo)

1. Mapear o contexto da base (primeira vez ou quando houver mudancas grandes):

```text
/gsd:map-codebase
```

2. Rodar auditoria da feature alvo:

```text
/gsd:quick --full
```

3. Validar UAT da fase:

```text
/gsd:verify-work <fase>
```

4. Registrar problemas encontrados:

```text
/gsd:add-todo "[BUG] descricao objetiva"
```

5. Revisar fila de trabalho:

```text
/gsd:check-todos
```

## 6. Catalogo de comandos GSD para QA e suporte

Use esta secao como referencia rapida. Nem todos os comandos sao para uso diario de QA, mas estao aqui para consulta do time.

### Core workflow
- `/gsd:new-project`
- `/gsd:discuss-phase [N]`
- `/gsd:plan-phase [N]`
- `/gsd:execute-phase <N>`
- `/gsd:verify-work [N]`
- `/gsd:ship [N] [--draft]`
- `/gsd:next`
- `/gsd:fast <text>`
- `/gsd:audit-milestone`
- `/gsd:complete-milestone`
- `/gsd:new-milestone [name]`
- `/gsd:forensics [desc]`
- `/gsd:milestone-summary [version]`

### Brownfield
- `/gsd:map-codebase [area]`

### Qualidade, revisao e seguranca
- `/gsd:review`
- `/gsd:secure-phase [N]`
- `/gsd:audit-uat`
- `/gsd:docs-update`

### Fases e planejamento
- `/gsd:add-phase`
- `/gsd:insert-phase [N]`
- `/gsd:remove-phase [N]`
- `/gsd:list-phase-assumptions [N]`
- `/gsd:plan-milestone-gaps`

### Sessao e continuidade
- `/gsd:pause-work`
- `/gsd:resume-work`
- `/gsd:session-report`

### Backlog, ideias e pendencias
- `/gsd:add-todo [desc]`
- `/gsd:check-todos`
- `/gsd:add-backlog <desc>`
- `/gsd:review-backlog`
- `/gsd:note <text>`
- `/gsd:plant-seed <idea>`
- `/gsd:thread [name]`

### Workstreams
- `/gsd:workstreams`
- `/gsd:workstreams list`
- `/gsd:workstreams create <name>`
- `/gsd:workstreams switch <name>`
- `/gsd:workstreams complete <name>`

### Utilitarios
- `/gsd:quick [--full] [--validate] [--discuss] [--research]`
- `/gsd:do <text>`
- `/gsd:debug [desc]`
- `/gsd:help`
- `/gsd:update`
- `/gsd:settings`
- `/gsd:set-profile <profile>`
- `/gsd:health [--repair]`
- `/gsd:stats`
- `/gsd:profile-user [--questionnaire] [--refresh]`
- `/gsd:join-discord`
- `/gsd:manager`
- `/gsd:new-workspace`
- `/gsd:list-workspaces`
- `/gsd:remove-workspace`

### UI (quando aplicavel)
- `/gsd:ui-phase [N]`
- `/gsd:ui-review [N]`

## 7. Prompt padrao QA para auditoria completa

Use no `/gsd:quick --full`:

```text
Audite o fluxo de login atual de ponta a ponta. Valide autenticacao, feedback de erro, redirecionamento e protecao de rota. Liste achados por gravidade e aplique somente correcoes pequenas e seguras. Depois, documente o que foi alterado e como validar manualmente.
```

## 8. Modelo de handoff QA -> Dev

```text
Titulo: [BUG] <resumo curto>
Ambiente: <local/dev/hml/prod>
Build/Commit: <hash ou versao>

Passos para reproduzir:
1. ...
2. ...
3. ...

Resultado esperado:
...

Resultado atual:
...

Evidencias:
- print/video/log
- arquivo/rota afetada

Impacto:
...

Severidade:
- baixa | media | alta | critica
```

## 9. Checklist rapido de execucao QA

- Comando rodou no chat do Copilot.
- Artefatos foram gerados em `.planning/` (ex.: `.planning/quick`, `.planning/todos`, `.planning/debug`).
- O resultado trouxe evidencias objetivas (passed/failed e reproducao).
- Bugs foram registrados com severidade e impacto.

## 10. Erros comuns

- Rodar `/gsd:*` no terminal ao inves do chat.
- Prompt vago (ex.: "testa tudo").
- Abrir bug sem passo a passo e sem expected vs actual.

## 11. Comando de inicio rapido (recomendado)

Para comecar uma rodada de QA no projeto:

```text
/gsd:quick --full
```

E, quando solicitado pelo chat, use o prompt padrao da secao 7.
