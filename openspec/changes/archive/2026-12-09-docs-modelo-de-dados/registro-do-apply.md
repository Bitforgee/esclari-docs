# Registro do apply — docs-modelo-de-dados

## Decisão do dono sobre o portão (tarefa 1.1)

Em 09/12/2026, `docs-arquitetura-e-implantacao` ainda estava em `openspec/changes/`, só com `proposal.md`. O dono escolheu aplicar os diagramas agora (tarefas 1.2 a 5.4) e deixar o capítulo 05 (grupo 6) e a numeração das figuras para depois dessa change. A tarefa 1.1 continua aberta.

## 1.2 Fonte e PlantUML (09/12/2026)

- Repositório do produto: `D:\Repos\esclari`, branch `main`, `HEAD` = `65fa99d`.
- Última migration: `20261206025627_CategoriaDescritaEAlternativas`.
- `git -C D:\Repos\esclari diff --stat 65fa99d HEAD -- Esclari.Api/Dados`: saída vazia.
- PlantUML local: `curl -s -X POST --data-binary @ping.puml -H "Content-Type: text/plain; charset=utf-8" http://localhost:8085/png -o ping.png -w http=%{http_code}` → `http=200`; `file ping.png` → `PNG image data, 77 x 114, 8-bit colormap, non-interlaced`.
- Correção da tarefa: o comando original passava o texto `@startuml...` direto em `--data-binary`, e o `curl` o lê como nome de arquivo; o texto da tarefa foi ajustado para usar um `.puml`.

## 1.3 Script do snapshot

`$CLAUDE_JOB_DIR/tmp/snapshot.mjs` (descartável, fora do repositório) lê o snapshot e grava `snapshot.json`. Saída conferida em 09/12/2026:

```
tabelas: 43
mvp (sem as 9 excluídas): 34; áreas 12/11/11; faltando: []; sobrando: []
chamado.xmin: type xid, notNull true, concorrência [xmin]
trecho_fonte.embedding: vector(1536), nulo; índice embedding: método hnsw
categoria: 1 índice, (instituicao_id, nome) único
tabelas sem instituicao_id entre as 34: [instituicao]
concorrência: chamado.xmin, versao_fluxo.publicada_em, push_saida.enviado_em
```

## 2.1 Enumerações: constantes de `Dados/` contra o D4

Lidas com `grep -o 'const string X = "..."'` em `Chamados/Estados*`, `Motivos*`, `Origens*`, `Tipos*`, `Conversas/Desfechos` e `Tipos`, `Artigos/EstadosArtigo`, `Documentos/EstadosDocumento`, `Avisos/AvisoValidade`, `Fluxos/DestinosEtapa` e `CondicaoCaminho`, `Usuarios/TipoDeUsuario`, `Matricula.Turnos` e `Modalidades`, `Validade` e `CsvMatriculas.cs:65`. Resultado: as 20 enumerações do D4 batem em nome de valor e em garantia, sem correção.

- Garantia de banco só em `Turno`, `Modalidade` (CHECK no `matricula`) e `AtributoDaCondicao` (CHECK no `condicao_caminho`); `SistemaDoTipo` tem índice único parcial; todas as outras só existem na API. `SituacaoDaMatricula` (ATIVA, INATIVA) só é validada na importação de CSV.
- `Funcao`: os 13 códigos de `Funcoes.Todas` são iguais aos do Quadro 2.9 (`diff` dos dois conjuntos vazio).
- `TipoDeResposta` usa minúsculas no código (`resposta`, `pergunta`, `sem_base`, `transferir`, `fora_do_escopo`).
- O nome do tipo "Líder de semestre" (`TipoDeUsuario.NomeDoLider`) não é enumeração: é o nome do tipo criado pela instituição, e fica fora do Quadro 5.1.

## 2.2 Mapa de operações (classe.operação → UC → F)

Lido em 09/12/2026 contra o Quadro 2.12 (linhas `UC-xxx`) e o Quadro 2.6 (F1 a F13). Os UC antigos citados no capítulo 05 (UC-302, 207, 208, 209, 306, 308, 604 e 502) continuam com o mesmo significado: a reescrita dos casos de uso não os renumerou.

