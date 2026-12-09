# Registro do apply: docs-fechamento

Data: 09/12/2026. As tarefas 1 a 7 e 9 foram feitas antes de a `docs-interface-e-template` terminar; as 8.1 a 8.5, depois. As 24 tarefas estão marcadas.

## 1. Fonte, portão e ferramentas (tarefas 1.1 a 1.3)

**Commit fixado do código** (somente leitura; nenhum `add`, `commit` ou `checkout` foi rodado em `D:\Repos\esclari`):

```
$ git -C D:\Repos\esclari rev-parse --short HEAD
41ec0bc
$ git -C D:\Repos\esclari branch --show-current
main
$ git -C D:\Repos\esclari status --short
(vazio: o "antes" está limpo)
$ grep -c '^| AD-' D:\Repos\esclari\openspec\decisoes.md
101
$ ls D:\Repos\esclari\openspec\changes\archive | wc -l
94
$ git -C D:\Repos\esclari rev-list --count HEAD
935
```

Os 101 itens vão de AD-001 a AD-102: o número AD-051 não existe (conferido número a número). O repositório do código tem duas mudanças abertas (`fluxo-lider-coordenacao-ti` e `marca-univag-na-producao`).

**Portão (1.1):**

```
$ ls openspec/changes/archive | grep -c 'docs-\(requisitos-e-regras\|casos-de-uso\|diagramas-uml\|arquitetura-e-implantacao\|modelo-de-dados\|funcionalidades-e-testes\)'
6
$ ls openspec/changes
archive
docs-fechamento
docs-interface-e-template
```

As pendências repassadas pelas changes anteriores estão no `design.md`: remissões sem número (D6), linha 47 do capítulo 02 (D7), placeholders com dono (D10) e casos de uso e critérios além do MVP (D2).

**Afirmação x arquivo (1.3).** Cada fato do apêndice tem o arquivo de origem no commit `41ec0bc`. Os caminhos são relativos a `Esclari.Api/`, salvo quando indicado.

