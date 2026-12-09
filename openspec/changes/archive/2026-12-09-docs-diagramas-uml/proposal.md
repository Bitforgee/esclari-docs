# Proposal

## Why

Os diagramas foram desenhados em PlantUML com a notação "do jeito que ficou legível", e a leitura de 09/12/2026 achou desvios da UML 2.5.1 (OMG, formal/17-12-05) em todos os tipos de diagrama. Os mais claros:

- Dois `[*] -->` na mesma região de `estados-conversa`.
- Gatilho na transição que sai do estado inicial.
- Prazos escritos em português no lugar de evento de tempo (`after(...)`).
- Pacotes desenhados dentro do sujeito nos casos de uso.
- `contexto`, que não é um tipo de diagrama UML.
- Tipos `string`, `bool` e `DateTime` no diagrama de classes.
- Componentes misturados com nós de implantação.

O dono pediu que os diagramas sigam a UML estritamente. As 4 changes pendentes (`docs-arquitetura-e-implantacao`, `docs-modelo-de-dados`, `docs-interface-e-template`, `docs-fechamento`) vão reescrever o conteúdo de 10 dos 16 diagramas. Sem um padrão único antes delas, cada uma repetiria os desvios.

## What Changes

Decisões do dono em 09/12/2026, ao abrir esta change:

- **Escopo em duas camadas.** Corrige agora a notação dos diagramas cujo conteúdo já está atual, e deixa um checklist UML 2.5.1 que as 4 changes pendentes devem seguir ao refazer os outros.
- **Modelos ER ficam como exceção declarada.** `modelo-conceitual` (Chen) e `modelo-logico` (pé de galinha) não são UML. Continuam como estão, com uma nota no capítulo 05.
- **`contexto` vira diagrama de casos de uso.**
- **A legenda de cores de status dos casos de uso fica.** Passa a ser anotação declarada do projeto, fora da UML.
- **Seis diagramas de casos de uso, um por pacote**, porque a UML não desenha pacote dentro do sujeito.
- **Os códigos F1 a F13 ficam nas setas dos diagramas de estados** como desvio declarado, exceto na seta do estado inicial, que só pode ter efeito (o F1 vai na nota dessa seta).

Entregas:

- **Checklist** em `design.md` (regra, cláusula da UML 2.5.1, construção PlantUML, diagramas afetados), com os desvios que o PlantUML não consegue desenhar. Um resumo vai para `docs/README.md`, na seção dos diagramas.
- **Casos de uso**: `casos-de-uso-aluno.puml` e `casos-de-uso-equipe.puml` saem. Entram 6 diagramas, um por pacote, cada um com o sujeito Esclari contendo só casos de uso. As relações `extend` ganham condição e ponto de extensão em nota. As Figuras 2.4 e 2.5 viram 2.4 a 2.9.
- **`contexto.puml`** refeito como diagrama de casos de uso de nível de resumo: Esclari como sujeito, atores externos ligados a casos de uso de resumo. Os sistemas "fora do MVP" saem da figura, porque o capítulo 01 já os lista no texto e no Quadro 1.3.
- **Estados** (`estados-chamado`, `estados-conversa`, `estados-artigo`):
  - um só estado inicial por região, e a transição inicial só com efeito;
  - estado terminal persistente sem `--> [*]`;
  - guardas que se excluem, ou pseudoestado de escolha;
  - `after(...)` nos prazos;
  - cada transição no formato `gatilho [guarda] / efeito`.
- **`processo-atual.puml`**: conferido contra o checklist de atividades; corrigido só se houver desvio.
- **Checklist para as changes pendentes**: cada uma das 4 `proposal.md` recebe uma linha apontando para o checklist. A conformidade dos diagramas que elas reescrevem é verificada nelas.
- **Check do repositório**: nova etapa (e) em `.claude/scripts/check-docs.mjs` com as regras mecânicas do checklist que não geram falso positivo (tipo primitivo em minúscula no diagrama de classes, mais de um estado inicial por região).
- Os PNG dos diagramas alterados são gerados de novo em `docs/diagramas/`.

Fora do escopo:

- Conteúdo de `classes`, `modelo-*`, `arquitetura`, as quatro sequências e `fluxo-principal`, que seguem nas 4 changes pendentes.
- Os desvios deles ficam listados no `design.md` (D7).
- Mudar a numeração de casos de uso ou de transições (UC-xxx, F1 a F13).

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos:
  - `src/diagramas/`: 6 `casos-de-uso-*.puml` novos; `casos-de-uso-aluno.puml` e `casos-de-uso-equipe.puml` removidos; `contexto.puml`, `estados-chamado.puml`, `estados-conversa.puml`, `estados-artigo.puml` e, se preciso, `processo-atual.puml` refeitos.
  - `docs/diagramas/`: os PNG correspondentes; os 2 PNG antigos dos casos de uso são apagados.
  - `docs/01-documentacao-de-contexto.md` (texto da Figura 1.2), `docs/02-especificacao-do-projeto.md` (texto e figuras 2.1 a 2.9), `docs/05-arquitetura-da-solucao.md` (uma frase sobre os modelos ER) e `docs/README.md` (padrão dos diagramas).
  - `.claude/scripts/check-docs.mjs` e a linha do check no `AGENTS.md`.
  - As 4 `proposal.md` das changes pendentes, com uma linha cada.
- Esta change vai antes das 4 pendentes; elas partem do que ela deixar.
- Fontes:
  - OMG, *Unified Modeling Language 2.5.1* (formal/17-12-05). O download automático do PDF retorna HTTP 403; os números de cláusula do `design.md` ficam marcados para conferência pelo dono.
  - A documentação do PlantUML (sintaxe), via Context7.
  - O Quadro 2.6 (F1 a F13) e o Quadro 2.12 do capítulo 02.
- Pronto quando:
  - Nenhum `.puml` desta change viola uma regra do checklist (cada tarefa traz o `grep` que prova).
  - Todo `.puml` tem PNG do mesmo nome, aberto e conferido.
  - O `check-docs.mjs` passa, com a etapa (e).

## Perguntas em aberto

Cada uma traz o padrão assumido; o dono muda no `/openspec-update-change` se discordar. As perguntas sobre o número de diagramas de casos de uso e sobre os códigos F foram respondidas em 09/12/2026 e viraram decisões acima.

1. **Ator "Sistema (agendador)"** (assumido: fica). Ele roda dentro da API, então é discutível como ator externo; renomear para "Tempo" mexeria nos 7 UC-6xx e no Quadro 2.12.
2. **Mensagens das sequências em linguagem natural, `autonumber` e ícone `database`** (assumido: tratados nas changes pendentes, que seguem o checklist). Esta change só registra a regra.
3. **Lacuna de conteúdo vista na leitura**: o Quadro 2.6 diz que resposta sem a marca "aguardando", em Aguardando aluno, devolve a Em atendimento (F3), e o diagrama não tem essa seta. Assumido: acrescentar a seta, porque a figura deve bater com o quadro.

## Dimensões

- Validação e limites: o check (e) recusa tipo primitivo em minúscula e mais de um estado inicial por região; acentos dos PNG conferidos abrindo cada imagem (PlantUML com `charset=utf-8`).
- Falha parcial: n/a, cada diagrama é um arquivo independente. Se o PlantUML local não responder, a etapa (a) do check falha e nada é dado como pronto.
- Duplicatas: n/a, nenhum ID novo. Os UC e os F continuam com a numeração atual, e a etapa (d) do check prova.
- Autorização: n/a, só documentação.
- Concorrência: as 4 changes pendentes editam os mesmos `docs/05` e `docs/README.md`; por isso esta change vai primeiro e é arquivada antes delas.
- Ciclo de vida dos dados: os 2 PNG antigos dos casos de uso são apagados junto com as fontes (a etapa (a) exige); ficam no git. `docs/requisitos-abnt-v1/` e `src/prototipo/` não são tocados.
- Dependência externa: PlantUML local na porta 8085. O PDF da UML não baixa por script (HTTP 403), então a cláusula de cada regra é conferida à mão.
- Transições de estado: refeitas nos 3 diagramas de estados e conferidas seta por seta com o Quadro 2.6 (F1 a F13) e com as regras BR-B7 e BR-C2.
- Observabilidade: n/a.