| Operação | UC | F |
|---|---|---|
| Chamado.assumir | UC-302 | F2 |
| Chamado.responderComoAluno | UC-207 | F4 |
| Chamado.responderComoEquipe | UC-303, UC-304 | F2, F3 |
| Chamado.anotar | UC-303 | — |
| Chamado.resolver | UC-305 | F5 |
| Chamado.confirmar | UC-208 | F7 |
| Chamado.rejeitar | UC-208 | F6 |
| Chamado.cancelar | UC-209 | F8 |
| Chamado.encaminhar | UC-306 | F9 |
| Chamado.subir | UC-307, UC-605 | F10 |
| Chamado.reclassificar | UC-308 | — |
| Chamado.marcarDuplicado | UC-309 | F11 |
| Chamado.devolverAFila | UC-502 | F13 |
| Chamado.fecharPorInatividade | UC-604 | F7 |
| Chamado.lembrarAluno | UC-602 | — |
| Chamado.resolverPorFaltaDeResposta | UC-603 | F12 |
| Chamado.marcarAtrasoAvisado | UC-606 | — |
| Conversa.receberDoAluno, avaliar, encerrar | UC-201 | — |
| Conversa.transferir | UC-203 | F1 |
| Conversa.abandonar | UC-601 | — |
| Artigo.novaVersao | UC-401 | — |
| Artigo.ativar, arquivar | UC-402 | — |
| Artigo.renovar, Documento.renovar | UC-403 | — |
| Documento.novaVersao, arquivar | UC-404 (RF-604) | — |
| Fluxo.salvarRascunho | UC-506 | — |
| Fluxo.publicar | UC-508 | — |
| Usuario.definirSenha | UC-102 | — |
| Usuario.trocarSenha | UC-104 | — |
| Usuario.ativarDoisFatores, removerDoisFatores | UC-103 (e UC-501, que redefine) | — |
| Usuario.desativar | UC-502 | F13 |
| Usuario.definirTipo, vincularSetores | UC-501 | — |
| Usuario.adicionarMatricula | UC-504 | — |
| TipoDeUsuario.redefinir | UC-503 | — |

**Saem do diagrama (sem UC nem F), reportados como divergência entre o código e o capítulo 02:** `Fluxo.descartarRascunho` (o UC-508, exceção E1, só menciona que "outra pessoa o descartou"; o capítulo não tem passo de descartar) e `Usuario.reativar` (o capítulo 02 só descreve desativar, UC-502). Cadastros (Setor, Categoria, Curso, RespostaPronta) ficam sem operação: só criar e alterar (UC-505).

## Grupo 3 — Diagramas de classes (09/12/2026)

- 3.1 `classes-acesso-e-cadastros` (10 classes, 2109×1311), 3.2 `classes-conversa-e-chamado` (11 classes, 2648×1372) e 3.3 `classes-conhecimento-e-fluxos` (11 classes, 3 `<<dataType>>`, 1991×1062). Os três PNG foram abertos e conferidos.
- Verificação (3.1 a 3.3): `grep -c '^class [A-Za-z]* {'` deu 10, 11 e 11; a busca por tipos de C# (`long|int|string|...`, `DateOnly`, `List<`, `[]`) não achou nada nos três; as operações de B e C batem com o mapa da tarefa 2.2 (Conversa 5, Chamado 17, Artigo 4, Documento 3, Fluxo 2), sem sobra nem falta.
- **Exceção ao "nenhum atributo termina em `Id`":** `AvisoValidade.itemId` (figura C). Não é chave estrangeira: é a metade `(tipo, itemId)` da referência polimórfica a Artigo ou Documento, e a nota da figura diz isso (tarefa 3.3 pede essa nota). Nenhum outro atributo termina em `Id`.
- Papéis duplicados (Chamado–Usuario, Chamado–Categoria, Curso–Setor) e as associações do Usuario com muitas pontas na figura B usam o **nome da associação** no meio da linha (`: solicitante`, `: responsável`, `: aluno`...) e só a multiplicidade na ponta, porque os rótulos de ponta se sobrepunham. As demais associações mantêm papel + multiplicidade na ponta.
- 3.4 Apagados `src/diagramas/classes.puml` e `docs/diagramas/classes.png`. Saída de `node .claude/scripts/check-docs.mjs`: `(a) diagramas alterados: 3`, `(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 3 diagrama(s) de classes alterado(s)`, `CHECK OK`.
- **Efeito colateral aceito (grupo 6 adiado):** `docs/05-arquitetura-da-solucao.md` (linhas 83 e 127) ainda aponta para `diagramas/classes.png` e `classes.puml`, que não existem mais. A figura 5.x e o parágrafo das fontes são reescritos no grupo 6.

## Grupo 4 — Modelo lógico (09/12/2026)

