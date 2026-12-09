# Tasks

Fonte de verdade: repositório do código em `39b9d70`. Os caminhos `Esclari.Api/` e `web/` são dele. Os diagramas precisam do PlantUML local na porta 8085.

## 1. Evidências do código

- [x] 1.1 Criar `evidencias.md` nesta change, com uma linha por RF do D1: arquivo que implementa, teste que exercita e status pela regra do D8. Verificar: os 63 RF do D1 têm linha, todo caminho citado existe em `39b9d70` (`git cat-file -e 39b9d70:<caminho>`) e todo RF sem teste está como "Em desenvolvimento".
- [x] 1.2 Acrescentar a `evidencias.md` a fonte de cada RNF, de cada BR nova ou reescrita e de cada transição F1 a F13. Verificar: nenhum item sem arquivo, AD ou spec do código; as divergências entre código e decisão estão listadas no fim do arquivo.

## 2. Capítulo 02: perfis, requisitos e mapa

- [x] 2.1 Reescrever "Perfis de usuário" e o Quadro 2.1 com Aluno, Atendente, Líder de semestre, Gestor, Sistema (agendador), provedor de IA, SMTP e Web Push. Verificar: o texto não fala mais em escolher perfil nem em Administrador, e cita o Quadro 2.9 para as funções.
- [x] 2.2 Reescrever a introdução dos requisitos funcionais e o Quadro 2.2 com os RF do D1, em frases "O sistema deve…", com Prioridade, Status e Origem. Verificar: os IDs do quadro são exatamente os do D1, sem repetição, e o Status de cada um é igual ao de `evidencias.md`.
- [x] 2.3 Trocar o Quadro 2.3 pelo mapa de RF, RNF, BR e F (D3 e D4), entre os comentários `ids-antigos`. Verificar: um script no scratchpad extrai todos os IDs de `git show HEAD:docs/02-especificacao-do-projeto.md` e confirma que cada um aparece no mapa.
- [x] 2.4 Reescrever o Quadro 2.4 com RNF-01 a RNF-22 (D2), com número e unidade em todo limite. Verificar: cada valor confere com a fonte em `evidencias.md` (`Seguranca.cs`, `CookieDeSessao.cs`, `AnexoDeFormulario.cs`, `Conferencia.cs`), e o RNF-03 separa os anexos da conversa dos anexos do chamado.

## 3. Capítulo 02: regras, estados, prazos e indicadores

- [x] 3.1 Reescrever o Quadro 2.5: BR mantidas, BR-E2 a BR-E4 fora, BR-A8 escrita, regras novas no fim de cada grupo e grupo J de prazos. Verificar: toda BR da coluna Origem do Quadro 2.2 existe no Quadro 2.5, e toda BR do Quadro 2.5 é origem de algum RF ou RNF.
- [x] 3.2 Reescrever o Quadro 2.6 com F1 a F13 e, na mesma tarefa, `src/diagramas/estados-chamado.puml` e o PNG. Verificar: cada linha confere com `Chamado.cs` e `PermissoesChamado.cs`; a figura tem as 13 transições; a etapa (a) do check passa.
- [x] 3.3 Criar `estados-conversa.puml` e `estados-artigo.puml` (D9), com os PNG, e incluí-los como Figuras 2.2 e 2.3, com texto de apoio e texto alternativo. Verificar: os dois PNG abrem sem erro de sintaxe, com acentos corretos, e a etapa (a) do check passa.
- [x] 3.4 Reescrever o Quadro 2.7 com os 14 indicadores do painel, os detalhes de prazo e a categoria certa na abertura. Verificar: cada definição confere com `CalculoIndicadores.cs`, `CalculoDetalhe.cs` e `ClassificacaoNaAbertura.cs`, inclusive o desconto de Aguardando aluno e a exclusão dos duplicados.
- [x] 3.5 Atualizar o Quadro 2.8 (Moodle "fora do MVP", liderança e aceite da OpenAI como pendências) e criar a seção "Funções, permissões e prazos" com os Quadros 2.9, 2.10 e 2.11. Verificar: 13 funções iguais às de `Funcoes.cs`, com 3 marcadas "além do MVP"; a matriz confere com `PermissoesChamado.cs`; os 7 prazos e padrões conferem com `Prazos.cs`.

## 4. Numeração e troca de IDs

- [x] 4.1 Renumerar os quadros dos casos de uso para 2.12 a 2.34 e o diagrama de casos de uso para Figura 2.4, com as referências a eles no capítulo 02 e "hoje Quadro 2.12" na proposta de `docs-casos-de-uso`. Verificar: `grep -nE '^(Quadro|Figura) 2\.' docs/02-especificacao-do-projeto.md` dá sequências contínuas, de 2.1 a 2.34 e de 2.1 a 2.4.
- [x] 4.2 Trocar os IDs, em uma só passagem e com as faixas expandidas (D3), nos casos de uso do capítulo 02 e nos capítulos 04, 05, 07, 08 e 10. Verificar: o número de citações de RF por arquivo é igual ao de antes, somadas as faixas expandidas, e o diff foi lido linha a linha.
- [x] 4.3 Trocar os IDs em `casos-de-uso`, `fluxo-principal`, `sequencia-atendimento`, `sequencia-chamado`, `sequencia-conversa` e `sequencia-login`, e gerar os PNG dos que mudarem. Verificar: a etapa (a) do check passa, e os PNG foram abertos e conferidos.
- [x] 4.4 Atualizar no capítulo 01 as três frases sobre o RNF-08 e o RNF-09 "atuais", e no `docs/00-glossario.md` os termos que o capítulo 02 passou a definir de outro jeito. Verificar: `grep -nE 'RNF-0[89]' docs/01-documentacao-de-contexto.md` não mostra texto que fale da versão anterior como atual.

## 5. Check dos IDs

- [x] 5.1 Criar a etapa (d) em `.claude/scripts/check-docs.mjs` (D5) e citá-la em `AGENTS.md`. Verificar que ela falha com cada um destes casos, inserido e depois retirado de `docs/04-projeto-de-interface.md`: `RF-05`, `BR-E3` e `RF-999`; e que passa sem eles.

## 6. Conferência final

- [x] 6.1 Rodar `node .claude/scripts/check-docs.mjs`. Verificar: termina com `CHECK OK`, com as etapas (a), (b), (c) e (d) na saída.
- [x] 6.2 Conferir os links e imagens relativos dos arquivos alterados e a ausência de mudança em `docs/requisitos-abnt-v1/`, `docs/pesquisas/` e `src/prototipo/`. Verificar: todo alvo existe, e `git status --short` não lista essas três pastas.

## Workflow follow-up

- Rodar `/openspec-verify-change` e o subagente `spec-reviewer` antes do archive.
- Arquivar a change com `/openspec-archive-change`.
- Commit e push só com o "ok" do dono.