| Seção | Afirmação | Arquivo (linha) |
| --- | --- | --- |
| A.2 | 40 entidades implementam `IDaInstituicao`; o filtro global compara `InstituicaoId` com a instituição da sessão | `Dados/Entidades.cs:3`; `Dados/EsclariDb.cs:119` (contagem: `grep -rhoE 'class [A-Za-z]+[^{]*IDaInstituicao' Dados` dá 40) |
| A.2 | `operador_plataforma` e `auditoria_plataforma` não têm `instituicao_id` | `Dados/EsclariDb.cs:53-54`; `Dados/Operadores/AuditoriaPlataforma.cs:13-20` |
| A.2 | Cookie do operador `esclari_plataforma`, caminho `/api/plataforma`, `HttpOnly`, `SameSite=Strict`; 30 min sem uso e 8 h no máximo; etapa de 5 min | `Plataforma/SessaoDaPlataforma.cs:22-39`, `:26-28` |
| A.2 | Cookie da instituição `esclari.auth`, `Secure` sempre, `SameSite=Strict`, `SemUso` | `Acesso/AcessoExtensoes.cs:20-25` |
| A.2 | 5 por minuto por IP nas rotas de entrada; 60 por minuto por token no MCP | `Seguranca.cs:14-15`, `:18-19`; `Esclari.Api.Tests/Retratos/rotas.txt:103-105` |
| A.2 | TOTP obrigatório: cadastro no primeiro acesso e código em todo acesso | `Plataforma/EntrarNaPlataforma.cs:44-45`; `Plataforma/CodigoDaPlataforma.cs:31-40` |
| A.2 | Operador só nasce por comando de linha; link válido por 60 minutos | `Plataforma/PlataformaComando.cs:14-26`, `:54`; `Dados/Operadores/OperadorPlataforma.cs:8` |
| A.2 | 24 rotas em `/api/plataforma` | `Esclari.Api.Tests/Retratos/rotas.txt` (`grep -c '/api/plataforma'` dá 24) |
| A.3 | `slug` de 3 a 30 caracteres; `plataforma` é reservado; a criação grava em uma transação a instituição, a Triagem, a categoria padrão, o fluxo geral, os três tipos de sistema e o administrador | `Plataforma/Criacao.cs:14-23`, `:32-52` |
| A.3 | Modelo `padrao-esclari`: 3 setores, 6 categorias, uma regra por categoria; a carga cria e publica um fluxo por regra; não cria artigos | `Plataforma/ModelosDeCarga.cs:11-33`; `Instituicoes/Carga/CargaInicial.cs:23-28` |
| A.3 | Simulação devolve contagens sem gravar; a carga repetida ignora o que existe pelo nome | `Plataforma/CargaDoOperador.cs:52-58`; `Plataforma/ImportarCargaInstituicao.cs:14` |
| A.3 | Motivo da desativação de 3 a 200 caracteres | `Plataforma/DesativarInstituicao.cs:23-24` |
| A.3 | Quatro situações, calculadas na leitura, na ordem DESATIVADA, AGUARDANDO_PRIMEIRO_ACESSO, ATIVA, CONFIGURANDO | `Plataforma/ConsultaDasInstituicoes.cs:93-94` |
| A.3 | Prontidão de quatro itens | `Plataforma/ConsultaDasInstituicoes.cs:14-24` |
| A.3 | Marcas de atenção: 14 dias parada, 20 respostas e mais de um terço sem base, e-mails com falha, conteúdo vencido, fila antiga | `Plataforma/ConsultaDasInstituicoes.cs:52-53`, `:96-107` |
| A.3 | Sete parâmetros com faixa (1 a 8760 horas nos de horas) | `Plataforma/ParametrosDaPlataforma.cs:13-40`; `Prazos.cs:12`, `:32` |
| A.3 | Onze ações de auditoria; resumo até 200; 50 por página; só inclusão (teste) | `Dados/Operadores/AcoesDaPlataforma.cs:5-15`; `AuditoriaPlataforma.cs:5`, `:19`; `Plataforma/ListarAuditoria.cs:9`; `Esclari.Api.Tests/PlataformaAuditoriaTests.cs` |
| A.3 | `OPERADOR_ENTROU` é gravada ao validar o código | `Plataforma/CodigoDaPlataforma.cs:41` |
| A.3 | Mapa operação, rota e ação de auditoria (Quadro A.4) | `Esclari.Api.Tests/Retratos/rotas.txt:103-126`; arquivos `Plataforma/*.cs` citados no quadro (ação lida por `grep 'AcoesDaPlataforma\.'`) |
| A.4 | Limites de texto (12, 60, 160, 40, 300, 120, 30, 120), listas (3 e 4 itens), contraste 4,5:1, ícone quadrado de ao menos 512 px, rotas | `Instituicoes/Aparencia/AlterarAparencia.cs:20-65`; `Instituicoes/Aparencia/EnviarImagemInstituicao.cs:12`, `:22`; `rotas.txt:16-18`, `:53-56` |
| A.5.1 | Rotas do Moodle; `state` e `nonce` em `lti_lancamento` por 10 min; token RS256 validado (emissor, audiência, validade, `nonce`, `deployment_id`, tipo e versão 1.3.0) | `Acesso/IniciarLoginMoodle.cs:23-38`; `Dados/Moodle/LtiLancamento.cs:5`; `Acesso/ValidadorLti.cs:15-56`; `rotas.txt:12-14` |
| A.5.1 | Só tipo Aluno entra; motivos `sem-cadastro`, `inativo`, `use-senha`; sem cadastro o início do login responde 400 | `Acesso/LancamentoMoodle.cs:55-57`; `Acesso/IniciarLoginMoodle.cs:26-28` |
| A.5.2 | Quatro ferramentas somente leitura; limites 50, 500, 5 e 10; token de 30, 90 ou 365 dias, até 5 ativos; só o hash fica; 401 e 429 | `Mcp/FerramentasMcp.cs:20-27`; `Administracao/Integracoes/CriarTokenMcp.cs:10`, `:22`; `Dados/Mcp/TokenMcp.cs:16`, `:32`; `Seguranca.cs:18-19` |
| A.5.2 | Rotas de integração sob `integracoes.gerenciar` (Moodle, IA e MCP) | `Administracao/AdministracaoExtensoes.cs:50-57`; `Dados/Usuarios/Funcoes.cs:15` |
| A.5.3 | Google por instituição, chave cifrada, prova da chave por *embedding*, reindexação ao trocar de provedor; voltar ao padrão apaga a chave; tempo limite de 20 s | `Administracao/Integracoes/AlterarIa.cs:20-80`; `Dados/Ia/ConfiguracaoIa.cs:14-19`; `Assistente/Busca/Embeddings.cs:10` |
| A.7 | Contagem de testes por área | `Esclari.Api.Tests/*Tests.cs` (contagem de `[Fact]` e `[Theory]`), `web/src/plataforma/*.test.tsx`, `web/e2e/*.spec.ts` |
| Todas | AD-008, AD-009, AD-015, AD-032, AD-048, AD-049, AD-072 a AD-075, AD-081, AD-089 a AD-091, AD-093 | `openspec/decisoes.md` do código (conferidos um a um com `grep -n '^| AD-NNN '`) |

## 2. Apêndice A, Além do MVP (tarefas 2.1 a 2.4)

- Arquivo: `docs/apendice-a-alem-do-mvp.md`. Seções: A.1 quadro-resumo (Quadro A.1), A.2 plataforma multi-instituição (Figura A.1, Quadro A.2), A.3 console do operador (Quadros A.3 e A.4), A.4 aparência, A.5 integrações opcionais (A.5.1 Moodle, A.5.2 MCP, A.5.3 Google), A.6 cenários (Quadro A.5), A.7 testes (Quadro A.6).
- Diagrama: `src/diagramas/plataforma-multi-instituicao.puml` e `docs/diagramas/plataforma-multi-instituicao.png`, gerado com `curl` (HTTP 200) e aberto para conferir. O primeiro desenho saiu largo e foi refeito; a revisão independente ainda achou linhas de conexão atravessando três rótulos de interface, o que a seção 12 corrige.