- Método: um script descartável (`$CLAUDE_JOB_DIR/tmp/gen-logico.mjs`, fora do repo) gera os três `.puml` a partir do `snapshot.json` que a tarefa 1.3 extraiu de `EsclariDbModelSnapshot.cs`: colunas, tipos (verbatim do snapshot, inclusive `character varying(20|30|120|500)` e `xid`), NOT NULL, PK/FK, índices únicos (com `WHERE` dos parciais), HNSW de `trecho_fonte.embedding` e CHECK com o nome do snapshot. `instituicao_id` aparece em cada tabela, sem ligação desenhada (nota em cada figura). Tokens de concorrência (`chamado.xmin`, `versao_fluxo.publicada_em`, `push_saida.enviado_em`) vão como estereótipo da coluna. Cardinalidade da ponta filha: `o|` só quando há índice único sem filtro, ou com filtro `<coluna> IS NOT NULL` (`chamado.conversa_id`, `artigo.origem_chamado_id`); os únicos parciais por outro filtro (`ux_versao_rascunho`, `ux_caminho_fluxo_padrao`) não tornam a ligação 1:1.
- Figuras: `modelo-logico-acesso-e-cadastros` (12 tabelas, 2405×1214), `modelo-logico-conversa-e-chamado` (11 tabelas e 8 caixas `<<outra figura>>`, 3281×1555; a mais larga, porque `chamado` tem 27 colunas e a figura tem 4 níveis de ligação) e `modelo-logico-conhecimento-e-fluxos` (11 tabelas e 3 caixas, 2326×1453). Os três PNG foram abertos.
- 4.4 Verificação do D8 (`verify-logico.mjs`): compara os `entity` completos dos três arquivos com o snapshot menos as 9 excluídas, e cada coluna por nome, tipo e NOT NULL.

```
tabelas: 34, faltando: 0, sobrando: 0, repetidas: 0
colunas divergentes: 0
```

  Prova de que o script enxerga defeito: com um `char(11)` trocado por `varchar(11)` e uma coluna apagada numa cópia, ele dá `colunas divergentes: 2` (`usuario.cpf` e `token_acesso.hash`).
- `grep -rn 'usuario_papel\|aluno_curso\|regra_roteamento\|triagem' src/diagramas/modelo-logico-*.puml` → nenhum resultado. `grep -c 'xmin'` no arquivo de conversa e chamado → 1. `grep -c '^entity [a-z_]* {'` → 12, 11 e 11.
- Apagados `src/diagramas/modelo-logico.puml` e `docs/diagramas/modelo-logico.png`.

## Grupo 5 — Modelo conceitual (09/12/2026)

- Três arquivos `@startchen`, um por área, com a mesma divisão das classes: `modelo-conceitual-acesso-e-cadastros` (10 entidades, 9 relacionamentos, 765×1349), `modelo-conceitual-conversa-e-chamado` (11 entidades completas, 23 relacionamentos, 2866×1572) e `modelo-conceitual-conhecimento-e-fluxos` (11 entidades completas, 13 relacionamentos, 1188×1320). Os três PNG foram abertos.
- Convenção das cardinalidades `(mín,máx)`: a do estilo do diagrama antigo (de "olhar através"): o par ao lado da entidade referenciada diz quantas dela há por registro da tabela com a chave estrangeira (`(1,1)` se a FK é NOT NULL, `(0,1)` se anulável), e o par ao lado da entidade com a FK diz quantas há por registro referenciado (`(0,1)` se há índice único na FK, `(0,n)` nos demais). O mínimo `1` do lado "muitos" (`(1,n)`) só aparece onde as figuras de classes já dizem `1..*` (Conversa–MensagemConversa e as três versões); vem de regra da API, não do banco.
- ATENDE é o N:N `(0,n)`–`(0,n)` entre USUARIO e SETOR (a junção `atendente_setor` não é entidade); `tipo_usuario_funcao` não aparece (é o atributo multivalorado `funcoes`); LIDERA_TURMA leva o atributo `Semestre` (curso e semestre juntos ou nenhum dos dois) e COORDENA fica em separado; GERA liga CONVERSA `(1,1)` a CHAMADO `(0,1)`; CITACAO_ARTIGO tem duas fontes opcionais (REFERE_VERSAO e REFERE_TRECHO); AVISO_VALIDADE e EMAIL_SAIDA não têm relacionamento.
- Entidades de outra figura aparecem **sem atributo** (sem `Id`): 8 em conversa e chamado e 3 em conhecimento e fluxos; é assim que se distinguem das completas (`grep -c '<<key>>'` dá 10, 11 e 11). O capítulo precisa dizer isso na legenda da figura.
- Divergência deliberada do lógico: `etapa_fluxo` tem as duas chaves (`caminho_fluxo_id` e `versao_fluxo_id`); no conceitual só PERCORRE (caminho–etapa), porque a versão se obtém pelo caminho.
- 5.4 Apagados `src/diagramas/modelo-conceitual.puml` e `docs/diagramas/modelo-conceitual.png`. `grep -rn 'REGRA_ROTEAMENTO' src/diagramas` → 0 ocorrências; nenhuma entidade `USUARIO_PAPEL` nem `ALUNO_CURSO`. Saída de `node .claude/scripts/check-docs.mjs`: `(a) diagramas alterados: 9`, `(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 3 diagrama(s) de classes alterado(s)`, `CHECK OK`.

