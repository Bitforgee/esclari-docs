# Registro do apply

Conferido em 09/12/2026, com o repositório em `32ed2ac` mais as alterações desta change (ainda sem commit).

## Achados e decisões durante o apply

- **1.1: PDF da UML não obtido.** Foi aplicado o plano B da própria tarefa: a coluna "Cláusula" do D2 ficou com o título e a nota "número a conferir" nas 29 linhas, e o `docs/README.md` declara a conferência pendente. **Pendente do dono**: o PDF (formal/17-12-05) ou os números de cláusula.
- **1.1: o `grep` da tarefa dá 33, não 29**, porque as 4 linhas do D8 (CL1, ST1, ST2, ST6) também começam com `| ST…`. A contagem foi feita só na seção D2 (29, todas com a nota), e o D8 ficou como está.
- **8.2: são 10 diagramas alterados, e não 8** (6 de casos de uso, `contexto` e 3 de estados), mais o `processo-atual`, só conferido. A tabela abaixo tem os 11.
- **4.1: o D6 foi estendido em dois pontos, para não perder gatilho do Quadro 2.6.**
  - O F2 tem duas setas, uma por gatilho: `assumir` e `resposta pública [sem a marca "aguardando"]`. O D6 só trazia a segunda.
  - O F6 traz os dois gatilhos do quadro: "o aluno rejeita ou escreve na resolução".
  - A resposta da equipe se chama `resposta pública`, para não se confundir com o `o aluno responde` do F4.
- **4.2: o gatilho da seta Aberta → Transferida** é `o aluno confirma "Falar com atendente"`, e não uma mensagem, para não se confundir com a autotransição `mensagem do aluno` (ST4).
- **Layout.**
  - O `!pragma layout smetana` saiu dos 6 diagramas de casos de uso, porque com ele as notas das relações `extend` caíam umas sobre as outras (Figura 2.5) e as linhas atravessavam a nota (Figura 2.6). O layout padrão (Graphviz) ficou legível.
  - O `casos-de-uso-atendimento-aluno` está em `top to bottom`, porque de lado as quatro notas ainda se sobrepunham; a imagem sai larga (3010 px).
  - O `estados-chamado` está em `left to right`, porque assim o estado inicial fica fora do estado composto.
- **GE1.** Os 10 diagramas alterados ganharam `title` com o tipo (`uc Acesso`, `stm Chamado` etc.). O `processo-atual`, que não foi alterado, não tem `title`; a legenda da Figura 1.1 faz o papel dele, que é o desvio "moldura" do D3.
- **Quadro 2.12 × diagramas (2.2).** Os 73 pares ator–UC dos 6 `.puml` são iguais aos das colunas de atores do quadro, e os 44 UC batem. Nenhuma diferença nova.
- **Figura 1.2 (3.2).** A legenda passou a "Contexto do Esclari: diagrama de casos de uso de resumo". Os casos de uso de resumo levam a série entre parênteses (`UC-1xx` a `UC-6xx`) para ligar ao capítulo 02.
- **Capítulo 05 (6.1).** A frase ficou logo abaixo do título "Modelo conceitual", antes das duas figuras ER.

## 4.1 Setas de `estados-chamado` conferidas contra o Quadro 2.6

| Código | Setas no diagrama | Conferência |
|---|---|---|
| F1 | `[*] --> Aberto : / sem responsável` + nota com o F1 e o gatilho | Só efeito na seta (ST2); gatilho na nota |
| F2 | Aberto → Em atendimento: `assumir`; e `resposta pública [sem a marca "aguardando"]` | Os dois gatilhos do quadro |
| F3 | Aberto → Aguardando aluno e Em atendimento → Aguardando aluno: `resposta pública [com a marca "aguardando"]`; Aguardando aluno → Em atendimento: `resposta pública [sem a marca "aguardando"]` | Guardas do F2 e do F3 se excluem; a seta nova é a lacuna do D6 |
| F4 | Aguardando aluno → Em atendimento: `o aluno responde` | Igual ao quadro |
| F5 | Em andamento → Resolvido: `resolver [com texto de resolução]` | Sem o `[em andamento]` redundante |
| F6 | Resolvido → escolha: `o aluno rejeita ou escreve na resolução [no prazo, com motivo] / reaberturas + 1`; escolha → Em atendimento `[há responsável ativo]`; escolha → Aberto `[else]` | Destino depende do responsável ativo |
| F7 | Resolvido → Fechado: `o aluno confirma / motivo = confirmado`; `after(7 dias) / motivo = fechado automaticamente` | Uma seta por gatilho |
| F8 | Em andamento → Fechado: `o aluno cancela / motivo = cancelado` | Vale nos três estados |
| F9 | Em andamento → Aberto: `encaminhar [setor comum] / sem responsável, encaminhamentos + 1` | Igual ao quadro |
| F10 | Em andamento → Aberto: `subir de etapa`; Aberto → Aberto e Em atendimento → Aberto: `after(prazo da etapa)` | Por prazo, só de Aberto e Em atendimento |
| F11 | Em andamento → Fechado: `marcar como duplicado / motivo = duplicado` | Igual ao quadro |
| F12 | Aguardando aluno → Resolvido: `after(7 dias) / resolução automática` | Igual ao quadro |
| F13 | Em atendimento → Aberto e Aguardando aluno → Aberto: `o responsável é desativado / sem responsável` | Uma seta por estado de origem |