```
$ grep -c '^Quadro A\.' docs/apendice-a-alem-do-mvp.md
6
$ grep -c 'actor\|node \|database\|cloud\|componentStyle' src/diagramas/plataforma-multi-instituicao.puml
0
$ grep -c 'opcional' docs/apendice-a-alem-do-mvp.md
5
$ grep -o 'UC-[0-9]*' docs/apendice-a-alem-do-mvp.md | sort -u
(vazio: nenhum UC citado, nenhum UC novo)
```

O único endereço no apêndice é o do repositório do código. Os termos `senha` e `CPF` aparecem só como nome de campo e de tela.

## 3. Capítulo 03, Metodologia (tarefas 3.1 a 3.3)

Reescrito por inteiro. Numeração final: 3.1 regras do Git, 3.2 papéis, 3.3 fases, 3.4 etapas do OpenSpec, 3.5 o processo em números, 3.6 ferramentas, 3.7 cronograma. Nenhum outro arquivo cita um Quadro 3.x (conferido com `grep -rn 'Quadro 3\.[0-9]'`).

```
$ grep -c 'nome-antigo' docs/03-metodologia.md
3
(as 3 linhas que ainda citam o nome antigo: itens do histórico, o parágrafo de 20/10 e a fonte do Quadro 3.6)
$ grep -n 'Kiro' docs/03-metodologia.md
(vazio)
$ grep -n 'AD-043\|AD-039\|AD-102' docs/03-metodologia.md | wc -l
6
```

Números do processo (Quadro 3.5), com o comando de cada um:

| Medida | Código | Esta documentação | Comando |
| --- | --- | --- | --- |
| Commits | 935 (`41ec0bc`) | 69 (`2ab2ed3`) | `git rev-list --count HEAD` |
| Mudanças arquivadas | 94 | 7 | `ls openspec/changes/archive \| wc -l` |
| Decisões | 101 (AD-001 a AD-102, sem AD-051) | | `grep -c '^\| AD-' openspec/decisoes.md` |

Os 69 commits desta documentação mudam a cada commit; o quadro leva o commit junto.

## 4. Capítulo 12, Apresentação (tarefa 4.1)

Mudanças: introdução; link do código na seção do título; nova seção "Apresentação do produto" (só o que o repositório do código registra: feira em 09/12/2026 e a mudança `marca-univag-na-producao`, ainda aberta lá; onde a aplicação roda e o endereço ficam "[a preencher — grupo]", sem afirmar produção); Quadro 12.1 ganha a linha do vídeo de demonstração do produto (o roteiro está em `web/apresentacao/`, o arquivo de vídeo não está versionado); Quadro 12.2 leva os slides de 14/10 em `presentation/` e o link do código. Todo link de vídeo, banner, slides finais e endereço da instalação ficou "[a preencher — grupo]". O "[a preencher pelo grupo]" do ODS (linha 43) já tinha dono e não foi tocado.

```
$ grep -n 'github.com/Bitforgee/Esclari' docs/12-apresentacao-do-projeto.md | wc -l
3
$ grep -c 'nome-antigo' docs/12-apresentacao-do-projeto.md
2
(as duas linhas que citam o nome antigo, linhas 11 e 17)
```

## 5. Capítulo 13, Referências (tarefas 5.1 e 5.2)

Acesso real em 09/12/2026, por `WebFetch` na fonte oficial. As cinco referências existentes ficaram sem alteração (`git diff -U0 docs/13-referencias.md | grep -c '^-[^-]'` dá 0).