## Ajuste no design

- D3 (operações): `Fluxo.descartarRascunho` e `Usuario.reativar` saíram da lista, como a tarefa 2.2 decidiu.

## 1.1 Portão e numeração das figuras (09/12/2026, retomada do apply)

A `docs-arquitetura-e-implantacao` foi aplicada, verificada, arquivada e publicada (commits `b48087e` e `04567d4`), então o portão que a decisão do dono deixou aberto fechou.

```
ls openspec/changes/archive | grep arquitetura-e-implantacao  -> 2026-12-09-docs-arquitetura-e-implantacao
openspec list --json | grep -c '"docs-arquitetura-e-implantacao"'  -> 0
grep -n '^Figura 5\.' docs/05-arquitetura-da-solucao.md  -> 5.1 a 5.7 (arquitetura, implantação, quatro sequências, roteamento), depois as legadas 5.8, 5.9 e 5.10
```

**N = 7.** A última figura antes da seção "Diagrama de classes" é a 5.7, então as nove figuras ocupam 5.8 a 5.16: classes 5.8 a 5.10, conceitual 5.11 a 5.13, lógico 5.14 a 5.16. O Quadro 5.1 (tipos enumerados) continua sendo o primeiro quadro do capítulo.

Referências fora do capítulo 05 conferidas antes de editar (`grep -rnE 'Figura 5\.(8|9|10)|Quadro 5\.1|classes\.(puml|png)|modelo-(conceitual|logico)\.(puml|png)|perfis do usuário'` em `*.md`, `*.mjs`, `*.json` e `*.puml`, sem `requisitos-abnt-v1` e sem `openspec/changes/archive`): só duas ocorrências, e nenhuma é desta change. `.claude/scripts/check-docs.mjs:145` é um comentário sobre o `classes.puml` antigo, e `src/diagramas/fluxo-principal.puml:14` diz "perfis do usuário", que o design já deixa para `docs-interface-e-template` (Non-Goals). Nenhum outro capítulo nem o `README.md` cita número de figura do capítulo 05.

### Títulos das figuras de classes (GE1)

Os três `classes-*.puml` tinham `title class: ...` (com dois-pontos), e os diagramas já convertidos usam `title <tipo> <Nome>` sem dois-pontos (`uc Acesso`, `stm Chamado`, `cmp Arquitetura`). Corrigido para `title class Acesso e cadastros`, `title class Conversa, chamado e envio` e `title class Conhecimento e fluxos`, e os três PNG foram regerados (`http=200`, PNG reconhecido por `file`). Os dois modelos ER (`modelo-conceitual-*` e `modelo-logico-*`) ficam com `Modelo lógico: <área>`, porque não são UML e o quadro de desvios do README já os declara.
O PNG de `classes-acesso-e-cadastros` saiu com 1696 x 1192, e não 2109 x 1311 como o grupo 3 registrou; foi aberto de novo e está legível, com as 10 classes, os papéis e a nota.

## 6.1 a 6.4 Capítulo 05 e README (09/12/2026)