`grep` do `estados-chamado.puml`: `^[*] -->` = 1; `--> [*]` = 0; `after(` = 4; `[em andamento` = 0; `grep -cw` dos códigos F1 a F13: todos maiores que 0 (F1 só na nota).

## 5.1 `processo-atual.puml` contra AT1 a AT4

| Regra | Resultado |
|---|---|
| AT1 (início, fim de atividade, fim de fluxo) | Cumpre: `start` e dois `stop` (fim de atividade; cada ramo termina a atividade toda) |
| AT2 (decisão com guardas que se excluem; junção) | Cumpre: `[sim]` e `[não]`; os ramos não se reencontram, então não há junção |
| AT3 (sem conector de página) | Não se aplica: só o `fluxo-principal` tem `(A)` |
| AT4 (raia é partição) | Cumpre: `\|Aluno\|` e `\|Coordenação\|` |

Nada divergiu: o `.puml` e o PNG não foram alterados (`git status --short` dos dois fica vazio).

## 7.1 Casos de teste da etapa (e)

Rodados em um clone (`git clone --no-hardlinks`), nunca na árvore real. Cada um falha com `arquivo:linha: regra: mensagem` ou passa, como esperado:

| Caso | Resultado |
|---|---|
| Base, com o `classes.puml` antigo (tem `string`) sem alteração | Passa |
| Segundo `[*] -->` no mesmo nível em `estados-artigo.puml` | `estados-artigo.puml:12: ST1` |
| Dois estados compostos irmãos, cada um com um `[*]` | Passa |
| `[*] --> Rascunho : F1 / criar artigo` | `estados-artigo.puml:11: ST2` |
| `[*] --> Rascunho : criar artigo` | `estados-artigo.puml:11: ST2` |
| `Fechado --> [*]` mais `Fechado --> Aberto` | `estados-chamado.puml:51: ST6` |
| Só `Fechado --> [*]` | Passa |
| `-nome : string` num `classes.puml` alterado | `classes.puml:3: CL1` |
| `DateTime` sem `<<dataType>>` num `classes.puml` alterado | `classes.puml:3: CL1` |
| `: void` num `classes.puml` alterado | `classes.puml:3: CL1` |
| `DateTime` declarado, `String` e `Boolean` num `classes.puml` alterado | Passa |

## 8.1 Pares e referências

`src/diagramas/*.puml` × `docs/diagramas/*.png`: 0 diferenças. Imagens citadas nos `.md` (fora de `requisitos-abnt-v1/`): 35, alvos ausentes: 0. `git status --short` não lista `docs/requisitos-abnt-v1/`, `docs/pesquisas/`, `src/prototipo/`, `modelo-*`, `classes.*`, `arquitetura.*`, `sequencia-*` nem `fluxo-principal.*`.

## 8.2 Diagrama × regra

"ok" = cumpre; "n/a" = não se aplica; "D3" = desvio declarado no D3 e no `docs/README.md`.

| Diagrama | UC1 | UC2 | UC3 | UC4 | ST1 | ST2 | ST3 | ST4 | ST5 | ST6 | ST7 | AT1 a AT4 | GE1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `casos-de-uso-acesso` | ok | ok | n/a | n/a | | | | | | | | | ok (D3) |
| `casos-de-uso-atendimento-aluno` | ok | ok | ok (nota com condição; ponto de extensão na nota: D3) | ok | | | | | | | | | ok (D3) |
| `casos-de-uso-atendimento-setores` | ok | ok | ok (idem) | ok | | | | | | | | | ok (D3) |
| `casos-de-uso-conhecimento` | ok | ok | n/a | ok | | | | | | | | | ok (D3) |
| `casos-de-uso-administracao` | ok | ok | ok (idem) | ok | | | | | | | | | ok (D3) |
| `casos-de-uso-rotinas` | ok | ok | n/a | n/a | | | | | | | | | ok (D3) |
| `contexto` | ok | ok | n/a | ok | | | | | | | | | ok (D3) |
| `estados-chamado` | | | | | ok | ok | ok (código F antes do gatilho: D3) | ok (guardas do F2 e do F3; escolha no F6) | ok | ok | ok (F10 em Aberto) | | ok (D3) |
| `estados-conversa` | | | | | ok | ok | ok | ok (escolha inicial) | ok | ok | ok (autotransição) | | ok (D3) |
| `estados-artigo` | | | | | ok | ok | ok | ok | n/a | ok | n/a | | ok (D3) |
| `processo-atual` (não alterado) | | | | | | | | | | | | ok (AT3 n/a) | D3 (a legenda da Figura 1.1 substitui o título) |

Toda célula "D3" tem linha correspondente no quadro de exceções do D3: moldura com cabeçalho (GE1), compartimento "extension points" (UC3) e código F antes do gatilho (ST3).

## 7.2 Saída do check

Ver o fim da mensagem final do apply; a saída da última execução (todas as etapas de (a) a (e)) foi:

```
(a) diagramas alterados: 10
(b) nome antigo: 0 ocorrência(s) em 77 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 39 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 0 diagrama(s) de classes alterado(s)
CHECK OK
```