| Referência | URL aberta | O que a fonte deu | Citada em |
| --- | --- | --- | --- |
| pgvector | github.com/pgvector/pgvector; `CHANGELOG.md` (raw) | "Open-source vector similarity search for Postgres"; organização `pgvector`; o `CHANGELOG.md` lista 1.0.0 (08/12/2026), 0.8.7 (01/10/2026) e 0.8.6; o compose do código usa a 0.8.7. O repositório foi criado em 20/04/2021 (`api.github.com/repos/pgvector/pgvector`, `created_at`), e esse é o ano da referência. A referência não cita versão | cap. 03, Quadro 3.6 |
| RAG | arxiv.org/abs/2005.11401 | Lewis et al., 12 autores (Patrick Lewis à frente), título exato, "Submitted on 22 May 2020", "Accepted at NeurIPS 2020" | cap. 03, Quadro 3.6 |
| LTI 1.3 | imsglobal.org/spec/lti/v1p3/ | "Learning Tools Interoperability Core Specification 1.3", IMS Global Learning Consortium, "IMS Final Release", 16 de abril de 2019; a página não lista autores nem editores no trecho lido | apêndice A.5.1 |
| MCP | modelcontextprotocol.io/specification/2026-07-28 | "Specification", revisão 2026-07-28, do Model Context Protocol; o texto diz que se baseia no `schema.ts` da revisão | apêndice A.5.2 |
| RFC 8030 | rfc-editor.org/info/rfc8030 | "Generic Event Delivery Using HTTP Push"; Martin Thomson, Elio Damaggio, Brian Raymor (editor); dezembro de 2016; Proposed Standard; sem DOI na página | cap. 03, Quadro 3.6 |
| RFC 8292 | rfc-editor.org/info/rfc8292 | "Voluntary Application Server Identification (VAPID) for Web Push"; Martin Thomson e Peter Beverloo; novembro de 2017; Proposed Standard; sem DOI na página | cap. 03, Quadro 3.6 |
| Push API | w3.org/TR/push-api/ | "Push API", W3C Working Draft, 21 de novembro de 2026; editores Marcos Caceres e Kagami Rosylight | cap. 03, Quadro 3.6 |
| LGPD, art. 33 | planalto.gov.br (Lei 13.709/2018) | Capítulo V, "Da transferência internacional de dados"; o art. 33 abre com "A transferência internacional de dados pessoais somente é permitida nos seguintes casos"; a entrada já existia | apêndice A.5.3 |
| OpenSpec | github.com/Fission-AI/OpenSpec; `api.github.com/repos/Fission-AI/OpenSpec/releases/latest` | "Spec-driven development (SDD) for AI coding assistants", organização Fission-AI, licença MIT; a última versão é a v2.3.0, "Lifecycle Actions", publicada em 02/12/2026; o repositório foi criado em 05/08/2025 (`api.github.com/repos/Fission-AI/OpenSpec`, `created_at`), e esse é o ano da referência (a revisão apontou que 2026 era o ano da versão consultada) | cap. 03, Quadro 3.4 e 3.6 |
| Conventional Commits | conventionalcommits.org/pt-br/v1.0.0/ | "Conventional Commits 1.0.0"; sem autor nem ano na página (referência com `[s. d.]` e `[s. n.]`) | cap. 03, Quadro 3.1 |

Ficam de fora, por não terem sido confirmados na fonte: a UML 2.5.1 da OMG (a página responde 403) e o DOI das duas RFC. Nenhuma referência foi escrita de memória.

```
$ grep -c '^[A-ZÀ-Ú]' docs/13-referencias.md
14
$ grep -c 'Acesso em: 9 dez. 2026' docs/13-referencias.md
9
```

14 = 5 existentes + 9 novas. Cada sobrenome de autor tem citação em `docs/03-metodologia.md` ou no apêndice (LEWIS, PGVECTOR, THOMSON, CACERES, FISSION-AI e CONVENTIONAL COMMITS no cap. 03; IMS GLOBAL, MODEL CONTEXT PROTOCOL e BRASIL, 2018 no apêndice).

## 6. Remissões e pendências repassadas (tarefas 6.1 a 6.3)

- 6.1: cap. 01 (linhas 144, 159, 160 a 164 e 189), cap. 05 (49, 230 e 346) e cap. 07 (45) agora têm o link `apendice-a-alem-do-mvp.md`. Duas correções de "toda tabela" que contradiziam o apêndice: Quadro 1.3 do cap. 01 ("`instituicao_id` nas tabelas da instituição") e a linha 204 do cap. 05 ("toda tabela das figuras"). Nos cinco itens "além do MVP" do Quadro 1.3, a coluna Observação cita a seção do apêndice. "Anexo" virou "Apêndice". `git diff --stat`: cap. 01, 16 linhas; cap. 05, 8 (corrigido na revisão; antes dizia 6); cap. 07, 2.
- 6.2: a linha 47 do cap. 02 foi reescrita (`git diff -U0 -- docs/02-especificacao-do-projeto.md | grep -c '^[-+][^-+]'` dá 2). Cita só o cap. 10 e mantém a regra de precedência. Será reconferida na 8.3 contra o cap. 04.
- 6.3:

```
$ grep -rnE '\[a (preencher|confirmar)[^]]*\]' docs README.md | grep -vE 'grupo|coordenação' | wc -l
0
$ grep -rn 'a preencher pelo grupo' docs/05-arquitetura-da-solucao.md | wc -l
1
```

Formas em uso: `[a preencher pelo grupo]` (73, as que já existiam), `[a preencher — grupo]` (17) e `[a confirmar — grupo]` (4); as duas últimas são as desta change.

## 7. README (tarefas 7.1 e 7.2)

- `README.md`: "Em 09/12/2026, o projeto está assim", linha do apêndice na Documentação, linha do produto com o que o repositório do código registra (a mudança `marca-univag-na-producao`, ainda aberta lá, prepara a identidade da UNIVAG para 09/12/2026; onde a aplicação roda: "[a preencher — grupo]"; sem afirmar produção), frase sobre o além do MVP e o item 15 da navegação. Não havia "como rodar" do backend para tirar (`grep -n 'dotnet run\|docker compose' README.md` dá vazio). A imagem de abertura e a frase do protótipo ficam para a 8.2.
- `docs/README.md`: índice com o item 15; instrução de geração dos diagramas pelo PlantUML local (Docker, `http://localhost:8085`, MCP `plantuml` ou `curl` com `charset=utf-8`) no lugar do `java -jar plantuml.jar`; "Anexo A da especificação da UML"; linha do apêndice na correspondência com o Apêndice D.5. A lista de figuras fica para a 8.1.