- **6.1.** As seções "Diagrama de classes", "Modelo conceitual" e "Modelo lógico" foram reescritas com as Figuras 5.8 a 5.16 (classes 5.8 a 5.10, conceitual 5.11 a 5.13, lógico 5.14 a 5.16), cada uma com título, imagem, texto alternativo e "Fonte: elaborado pelos autores (2026).". A frase "notação de ER, não UML" continua antes do conceitual. `grep -n 'VinculoCurso\|RegraRoteamento\|aluno_curso\|usuario_papel\|setor\.triagem\|gerado por sequência'` só acha a frase que cita `usuario_papel` como tabela legada, sem uso; `grep -c '(diagramas/\(classes\|modelo-conceitual\|modelo-logico\)-'` dá 9 e cada PNG existe. Legendas do capítulo na ordem: Figuras 5.1 a 5.16 e Quadros 5.1 a 5.4, sem repetição nem salto.
- **Como as figuras foram descritas (o que está desenhado, e não o que o texto antigo dizia).** A cardinalidade do conceitual é a de "olhar através" do grupo 5: o par ao lado de uma entidade diz quantas ocorrências dela se ligam a uma ocorrência da outra; o capítulo dá o exemplo `TIPO_USUARIO –(1,1)– CLASSIFICA –(0,n)– USUARIO`. No lógico, o asterisco é NOT NULL, `UK` e `CK` ficam abaixo da linha com o nome do snapshot, `«token de concorrência»` marca as colunas de concorrência e a ponta `o|` aparece só com índice único na chave estrangeira. As entidades de outra área aparecem sem o identificador no conceitual e só com a PK e «outra figura» no lógico, e o capítulo diz as duas coisas.
- **"Triagem" (RF-502).** O texto do RF-502 não diz "Triagem" (as menções do capítulo 02 estão no quadro de mudanças, linhas 138 e 163). A evidência é do código: `Esclari.Api/Plataforma/Criacao.cs:40-45` cria o setor `Setor.Criar("Triagem")` junto com a instituição e o usa como setor de partida de `Fluxo.CriarGeral`. O capítulo diz só isso: o banco não tem coluna nem índice de triagem, e "Triagem" é o nome do setor de partida do fluxo geral de "Não classificado".
- **RNF-06 e os gatilhos.** O snapshot do EF não os traz, mas as migrations os criam em SQL (`Up()` de `20261102025744_Inicial` e de `20261102132030_Lote2`, os do `Down()` só desfazem): `append_only` (`BEFORE UPDATE OR DELETE`) em `mensagem_conversa`, `citacao_artigo`, `versao_artigo`, `mensagem_chamado`, `evento_chamado`, `anexo` e `versao_documento` (as 7 tabelas de histórico do RNF-06); `protege_trecho_fonte` em `trecho_fonte` (`20261129154651_ConfiguracaoIa`: recusa DELETE e só deixa mudar o embedding vazio e as tentativas); `recusa_troca_de_slug` em `instituicao`. Nenhuma migration posterior os remove. O parágrafo do lógico lista os gatilhos como garantia do banco, diz que não aparecem nas figuras e não os põe do lado da API.
- **As nove tabelas excluídas.** O parágrafo usa as mesmas palavras da nota "Além do MVP no código" da "Hospedagem" (área do operador, Moodle, MCP, provedor de IA, aparência) e remete ao anexo "Além do MVP", que o fechamento da documentação cria; não cita o nome interno da change. As 11 colunas de aparência de `instituicao` conferem com o `snapshot.json` (25 colunas, 14 ficam: `id`, 7 `prazo_*`, `slug`, `nome`, `fuso`, `ativa`, `criada_em`, `ultimo_numero_chamado`).
- **6.2 Quadro 5.1.** Reescrito com as 20 enumerações, a coluna "Atributo" e a coluna "Garantia", no plural "Tipos enumerados dos diagramas de classes"; `Funcao` remete ao Quadro 2.9. A garantia de `SistemaDoTipo` foi corrigida na revisão: o índice `(instituicao_id, sistema) WHERE sistema is not null` só impede dois tipos do mesmo sistema na instituição, e nenhum CHECK confere os valores, então a linha diz "API; o banco só impede dois tipos do mesmo sistema na instituição (índice único parcial)", no mesmo critério da linha de `Funcao` (o D4 estava mais folgado que o código). **O comando de verificação da tarefa está errado como escrito:** `grep -h '^enum ' src/diagramas/classes-*.puml | wc -l` dá 0, porque as enumerações ficam recuadas dentro de `package "Tipos"`. O comando que vale é `grep -hE '^\s*enum ' src/diagramas/classes-*.puml | wc -l`, que dá 20 (5, 7 e 8). Saída de `confere-quadro51.mjs` (compara o quadro com as enumerações desenhadas e com a tabela do D4):

```
enums desenhadas: 20; linhas do quadro: 20; enum sem linha: []; linha sem enum: []
valores diferentes do D4 (fora Funcao e SistemaDoTipo, que têm texto livre): 0 []
valores proibidos no quadro: []   (PUBLICADO, ESCALADA, RECUSADA, SETOR_FIXO)
```

