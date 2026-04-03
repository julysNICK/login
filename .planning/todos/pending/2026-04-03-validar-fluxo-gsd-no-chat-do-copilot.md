---
created: 2026-04-03T23:18:12.441Z
title: Validar fluxo GSD no chat do Copilot
area: planning
files:
  - GSD-RELATORIO.md
  - .github/copilot-instructions.md
---

## Problem

Precisamos validar o uso do GSD pelo caminho correto (chat do Copilot), garantindo que comandos como /gsd:help e /gsd:check-todos funcionem sem confusao com o terminal PowerShell.

## Solution

Executar um smoke test no chat do Copilot:
1. Rodar /gsd:help para confirmar comandos disponiveis.
2. Rodar /gsd:quick com uma tarefa pequena.
3. Verificar artefatos em .planning e validar resultado no codigo.