```
$ grep -n 'java -jar\|plantuml.jar\|servidor público' docs/README.md | wc -l
0
$ grep -n 'localhost:8085' docs/README.md | wc -l
2
$ grep -n 'apendice-a-alem-do-mvp' docs/README.md | wc -l
2
```

## 8. Ponto de espera (tarefas 8.1 a 8.5)

A `docs-interface-e-template` terminou (check OK); usei a seção 7 do registro dela e os nomes finais.

- **8.1.** `docs/README.md`: item 5 do índice passa a "fluxo principal e telas do produto"; a linha `figuras/` do quadro de pastas cita `figuras/sistema/` (capturas do produto, `demo`, 09/12/2026) e diz que `figuras/telas/` é histórico; nova seção "Lista de figuras" com 29 diagramas (fonte, PNG, capítulo e figura) e 42 capturas (arquivo, capítulo e figura), gerada por script a partir das legendas dos capítulos; a linha do desvio do evento de tempo cita os dois diagramas de atividades (`roteamento-por-fluxo` e `fluxo-principal`). `src/README.md`: "15 diagramas" virou "29 diagramas".
- **8.2.** `README.md:15`: a imagem do topo é `docs/figuras/sistema/assistente-resposta.png` (Figura 4.7), com texto alternativo e legenda do produto. `grep -rn 'figuras/telas' README.md docs/*.md` só acha a linha histórica do `docs/README.md`.
- **8.3.** A linha 47 do cap. 02 continua só com o cap. 10: o cap. 04 foi reescrito (nenhuma menção a "versão anterior" nele, nem a `figuras/telas`) e o cap. 10 segue com o texto dos cenários do protótipo. Nenhuma outra edição no cap. 02.
- **8.4.** Conferência final, com o laço em arquivo temporário (fora do repositório). O script está na seção 12 (item 8), com a saída de uma nova execução; a saída abaixo é a da primeira execução:

```
links relativos quebrados: 0
definidos: Figura A.1, Quadro A.1 a A.6; citados sem definicao: []
puml sem png: []  png sem puml: []  (29 e 29)
imagens citadas que faltam: 0
(nenhuma captura nem diagrama sem citação nos capítulos)
puml na lista: 29 de 29 ; capturas na lista: 42 de 42
$ grep -rnE '\[a (preencher|confirmar)[^]]*\]' docs README.md | grep -vE 'grupo|coordenação' | wc -l
0
$ grep -rnE '\b(RF|UC)-[0-9]{2}\b' docs README.md src --include=*.md --include=*.puml | grep -v requisitos-abnt-v1
(só as linhas da tabela de correspondência com a versão anterior, no Quadro 2.x do cap. 02, que existem de propósito)
$ git -C D:\Repos\esclari rev-parse --short HEAD
41ec0bc  (igual ao da 1.2; `git diff --stat 41ec0bc HEAD` nas fatias do apêndice: vazio)
```

`git status --short` lista só arquivos do escopo das duas changes; `docs/requisitos-abnt-v1/` não tem alteração. Os arquivos 04, 06 e `fluxo-principal.*` são da outra change e **não foram editados por esta**, segundo o escopo das tarefas; o que se confere aqui é o escopo, não o conteúdo do diff deles.
- **8.5.** Check final na seção 11.

### Achados para o dono (não editados, por serem do cap. 02 ou do produto)

1. **RF-805 e Quadro 2.9.** O RF-805 diz "para quem tem acesso a todos os chamados", e no Quadro 2.9 a função `chamados.ver_todos` (que inclui exportar a lista) é "não" para o Atendente, mas o UC-510 lista o Atendente como ator. No produto, o botão "Exportar CSV" aparece na fila do atendente (Figura 4.17) e `GET /api/chamados/exportar` devolve 200 para a sessão do atendente. Decidir se o cap. 02 passa a dizer que o atendente exporta ou se o produto deve recusar.
2. **Tutorial de primeiro acesso** não tem RF nem UC no cap. 02 (a especificação está só no repositório do produto, `tutorial-de-primeiro-acesso`); o Quadro 4.1 marca "—".
3. O último passo do tutorial diz "Conta › Tutorial", e no computador o item está no menu do usuário, no rodapé da barra lateral (pergunta 3 da outra change).

## 9. Divergências