- **6.3.** O parágrafo do lógico separa o que o banco garante (número único por instituição com o contador `ultimo_numero_chamado`, um chamado por conversa, CPF e e-mail únicos por instituição, um fluxo por categoria, um rascunho por fluxo, um caminho padrão, `xmin` e os dois outros tokens de concorrência, o vetor com índice HNSW e os gatilhos) do que é da API (filtro por instituição, CPF, limites de descrição e exemplos, categoria padrão, situação da matrícula, enumerações "API"). `grep -n 'RF-502'` aparece só ligado ao fluxo geral. A lista final de fontes cita os nove `.puml`. Três correções de texto feitas na conferência: (1) o rascunho dizia que o chamado tem "no máximo uma conversa"; `chamado.conversa_id` é NOT NULL, então o capítulo diz que todo chamado nasce de exatamente uma conversa; (2) a direção do BR-C10 estava invertida em dois parágrafos ("um artigo vem de no máximo um chamado"): o índice único em `artigo.origem_chamado_id` e o BR-C10 dizem que **um chamado dá origem a no máximo um artigo**, e os dois trechos foram reescritos assim; (3) o BR-E6 estava ligado ao caminho padrão, e agora cobre só "um fluxo por categoria" e "um rascunho por fluxo", com o caminho padrão e o BR-C10 depois do ponto e vírgula.
- **6.4 README.** A linha de desvio dos modelos ER passou a citar `modelo-conceitual-*` e `modelo-logico-*`; o quadro de classes não cita nome de arquivo. A expectativa da tarefa, "nenhum desvio novo", **deixou de valer** na 7.2: o papel da ponta como nome da associação na Figura 5.9 entrou no quadro de desvios (ver a 7.2). `grep -n 'modelo-conceitual\|modelo-logico\|classes\.puml' docs/README.md` mostra só os nomes novos.
- O arquivo do capítulo está em CRLF na cópia de trabalho (`core.autocrlf=true`); a troca das seções foi feita preservando o CRLF, e o `git diff` não mostra mudança de fim de linha.

## 7.1 Pares e referências (09/12/2026)

```
src/diagramas: 28 arquivos; docs/diagramas: 28 arquivos; diferenças de nomes: 0
imagens citadas em docs/**/*.md e README.md (sem requisitos-abnt-v1) com arquivo ausente: 0
git status --short -- docs/requisitos-abnt-v1: vazio
git status filtrado a src/diagramas e docs/diagramas: 9 .puml novos, 9 PNG novos, e D em classes, modelo-conceitual e modelo-logico (.puml e PNG)
```

As três imagens que a `docs-arquitetura-e-implantacao` listou como ausentes esperadas (`classes.png`, `modelo-conceitual.png`, `modelo-logico.png`) agora apontam para os nove PNG novos, então o capítulo 05 não tem mais imagem quebrada.

## 7.2 IDs, figura × regra do checklist, D8 e divergências (09/12/2026)

IDs citados nas três seções do capítulo, com o nome que cada um tem no capítulo 02 (saída de `ids-dm.mjs`; o significado de cada um foi relido ao escrever o parágrafo que o cita). Os Quadros 1.4, 2.6, 2.9, 2.11 e 2.12, citados no texto, existem.

