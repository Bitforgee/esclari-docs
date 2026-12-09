# AGENTS.md
<!-- Gerado por /cctk:init-project. O CLAUDE.md da raiz fica só com @AGENTS.md.
     Tudo aqui entra no contexto em toda conversa: mantenha curto. -->

## Projeto
Esclari (BitForge): central de atendimento acadêmico, com o UNIVAG como primeira instituição cliente. O aluno
pergunta, o assistente responde com a base de conhecimento publicada e, se não resolver, a conversa vira chamado
com protocolo, encaminhado ao setor certo. Projeto Extensionista Integrador IV (ADS, 2º semestre de 2026).

- Documentação (o grosso do repo): capítulos `docs/00-*.md` a `docs/13-*.md`, índice em `docs/README.md`
- Diagramas: fontes PlantUML em `src/diagramas/*.puml`; os PNG em `docs/diagramas/` são gerados a partir delas
- Código do produto (API e front-end): repositório `Bitforgee/Esclari` (https://github.com/Bitforgee/Esclari), fora deste repo
- Protótipo (registro histórico): HTML, CSS e JS puros com Bootstrap, dados simulados — `src/prototipo/` (publicado no GitHub Pages)
- Repositório: `Bitforgee/esclari-docs` (GitHub) · Branch principal: `main`

## Comandos (rode para verificar; não presuma que funciona)

| O quê | Comando |
|---|---|
| Check do repositório | `node .claude/scripts/check-docs.mjs` (diagramas alterados, nome antigo, IDs de requisitos e de casos de uso, padrão UML 2.5.1 dos diagramas de estados e de classes e, se ele mudar, o protótipo) |
| PNG de um diagrama | `curl -X POST --data-binary @src/diagramas/<nome>.puml -H "Content-Type: text/plain; charset=utf-8" http://localhost:8085/png -o docs/diagramas/<nome>.png` |
| Protótipo | `node src/prototipo/tests/static-server.mjs 4178` e, com ele no ar, `node src/prototipo/tests/run-headless.mjs` e `smoke-app.mjs` (precisam de Chrome ou Edge) |

O check obrigatório está em `.claude/cctk.json` (`node .claude/scripts/check-docs.mjs`) e roda sozinho ao fim de cada turno
com edição. Com `.puml` alterado, ele precisa do PlantUML local na porta 8085. Os demais testes do protótipo estão em `src/README.md`.

## Como trabalhar aqui

- **Ajuste pequeno** (até 3 arquivos, sem regra de negócio nova): implemente direto e escreva o teste que prova o ajuste.
- **Feature ou bug com regra de negócio** (critérios de aceite, mais de 3 arquivos, ou algo difícil de desfazer: schema, contrato de API, migration): use OpenSpec. `/openspec-propose` → eu reviso → `/openspec-apply-change` → `/openspec-verify-change` → subagente `spec-reviewer` → `/openspec-archive-change`.
- **Documentação**: requisitos (RF, RNF, regras de negócio) e casos de uso vivem em `docs/02-especificacao-do-projeto.md`; ao mudar um, confira as referências cruzadas nos outros capítulos e no `README.md`.
- **Na dúvida**, pergunte qual dos caminhos seguir antes de começar.

Em qualquer caminho, só diga "pronto" com o check passando, e mostre a saída.

## Convenções
- Documentação, README e textos de tela em português do Brasil; código (identificadores) em inglês.
- Diagrama novo ou alterado: edite o `.puml` em `src/diagramas/` e gere o PNG com o mesmo nome em `docs/diagramas/`. Nunca edite só o PNG.
- Commits (Conventional Commits, resumo em inglês): `<tipo>(<escopo opcional>): <resumo>`. Escopos em uso: `figuras`, `src`, `presentation`, `prototipo`.

## Fontes de verdade (consulte antes de chutar uma API)
- Bibliotecas e frameworks → MCP `context7`

## Limites
- Nunca leia, imprima ou commite segredos (`.env`, `appsettings.*.json` com senha, tokens). Use as variáveis por referência.
- Dados pessoais reais de alunos (CPF, RA, notas, contatos) nunca vão para testes, docs, logs ou commits. Use dados fictícios.
- `git push`, deploy e qualquer acesso a produção só com meu "ok" explícito.
- Não altere `docs/requisitos-abnt-v1/` (versão 1 arquivada, fica como registro de 02/10/2026).