1. **Apêndice, não anexo.** As changes anteriores diziam "anexo"; pela NBR 14724 o texto dos autores é apêndice. Os links trocaram a palavra.
2. **Estrutura do apêndice** difere do D2: os sete parâmetros remetem ao Quadro 2.11 em vez de um quadro próprio; o Quadro A.4 é o das operações do console; as integrações estão em A.5.1 a A.5.3; cenários em A.6 e testes em A.7. O `design.md` e o `tasks.md` foram atualizados.
3. **pgvector.** A página tinha a 1.0.0 (08/12/2026) na data do acesso, e o código usa a 0.8.7. A referência não cita versão, e o cap. 03 diz "na versão 0.8.7" como a do produto.
4. **Isolamento.** O `README.md` e o `AGENTS.md` do código dizem "toda tabela tem `instituicao_id`", mas `instituicao`, `operador_plataforma` e `auditoria_plataforma` não têm. O apêndice diz o que o código faz (AD-073 emenda o AD-008).
5. **Função `integracoes.gerenciar`.** A descrição que o código guarda (`Dados/Usuarios/DescricaoDaFuncao.cs:17`) cita só Moodle e MCP, mas as rotas de IA estão no mesmo grupo (`Administracao/AdministracaoExtensoes.cs:50-57`). O Quadro 2.9 do cap. 02 já diz "Moodle e a IA e ... MCP", e está certo.
6. **Cookie do operador.** `SecurePolicy` é `SameAsRequest`; o da instituição é `Always`. O apêndice (Quadro A.2) agora diz isso: `Secure` só quando a requisição chega por HTTPS. O RNF-15 pede cookie "seguro"; ver a pergunta 10.
7. **`web/src/plataforma/Instituicoes.tsx:35`** não traz `CONFIGURANDO` no mapa de rótulos (`Detalhe.tsx:15` traz); a lista mostra o código cru nessa situação. Achado para o dono, fora do escopo desta change.
8. **Produção.** O repositório do código fala de uma Univag "em produção" e de feira em 09/12/2026 (mudança `marca-univag-na-producao`, ainda aberta, com a tarefa 4.3 desmarcada), e o cap. 05 diz que a hospedagem "ainda não foi definida". Nenhum texto desta documentação afirma produção nem traz endereço: o README, o cap. 12 e o apêndice só citam a mudança e a feira, e deixam o resto "[a preencher — grupo]". Ver a pergunta 7.
9. **Quadros do cap. 03** renumerados (3.1 a 3.7). Nenhuma outra página os cita.
10. **`src/README.md`** diz "15 diagramas" na tabela, e já são 29 `.puml` (e 29 PNG). Fica para a 8.4 (arquivo fora da lista de edição desta change, salvo a coerência da conferência final).

## 10. Perguntas em aberto ao dono

1. Apêndice ou anexo? Mantive "Apêndice A" (NBR 14724).
2. A banca de 20/11 e a entrega de 27/11 aconteceram? O repositório do código não registra. Estão como "[a confirmar — grupo]" no Quadro 3.7, assim como a fase atual em 09/12/2026.
3. Quem é o gerente de projeto e qual é o papel de cada integrante (Quadro 3.2)? A fase atual?
4. Há vídeos, banner, slides finais e endereço da instalação para o cap. 12? Estão "[a preencher — grupo]".
5. Esta documentação trabalha na `main` direta, como o código? O texto diz que sim (os commits recentes vão na `main`) e cita a branch `docs/esclari-base`, que já está integrada à `main` (`git log main..docs/esclari-base` não lista nada; a `main` está 12 commits à frente).
6. Incluir a UML 2.5.1 da OMG nas referências? A página bloqueou o acesso (403); só a busca confirma "formal/17-12-05". Fica de fora até alguém abrir a fonte.
7. A hospedagem de produção pode ser citada no cap. 05 (hoje "ainda não foi definida")? Falta dizer o que pode aparecer, sem host.
8. Corrigir `Instituicoes.tsx` (item 7 das divergências) e o texto "toda tabela" do README do código (item 4)?
9. Sugestão fora do escopo: o `AGENTS.md` desta raiz diz "capítulos `docs/00-*.md` a `docs/13-*.md`" e deveria citar também `docs/apendice-a-alem-do-mvp.md`.
10. O RNF-15 pede cookie de sessão "seguro", e o cookie do operador (`esclari_plataforma`) usa `SecurePolicy.SameAsRequest`: só leva `Secure` quando a requisição chega por HTTPS (o da instituição, `esclari.auth`, usa `Always`). O RNF-15 vale também para o operador, que não é usuário de instituição? Se vale, o código deve passar a `Always`; se não, o cap. 02 deve dizer que o RNF-15 é só da sessão das instituições. O apêndice descreve o que o código faz e não resolve isso.

## 11. Check

Execução da tarefa 8.5, depois de todas as edições daquela etapa (a execução final, depois das correções da revisão, está na seção 12):

```
$ node .claude/scripts/check-docs.mjs
(a) diagramas alterados: 2
(b) nome antigo: 0 ocorrência(s) em 138 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 49 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 0 diagrama(s) de classes alterado(s)
CHECK OK
```

```
$ openspec list
Changes:
  docs-fechamento               ✓ Complete
  docs-interface-e-template     ✓ Complete
$ openspec validate docs-fechamento
Change 'docs-fechamento' is valid
```

## 12. Correções pós-revisão

A revisão independente da change (sem CRITICAL) apontou 4 WARNING e algumas sugestões. Tudo foi conferido de novo na fonte (código do produto em `41ec0bc`, somente leitura) antes de editar.

1. **W1, Quadro A.6 (testes de tela e e2e).** Os "—" de Moodle e MCP eram falsos. A coluna foi refeita e separada em "Testes de tela (Vitest)" e "Testes e2e (Playwright)", pela definição do A.7 (chamadas `it(` ou `test(` no início da linha; `it.each(` conta uma vez), e ganhou a linha "Tela Integrações" para os arquivos que Moodle, MCP e Google dividem. Conferência por comando, em `web/`:

```
$ for g in "src/plataforma/*.test.tsx" "src/administracao/aparencia/*.test.tsx" \
    "src/acesso/moodle.test.tsx src/administracao/integracoes/guidelinesMoodle.test.tsx" \
    "src/administracao/integracoes/mcp.test.tsx" "src/administracao/integracoes/ia.test.tsx" \
    "src/administracao/integracoes/integracoes.test.tsx src/administracao/integracoes/guidelinesCopiar.test.tsx" \
    "e2e/plataforma.spec.ts" "e2e/aparencia.spec.ts" "e2e/aparencia-real.spec.ts" "e2e/ia.spec.ts" "e2e/integracoes.spec.ts"; do
    printf '%4s  %s\n' "$(cat $g | grep -cE '^\s*(it|test)\(')" "$g"; done
  49  src/plataforma/*.test.tsx
  47  src/administracao/aparencia/*.test.tsx
   7  src/acesso/moodle.test.tsx src/administracao/integracoes/guidelinesMoodle.test.tsx   (2 + 5)
  16  src/administracao/integracoes/mcp.test.tsx
  10  src/administracao/integracoes/ia.test.tsx
  21  src/administracao/integracoes/integracoes.test.tsx src/administracao/integracoes/guidelinesCopiar.test.tsx   (20 + 1)
   2  e2e/plataforma.spec.ts
   9  e2e/aparencia.spec.ts
   1  e2e/aparencia-real.spec.ts
   3  e2e/ia.spec.ts
  13  e2e/integracoes.spec.ts
```

   Aparência passou a citar os seis arquivos da pasta (`aparencia`, `aparenciaAbas`, `guidelinesCores`, `guidelinesPrevia`, `identidade`, `mascaras`: 9 + 21 + 4 + 7 + 5 + 1 = 47) e `aparencia-real.spec.ts` (1). Os números da API (97, 20, 31, 41, 49) foram contados de novo e não mudaram. Os testes não foram executados.
2. **W2, parágrafo "Isolamento" (A.2).** A frase "só `Acesso/`, `Mcp/` e `Plataforma/` definem a instituição de outra fonte" era falsa. `grep -rn 'InstituicaoAtual =' Esclari.Api --include=*.cs` dá 20 atribuições, em `Acesso/` (7), `Mcp/` (2), `Plataforma/` (4), `Instituicoes/` (3: `Aparencia/BaixarImagemInstituicao.cs`, `Carga/ManifestoInstituicao.cs`, `Carga/ComandoCarga.cs`), `Assistente/Busca/ComandoAvaliarBusca.cs`, `Chamados/TempoReal/TempoRealHub.cs` e `Agendador.cs`. O texto agora diz que a sessão (`Acesso/CookieDeSessao.cs`) é a fonte nas requisições autenticadas e lista os outros pontos, cada um com a sua fonte (endereço, token, instituição do arquivo de comando).
3. **W3, `usuario_papel` e `token_mcp`.** No cap. 05 (linha 230), a frase passou a "Todas, menos a legada `usuario_papel`, estão fora do recorte do MVP, e o Apêndice A as descreve"; o A.5.2 agora nomeia a tabela `token_mcp` ("só o hash fica guardado, na tabela `token_mcp`"). `usuario_papel` segue só no cap. 05, como tabela legada.
4. **W4, PNG do diagrama.** As linhas de conexão cruzavam três rótulos. Mudanças no `.puml`: rótulos curtos nas interfaces ("API da plataforma", "API da instituição", "SQL" como rótulo do vínculo), ligações horizontais das interfaces (`-` em vez de `--`), `nodesep 70`, e os nomes dos cookies (`esclari_plataforma`, `esclari.auth`) passaram para as notas do Console e da Aplicação; o componente da tabela `instituicao` diz "fora do filtro". PNG regerado com o `curl` do AGENTS.md (HTTP 200) e aberto: nenhuma linha atravessa texto. A tarefa 2.4 foi ajustada.
5. **Sugestão (a), Quadro A.3.** A ordem do código é desativada, aguardando primeiro acesso, ativa e, por exclusão, configurando (`Plataforma/ConsultaDasInstituicoes.cs:93-94`). O texto e as linhas do quadro seguem essa ordem.
6. **Sugestão (b), `proposal.md`.** Os "n/a." de Falha parcial, Concorrência e Observabilidade ganharam o motivo.
7. **Sugestão (c), `design.md`.** D8: a nota do pgvector diz que a entrada do cap. 13 **não traz número de versão** (o 0.8.7 está no cap. 05, linha 255); D3: o isolamento fala das três tabelas fora do filtro (`instituicao`, `operador_plataforma`, `auditoria_plataforma`), com a nota de baixo citando as duas da plataforma e o componente da `instituicao` dizendo que também fica de fora.
8. **Sugestão (d) e (e), registro.** "cap. 05, 6 linhas" virou 8 (`git diff --stat`); a frase da 8.4 sobre 04, 06 e `fluxo-principal.*` agora diz "não foram editados por esta, segundo o escopo", sem afirmar o conteúdo do diff. O laço da conferência final, guardado fora do repositório, e uma nova execução:

```python
# Conferência final da docs-fechamento: roda a partir da raiz de esclari-docs.
import re, pathlib, sys
raiz = pathlib.Path('.')
mds = [p for p in list(raiz.glob('docs/*.md')) + [raiz/'README.md', raiz/'src/README.md']]
ler = lambda p: p.read_text(encoding='utf-8')
# 1. links relativos quebrados (markdown e imagens), ignorando http e âncoras puras
quebrados = []
for p in mds:
    for m in re.finditer(r'!?\[[^\]]*\]\(([^)\s]+)\)', ler(p)):
        alvo = m.group(1)
        if re.match(r'^(https?:|mailto:|#)', alvo): continue
        arq = alvo.split('#')[0]
        if arq and not (p.parent / arq).exists(): quebrados.append((str(p), alvo))
print('links relativos quebrados:', len(quebrados), quebrados[:5])
# 2. figuras e quadros do apêndice: definidos e citados
ap = ler(raiz/'docs/apendice-a-alem-do-mvp.md')
defs = set(re.findall(r'^(?:Quadro|Figura) A\.\d+', ap, re.M))
cits = set(re.findall(r'(?:Quadro|Figura) A\.\d+', ap))
print('definidos:', sorted(defs), '; citados sem definição:', sorted(cits - defs))
# 3. pares .puml / .png
puml = {p.stem for p in (raiz/'src/diagramas').glob('*.puml')}
png = {p.stem for p in (raiz/'docs/diagramas').glob('*.png')}
print('puml sem png:', sorted(puml - png), ' png sem puml:', sorted(png - puml), f' ({len(puml)} e {len(png)})')
# 4. imagens citadas que faltam
faltam = 0
for p in mds:
    for m in re.finditer(r'!\[[^\]]*\]\(([^)\s]+)\)', ler(p)):
        if not re.match(r'^https?:', m.group(1)) and not (p.parent / m.group(1).split('#')[0]).exists(): faltam += 1
print('imagens citadas que faltam:', faltam)
# 5. lista de figuras do docs/README.md cobre tudo
lista = ler(raiz/'docs/README.md')
sem_puml = [n for n in puml if f'{n}.puml' not in lista]
caps = [n.name for n in (raiz/'docs/figuras/sistema').glob('*.png')]
sem_cap = [n for n in caps if n not in lista]
print('puml na lista:', len(puml) - len(sem_puml), 'de', len(puml), '; capturas na lista:', len(caps) - len(sem_cap), 'de', len(caps), '; faltam:', sem_puml + sem_cap)
```

```
$ python -I conferencia.py     # da raiz do repositório
links relativos quebrados: 0 []
definidos: ['Figura A.1', 'Quadro A.1', 'Quadro A.2', 'Quadro A.3', 'Quadro A.4', 'Quadro A.5', 'Quadro A.6'] ; citados sem definição: []
puml sem png: []  png sem puml: []  (29 e 29)
imagens citadas que faltam: 0
puml na lista: 29 de 29 ; capturas na lista: 42 de 42 ; faltam: []
```

9. **Sugestão (f), cookie do operador.** O Quadro A.2 agora diz que `esclari_plataforma` leva `Secure` só quando a requisição chega por HTTPS (`SecurePolicy.SameAsRequest`), e que `esclari.auth` leva `Secure` sempre (RNF-15). A divergência 6 foi atualizada e a pergunta 10 foi acrescentada na seção 10.
10. **Sugestão (g), ano das referências do GitHub.** O "2026" de pgvector e OpenSpec era o ano da versão consultada. O ano do repositório foi lido na fonte (`api.github.com/repos/...`, campo `created_at`): pgvector, 2021 (criado em 20/04/2021); OpenSpec, 2025 (criado em 05/08/2025). O cap. 13 (entradas novas) e as três citações no cap. 03 (`FISSION-AI, 2025` duas vezes e `PGVECTOR, 2021`) foram acertados. As cinco referências antigas do cap. 13 ficaram sem alteração.

Limites mantidos: sem commit nem push, change não arquivada, cap. 02 só com a linha 47 (`git diff --stat`: 1 inserção e 1 remoção), `docs/04`, `docs/06`, `fluxo-principal.*` e as capturas não editados por esta change, `docs/requisitos-abnt-v1/` sem alteração (`git status --short docs/requisitos-abnt-v1 | wc -l` dá 0), código do produto só lido.

Check final, depois das correções:

```
$ node .claude/scripts/check-docs.mjs
(a) diagramas alterados: 2
(b) nome antigo: 0 ocorrência(s) em 138 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 49 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 0 diagrama(s) de classes alterado(s)
CHECK OK
$ openspec list
  docs-fechamento               ✓ Complete
  docs-interface-e-template     ✓ Complete
$ openspec validate docs-fechamento
Change 'docs-fechamento' is valid
```