IDs citados nas três seções: 65; sem linha no capítulo 02: []
| ID | Nome no capítulo 02 |
|---|---|
| BR-B8 | A conversa guarda uma cópia de cada resposta exibida, com o texto, o que o modelo devolveu, as fontes citadas,... |
| BR-C7 | Todo artigo e documento tem validade, de 12 meses por padrão. A situação é calculada na leitura e nunca gravad... |
| BR-C9 | O sistema avisa por e-mail quem gerencia o conhecimento, um e-mail por pessoa, quando um item ativo chega a 30... |
| BR-C10 | O artigo criado a partir de um chamado nasce em rascunho, de chamado resolvido ou fechado, por quem atende; só... |
| BR-D5 | O número do chamado tem o formato ESC-NNNNNN, é sequencial por instituição, gerado na mesma transação da abert... |
| BR-E6 | Cada categoria tem um fluxo, com versões publicadas imutáveis e um único rascunho; vale a maior versão publica... |
| BR-F1 | Qualquer transição de estado fora do Quadro 2.6 é recusada. |
| BR-J8 | Os 7 prazos do Quadro 2.11 têm um valor padrão e o operador da plataforma pode sobrescrevê-los para cada insti... |
| F1 | Nenhum (criação) → Aberto |
| F2 | Aberto → Em atendimento |
| F3 | Aberto ou Em atendimento → Aguardando aluno |
| F4 | Aguardando aluno → Em atendimento |
| F5 | Aberto, Em atendimento ou Aguardando aluno → Resolvido |
| F6 | Resolvido → Em atendimento (ou Aberto) |
| F7 | Resolvido → Fechado |
| F8 | Aberto, Em atendimento ou Aguardando aluno → Fechado |
| F9 | Aberto, Em atendimento ou Aguardando aluno → Aberto, em outro setor |
| F10 | Aberto, Em atendimento ou Aguardando aluno (manual); Aberto ou Em atendimento (por prazo) → Aberto, na etapa s... |
| F11 | Aberto, Em atendimento ou Aguardando aluno → Fechado |
| F12 | Aguardando aluno → Resolvido |
| F13 | Em atendimento ou Aguardando aluno (os abertos e resolvidos só perdem o responsável) → Aberto |
| RF-102 | O sistema deve enviar ao e-mail cadastrado um link de uso único, válido por 60 minutos, para o usuário criar o... |
| RF-103 | O sistema deve permitir que o usuário ative e desative a verificação em duas etapas (código de aplicativo aute... |
| RF-209 | O sistema deve guardar, com cada resposta exibida, o texto, a categoria sugerida e as fontes citadas com os tr... |
| RF-306 | O sistema deve numerar os chamados no formato ESC-NNNNNN, em sequência por instituição e sem buracos, e mostra... |
| RF-307 | O sistema deve permitir no máximo um chamado por conversa; repetir o pedido devolve o mesmo chamado. |
| RF-502 | O sistema deve usar o fluxo geral de "Não classificado" quando a categoria não tiver fluxo publicado ou quando... |
| RF-503 | O sistema deve permitir que o gestor edite o rascunho do fluxo de uma categoria: até 10 caminhos, de 1 a 5 eta... |
| RNF-06 | Rastreabilidade: A aplicação não deve oferecer nenhum meio de alterar ou apagar mensagens, eventos, versões e ... |
| RNF-09 | Notificação: O sistema deve avisar o aluno por e-mail (SMTP, com fila e até 5 tentativas) e por Web Push (VAPI... |
| RNF-20 | Concorrência: Quando duas pessoas alterarem o mesmo chamado ao mesmo tempo, o sistema deve aceitar uma e recus... |
| RNF-21 | Isolamento: Todos os dados devem ficar isolados por instituição: toda consulta é filtrada pela instituição da ... |
| UC-102 | Criar ou refazer a senha por link |
| UC-103 | Ativar e desativar a verificação em duas etapas |
| UC-104 | Trocar a senha |
| UC-201 | Conversar com o assistente |
| UC-203 | Falar com atendente (estende o UC-201) |
| UC-207 | Responder ao setor |
| UC-208 | Confirmar ou rejeitar a resolução |
| UC-209 | Cancelar a solicitação |
| UC-302 | Assumir o chamado |
| UC-303 | Responder ou registrar nota |
| UC-304 | Aguardar o aluno (estende o UC-303) |
| UC-305 | Resolver o chamado |
| UC-306 | Encaminhar o chamado |
| UC-307 | Subir de etapa |
| UC-308 | Reclassificar o chamado |
| UC-309 | Marcar como duplicado |
| UC-401 | Cadastrar e editar artigo |
| UC-402 | Ativar e arquivar artigo |
| UC-403 | Renovar a validade |
| UC-404 | Cadastrar documento PDF |
| UC-501 | Cadastrar e editar usuário |
| UC-502 | Desativar usuário |
| UC-503 | Gerenciar tipos de usuário |
| UC-504 | Importar matrículas |
| UC-505 | Gerenciar cadastros |
| UC-506 | Editar o fluxo de atendimento |
| UC-508 | Publicar o fluxo |
| UC-601 | Abandonar conversa inativa |
| UC-602 | Lembrar o aluno que está sendo aguardado |
| UC-603 | Resolver chamado sem resposta do aluno |
| UC-604 | Fechar chamado resolvido sem confirmação |
| UC-605 | Subir chamado por prazo |
| UC-606 | Avisar atraso |

### Figura × regra do checklist (CL1 a CL6, GE1)

Regras do quadro "Padrão dos diagramas" de `docs/README.md` (linha "Classes"): CL1 tipos primitivos e tipos declarados; CL2 multiplicidade entre colchetes e nas pontas; CL3 o rótulo da ponta é o papel; CL4 associação com atributos é classe de associação; CL5 atributo que repete associação não se desenha; CL6 operação sem retorno não leva tipo. "n/a" é "não se aplica".

| Figura | Arquivo | CL1 | CL2 | CL3 | CL4 | CL5 | CL6 | GE1 |
|---|---|---|---|---|---|---|---|---|
| 5.8 | `classes-acesso-e-cadastros` | ok: só `String`, `Integer`, `Boolean`; `DateTime` e 4 enumerações declarados; o `grep` do D8 dá 0 | ok: `[0..1]`, `[0..*]` nos atributos e nas pontas | ok: papel na ponta (`tipo`, `matriculas`, `setores`, `tokens`...); a coordenação e a liderança de turma, as duas entre Setor e Curso, levam o nome da associação | n/a: nenhuma associação tem atributo (`atendente_setor` não tem) | ok: nenhum atributo `*Id` | ok: 0 operações com tipo de retorno | `title class Acesso e cadastros` |
| 5.9 | `classes-conversa-e-chamado` | ok: `DateTime` e 8 enumerações declarados | ok | **desvio**: o papel vai como nome da associação, no meio da linha (linha nova no quadro de desvios do README) | n/a | ok: nenhum `*Id`; `categoriaSugerida`, `categoriasAlternativas` e `trechosBuscados` guardam identificadores sem chave estrangeira, e a nota da figura o diz | ok | `title class Conversa, chamado e envio` |
| 5.10 | `classes-conhecimento-e-fluxos` | ok: `DateTime`, `Date` e `Vector` declarados (3 `<<dataType>>`) e 7 enumerações | ok | ok: papel na ponta (`versoes`, `caminhos`, `categoria`...) | n/a | ok: exceção `itemId` de AvisoValidade, que não é chave estrangeira (par `tipo` + `itemId`), dita na nota | ok | `title class Conhecimento e fluxos` |

CL3 na Figura 5.9, **desvio declarado**: onde a mesma classe aparece nas duas pontas de várias associações, o papel (`solicitante`, `responsável`, `categoria`, `categoria original`, `aluno`, `autor`, `ator`, `dono`) está no **nome da associação**, no meio da linha, e não no rótulo da ponta. Tentei o caminho conforme a tarefa 3.2 ("papéis separando as duas pontas"): movi os 8 papéis para a ponta (`"1 solicitante"`, `"0..1 responsavel"`, `"1 categoria"`, `"1 categoriaOriginal"`, `"1 aluno"`, `"0..1 autor"`, `"0..1 ator"`, `"1 dono"`) e abri o PNG: os rótulos de Usuario e de Categoria se sobrepõem no alto da figura e não se leem. Uma segunda tentativa, com `nodesep 90` e `ranksep 130`, ainda sobrepunha. Voltei ao desenho anterior (o `.puml` e o PNG não mudaram em relação ao do grupo 3), declarei o desvio com o motivo "o PlantUML sobrepõe os rótulos de ponta" numa linha nova do quadro de desvios do `docs/README.md` ("Onde se declara": o texto da Figura 5.9) e numa frase do parágrafo da Figura 5.9. As duas associações entre Setor e Curso da Figura 5.8 (`liderança de turma` e `coordena`) são nomes de associação de verdade, e a 5.8 fica "ok". O dono precisa saber que a 6.4 ("não acrescentar desvio novo") foi superada por esta linha.

Os dois modelos ER ficam fora do checklist de classes: o quadro de desvios do README já os declara ("Não são notações UML"). Os títulos são `Modelo lógico: <área>` nos três lógicos; os três conceituais em `@startchen` não têm título.

### Conferência do D8 (nomes e colunas do lógico), refeita no fim do apply

```
tabelas: 34, faltando: 0, sobrando: 0, repetidas: 0
colunas divergentes: 0
```

`grep -rn 'usuario_papel\|aluno_curso\|regra_roteamento\|triagem' src/diagramas/modelo-logico-*.puml` e `grep -rn 'REGRA_ROTEAMENTO\|USUARIO_PAPEL\|ALUNO_CURSO' src/diagramas` não acham nada.

### Divergências entre o código e o capítulo 02 (reportadas, não corrigidas)

1. `Fluxo.descartarRascunho` e `Usuario.reativar` existem no código e o capítulo 02 não tem caso de uso para eles (o UC-508, exceção E1, só cita que "outra pessoa o descartou", e o UC-502 só descreve desativar). Ficam fora do diagrama.
2. O RF-502 e o BR-E10 falam em "fluxo geral de Não classificado" sem dizer que o setor de partida se chama "Triagem" (nome que `Plataforma/Criacao.cs` dá ao setor criado com a instituição); as menções à triagem no capítulo 02 estão só no quadro de mudanças (linhas 138 e 163).
3. O RNF-06 diz que o banco recusa alteração e exclusão nas 7 tabelas de histórico: confere com os gatilhos `append_only`. Mas o banco também tem `protege_trecho_fonte` e `recusa_troca_de_slug`, que nenhum requisito do capítulo 02 descreve.

## 7.3 Check do repositório (09/12/2026)

`node .claude/scripts/check-docs.mjs`, com o PlantUML local em `http://localhost:8085`:

```
(a) diagramas alterados: 9
(b) nome antigo: 0 ocorrência(s) em 93 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 47 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 3 diagrama(s) de classes alterado(s)
CHECK OK
```

A etapa (c) não rodou o protótipo porque ele não mudou.
