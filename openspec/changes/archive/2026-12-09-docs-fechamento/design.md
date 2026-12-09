# Design

## Context

Motivação e recorte: ver `proposal.md`. Este design fixa a fonte, o nome e a estrutura do apêndice "Além do MVP", a estrutura dos capítulos 03, 12 e 13, a conferência final, as pendências que as changes anteriores repassaram e as correções à proposta que a leitura do código mostrou. Conferido em 09/12/2026.

**Fonte.** Repositório do produto `Bitforgee/Esclari`, clonado em `D:\Repos\esclari`, branch `main`, `HEAD` = `41ec0bc` (09/12/2026), com `git status --short` vazio. A tarefa 1.2 fixa o commit de novo na hora do apply, e a 8.4 confere se ele andou. Só leitura: nada é gravado lá, e nenhum `.env`, chave, certificado ou arquivo de segredo é aberto.

**O que já existe e este design reaproveita.**

- O Quadro 1.3 do capítulo 01 já classifica os cinco grupos "Além do MVP" (console do operador, aparência, Moodle, MCP, Google Gemini) e remete a um anexo "sem número".
- O Quadro 2.9 do capítulo 02 já marca `aparencia.gerenciar`, `integracoes.gerenciar` e `mcp.usar` como "Além do MVP"; o RNF-08 diz que o Moodle está fora do recorte; a BR-J8 e o Quadro 2.11 já dizem que o operador da plataforma muda os sete prazos por instituição.
- Os capítulos 05 e 07 já listam o que o código traz fora do MVP e dizem que um anexo vai descrever.
- `diagramas/arquitetura.puml` e `implantacao.puml` já seguem o checklist D2 de `docs-diagramas-uml` (componentes e implantação), e são o modelo de notação do diagrama novo.

**Estado atual dos três capítulos.** O 03 descreve o início do projeto (Quadros 3.1 a 3.5): fluxo de branches com pull request, ferramentas do protótipo (Kiro IDE, workflow do `prototipo-v1-one`), papéis e GP "[a preencher pelo grupo]" e cronograma só até 20/11 e 27/11 sem situação. O 12 tem título, pitch e retorno do professor, mas vídeos e materiais da feira estão em branco. O 13 tem cinco referências.

## Correções à proposta

| A proposta dizia | O que o repositório mostra | Evidência |
| --- | --- | --- |
| "registro de decisões AD-001 a AD-099" | AD-001 a AD-102, com 101 registros (o AD-051 não existe) | `openspec/decisoes.md` do código |
| "convite da equipe com 2FA obrigatório" | O 2FA (TOTP) obrigatório é do **operador da plataforma**: sem segredo cadastrado, `EntrarNaPlataforma` devolve a etapa `CADASTRAR`. A equipe que o operador convida é usuário da instituição (tipo Gestor ou Atendente), nasce sem senha, entra por link de uso único de 60 minutos e tem 2FA **opcional** (AD-081) | `Plataforma/EntrarNaPlataforma.cs`; `Plataforma/EquipeDaInstituicao.cs` (`TiposConvidaveis`); `Dados/Usuarios/TokenAcesso.cs` (`Validade` de 60 min); `Acesso/AtivarDoisFatores.cs` |
| Isolamento "por `instituicao_id`" como regra de toda tabela | Vale para as 40 entidades que implementam `IDaInstituicao`, por filtro global do EF Core e carimbo no `SaveChanges`. Ficam fora `instituicao`, `operador_plataforma` e `auditoria_plataforma` (AD-073 emenda o AD-008). Não há RLS no banco. O README do código ainda diz "toda tabela" | `Dados/EsclariDb.cs` (`DaInstituicao<T>` e `CarimbarInstituicao`); AD-073 |
| Auditoria "imutável" | `auditoria_plataforma` só aceita inclusão **por desenho do tipo** (nenhum método altera a linha; o teste `Auditoria_so_inclusao` usa reflexão); não há gatilho no banco, como há no histórico do chamado (RNF-06). Onze ações fechadas, resumo de até 200 caracteres sem dado pessoal. O AD-074 fala em 10 ações e o AD-075 em 11; vale o código | `Dados/Operadores/AcoesDaPlataforma.cs`; `PlataformaAuditoriaTests` |
| "Situação da instituição: desativada, aguardando primeiro acesso, configurando, ativa" como estados | São **calculadas na leitura**, não gravadas: `DESATIVADA` se `ativa = false`; `AGUARDANDO_PRIMEIRO_ACESSO` se há administrador ativo e nenhum com senha; `ATIVA` se a prontidão (4 itens) está completa; senão `CONFIGURANDO`. A única coluna é `ativa`; as transições gravadas são "desativar" e "reativar" | `Plataforma/ConsultaDasInstituicoes.cs` (`Situacao`, `Prontidao`) |
| Modelo de carga "com uma regra de roteamento por categoria" | O modelo `padrao-esclari` cria 3 setores, 6 categorias e, para cada categoria, um **fluxo publicado** de um caminho e uma etapa no setor indicado (o AD-097 trocou a regra por fluxo); não cria artigos. A criação da instituição, à parte, cria o setor "Triagem", a categoria e o fluxo gerais, os 3 tipos de sistema e o primeiro administrador | `Plataforma/ModelosDeCarga.cs`; `Instituicoes/Carga/CargaInicial.cs`; `Plataforma/Criacao.cs` |
| Moodle: "só alunos" | Só quem tem o tipo de sistema Aluno entra; os demais voltam para o login com `?moodle=use-senha`. O primeiro clique vincula o `sub` do Moodle ao usuário pelo nome de usuário do Moodle, que na instituição piloto é o CPF (AD-048) | `Acesso/LancamentoMoodle.cs` |
| README raiz com "como rodar" do backend apagado | O `README.md` desta raiz já não traz o "como rodar" do backend; só o do protótipo (`node src/prototipo/tests/static-server.mjs 4178`). O trabalho é a situação na data e a navegação | `README.md` desta raiz; `grep -n 'dotnet\|backend' src/README.md` só acha a linha histórica 59 |
| Cap. 13 com "LGPD art. 33" como referência nova | A LGPD já está no capítulo 13. O art. 33 é **localização** na citação, "(BRASIL, 2018, art. 33)", e não entrada nova. Conferido em `planalto.gov.br` em 09/12/2026 ("Capítulo V, Da transferência internacional de dados") | página oficial |
| Cap. 13 com pgvector em "versão atual" | O projeto roda a imagem `pgvector/pgvector:0.8.7-pg18-trixie` (changelog: 01/10/2026), e não a 1.0.0 de 08/12/2026. A entrada do cap. 13 cita o repositório e **não traz número de versão**, e a versão do projeto fica no cap. 05, onde o texto já diz o que o compose usa | `docker-compose.yml` do código; `CHANGELOG.md` do pgvector |
| Cap. 03 com o processo do grupo | O repositório do código registra processo diferente do que o capítulo diz: commits direto na `main`, sem branch e sem pull request (AD-043, 08/11/2026); o Verify independente é a única revisão; duas pessoas, cada uma com o seu agente de IA (AD-039). O Quadro 3.1 (PR com revisão de um colega) deixa de valer para o código | `openspec/decisoes.md`, AD-039, AD-043; `AGENTS.md` do código |

## Goals / Non-Goals

**Goals:**

- O apêndice "Além do MVP" existe, tem nome e número, e todo capítulo que o citava "sem número" aponta para ele por link.
- Cada afirmação do apêndice sobre rota, tela, tabela, cookie, prazo ou AD foi conferida no código no commit fixado.
- Os capítulos 03, 12 e 13 descrevem o processo, a apresentação e as fontes reais; o que não se sabe fica marcado com dono.
- Os dois README (raiz e `docs/`) navegam a documentação atual e dizem como gerar os diagramas com o PlantUML local.
- As pendências repassadas por changes anteriores estão fechadas ou reportadas.

**Non-Goals:**

- Mudar o código, o banco ou os requisitos do capítulo 02, salvo o parágrafo da linha 47 (D7).
- Criar RF, RNF, BR ou casos de uso novos. O apêndice só remete aos que o capítulo 02 já define.
- Reescrever os capítulos 04 e 06, o `fluxo-principal` e as capturas de tela (são da `docs-interface-e-template`), nem alterar `docs/requisitos-abnt-v1/`.
- Inventar o que o repositório do código não registra: a banca de 20/11, a entrega de 27/11, a Feira de Projetos, os papéis, os vídeos, o ODS.
- Publicar a hospedagem de produção: o endereço e os dados de acesso ficam fora dos textos.

## Decisions

### D1. Nome e arquivo do apêndice

**Decisão.** "Apêndice A — Além do MVP", em `docs/apendice-a-alem-do-mvp.md`. Os quadros e figuras levam a letra: Quadro A.1, Figura A.1. O arquivo se ordena depois do `13-referencias.md` e não toma um número de capítulo.

**Motivo.** As changes anteriores o chamam de "anexo". Pela NBR 14724, texto elaborado pelos próprios autores é **apêndice**, e anexo é material de terceiros. O texto é dos autores, então o nome certo é "Apêndice". As remissões trocam "anexo" por "apêndice" ao ganharem o link (D6). A tabela do Apêndice D.5 do manual agrupa "Apêndices e anexos", o que não conflita. Pergunta ao dono na seção "Perguntas em aberto".

### D2. Estrutura do apêndice

1. Abertura: o que o apêndice é, o critério (Quadro 1.3), a fonte (commit do código) e o que ele não faz (não define requisito novo).
2. Quadro A.1, o quadro-resumo pedido pela proposta: recurso, motivo de estar fora do MVP, situação, requisito do capítulo 02 a que remete, decisão (AD). Dez linhas: multi-instituição com isolamento; console do operador; implantação e modelos de carga; equipe inicial por convite; parâmetros por instituição; auditoria da plataforma; aparência por instituição; Moodle (LTI 1.3); servidor MCP somente leitura; Google Gemini por instituição. "Situação" diz "construído e testado no commit X, sem uso no piloto" com a lista de classes de teste, sem inventar medida de uso.
3. A.2 Plataforma multi-instituição: a Figura A.1 (`plataforma-multi-instituicao`), o Quadro A.2 (operador × usuário da instituição: tabela, entrada, segundo fator, cookie, duração da sessão, rotas, o que enxerga), o isolamento por `instituicao_id` e o que fica de fora dele.
4. A.3 Console do operador: telas (`/plataforma`, `/plataforma/instituicoes`, `/plataforma/instituicoes/:slug`, `/plataforma/auditoria`), implantação (criar instituição, carga e simulação, equipe inicial, prontidão), Quadro A.3 de situações da instituição, parâmetros (Quadro A.4: sete valores, faixa) e auditoria (11 ações).
5. A.4 Aparência por instituição; A.5 Moodle (LTI 1.3); A.6 Servidor MCP; A.7 Google Gemini por instituição. Cada uma diz como a integração é **opcional** (o MVP não depende dela, RNF-08), quem configura, o limite de segurança e o que o código faz quando ela falha.
6. A.8 Cenários de uso (Quadro A.5): operador implanta uma instituição; operador desativa uma instituição; gestor ativa o Google; gestor emite um token MCP; aluno entra pelo Moodle; gestor muda a aparência. Cada cenário tem ator, objetivo, resumo do fluxo e os requisitos e funções do capítulo 02 a que remete. **Sem identificador `UC-NNN` novo**: o check (d) exige que todo UC citado esteja definido no capítulo 02, e o apêndice não os cria.
7. Fonte de cada quadro: "elaborado pelos autores (2026), com base no código do produto no commit `41ec0bc`".

**Ajuste feito no apply.** A estrutura final difere da lista acima nestes pontos, todos registrados em `registro-do-apply.md`: (a) os sete prazos não ganharam quadro próprio no apêndice: o texto remete ao Quadro 2.11 e à BR-J8 do capítulo 02, para não duplicar faixa; o Quadro A.4 passou a ser o das operações do console, com a rota e a ação de auditoria de cada uma; (b) as integrações ficaram juntas na seção A.5 (A.5.1 Moodle, A.5.2 MCP, A.5.3 Google), e o A.4 é só a aparência; (c) os cenários (Quadro A.5) são a seção A.6, e a seção A.7 traz o Quadro A.6, com a contagem de testes de cada área; (d) cada integração tem um item "Como é opcional".

### D3. Diagrama `plataforma-multi-instituicao`

**Tipo.** Componentes (`cmp`), com a mesma notação do `arquitetura.puml`: «component» visível, interfaces em soquete (requerida) e pirulito (fornecida), dependências tracejadas, título `cmp Plataforma multi-instituição`.

**Conteúdo.** Sem ator, porque o D7 de `docs-diagramas-uml` aponta "ator no diagrama de componentes" como desvio: o operador aparece como o componente "Console da plataforma", com a interface de cookie próprio e a nota do código TOTP. A "Aplicação da instituição" é um componente só, e o endereço `/{slug}` escolhe a instituição; as instituições são **dados** (uma linha de `instituicao`), e por isso aparecem no PostgreSQL, e não como componentes. O isolamento por `instituicao_id` está em duas notas: o filtro global em `Dados`, e as tabelas que ficam fora dele (`instituicao`, `operador_plataforma` e `auditoria_plataforma`; a nota de baixo cita as duas da plataforma, e o componente da tabela `instituicao` diz que ela também fica fora do filtro). Sem `database` nem `cloud` (DP2).

**Desvios do checklist.** Nenhum novo: a moldura com cabeçalho já é exceção declarada, e o diagrama não usa ator, `node` nem tipos de dado. Os desvios do D7 aplicáveis são "ator no diagrama de componentes" e "`componentStyle rectangle` esconde «component»", e nenhum ocorre.

**Alternativas rejeitadas.** Casos de uso (não mostra o isolamento); implantação (repete `implantacao.puml`); classes com `IDaInstituicao` (é modelo de dados, e o capítulo 05 já o tem).

### D4. Capítulo 03, Metodologia

Reescrita por seções, conservando o que continua verdadeiro. **Numeração final dos quadros no apply:** 3.1 regras do Git, 3.2 papéis, 3.3 fases, 3.4 etapas do OpenSpec, 3.5 o processo em números, 3.6 ferramentas e 3.7 cronograma (o texto abaixo, escrito antes, os chama de 3.3 a 3.5).


- **Controle de versão**: a história dos repositórios (as linhas com o nome antigo levam `<!-- nome-antigo: histórico -->`); o **código** vive em `Bitforgee/Esclari` e segue a `main` direta, sem branch por funcionalidade e sem pull request (AD-043); o Quadro 3.1 passa a descrever o fluxo real: `main` com commits de Conventional Commits em inglês, `push` só com o "ok" do dono, e o fluxo de branches e PR do quadro antigo fica registrado como o do início do projeto. Este repositório de documentação tem a `main` e uma branch `docs/esclari-base`, com um só commit de merge, e os commits recentes vão direto na `main`: o texto diz isso e remete à pergunta 5.
- **Gerenciamento**: papéis e GP em "[a preencher — grupo]", com a frase que o repositório permite (duas pessoas constroem o código, cada uma com o seu agente de IA, AD-039); o Quadro 3.3 (fases do roadmap) é mantido, com a "fase atual" atualizada a partir do `ROADMAP.md` do código (18/11/2026) e dita como tal.
- **Processo**: novo Quadro com as etapas reais do OpenSpec: proposta aprovada por um humano, aplicação, verificação por quem não escreveu o código (subagente `spec-reviewer`), arquivamento; o registro de decisões `AD-NNN` (AD-001 a AD-102); o trabalho na `main` (AD-043); o check automático (no código, build .NET e `tsc`; nesta documentação, `check-docs.mjs` com cinco etapas); as 94 mudanças arquivadas no código e as mudanças `docs-*` desta documentação como prova. Os números saem de comandos (tarefa 3.2) e levam o commit.
- **Ferramentas**: Quadro 3.4 refeito com as ferramentas reais, lidas dos dois `AGENTS.md`: Git e GitHub, OpenSpec, Claude Code e outros agentes (`AGENTS.md` compartilhado), .NET 10, PostgreSQL com pgvector, React e Vite, Docker, Playwright, PlantUML local em Docker, Node.js. O Kiro IDE sai: nenhum dos dois repositórios o usa hoje (a menção sobrevive só no capítulo 05, como ferramenta do protótipo, e não é deste capítulo). O que o grupo não informou (editor, comunicação) fica "[a preencher — grupo]".
- **Cronograma**: o Quadro 3.5 ganha a coluna "Situação". A linha de 20/11 e a de 27/11 dizem "[a confirmar — grupo]": o repositório do código registra o congelamento de 17 a 20/11 e o levantamento dele para quatro funcionalidades antes da banca (AD-072), mas não registra que a banca ou a entrega aconteceram. A Feira de Projetos (09 a 11/12) aparece com o que o repositório registra (a mudança `marca-univag-na-producao` fala em apresentação em 09/12/2026) e o resto em "[a confirmar — grupo]". As entregas de outubro e de início de novembro ficam sem situação, porque o repositório também não as registra.

### D5. Capítulo 12, Apresentação

O título, o pitch e o retorno do professor ficam. Mudam: o título (Esclari; a frase sobre o nome antigo continua, com a marca de histórico); a seção "Apresentação do protótipo inicial" ganha o link do código do produto (`https://github.com/Bitforgee/Esclari`) e o que o repositório permite dizer do produto na feira (só o registrado: a mudança `marca-univag-na-producao` diz que a feira é em 09/12/2026); os Quadros 12.1 (vídeos) e 12.2 (materiais) mantêm "[a preencher pelo grupo]" onde o grupo não informou e ganham o que existe nos arquivos (o PDF e o HTML dos slides de 14/10 em `presentation/`; o link do protótipo; o repositório do código). Nada de link de vídeo nem de banner inventado.

### D6. Remissões ao apêndice e edições em outros capítulos

Edições mínimas, só na frase que remete ao apêndice, com link relativo: capítulo 01 (linhas 144, 159 a 164 por referência da coluna Fonte, e 189), capítulo 05 (linhas 49, 230 e 346; as frases que diziam "esta documentação não descreve" passam a dizer que o apêndice descreve) e capítulo 07 (linha 45). Cada capítulo ganha só o que a frase muda; os quadros e os requisitos não mudam.

### D7. Linha 47 do capítulo 02

O parágrafo "Até que os capítulos ... sejam reescritos" é a única edição permitida no capítulo 02. Os capítulos 05, 07 e 08 foram reescritos, e o 04 está em reescrita na `docs-interface-e-template`. O capítulo 10 teve só troca de ID (`f9a6588`): continua com o texto dos cenários do protótipo (por exemplo, o formato do protocolo). O parágrafo é **reescrito**, e não apagado: passa a falar só do capítulo 10 e mantém a regra de precedência ("quando houver divergência, valem as seções deste capítulo"). Disparam o check (d) e a regra de referências cruzadas do `AGENTS.md`; a tarefa confere as duas.

### D8. Capítulo 13, Referências

Cada referência nova foi buscada na fonte oficial em 09/12/2026, e só entra o que a fonte confirmou:

| Referência | Fonte conferida | O que a fonte deu |
| --- | --- | --- |
| pgvector | `github.com/pgvector/pgvector`; `CHANGELOG.md`; `api.github.com/repos/pgvector/pgvector` | "Open-source vector similarity search for Postgres"; repositório criado em 20/04/2021 (é o ano da referência, 2021); o código usa a 0.8.7 (01/10/2026) e o `CHANGELOG.md` lista a 1.0.0, de 08/12/2026, mais nova; a entrada não cita versão; o autor é a organização `pgvector` (não há nome de pessoa na página) |
| RAG | `arxiv.org/abs/2005.11401` | Lewis et al., 12 autores, "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", enviado em 22/05/2020, "Accepted at NeurIPS 2020" |
| LTI 1.3 | `imsglobal.org/spec/lti/v1p3/` | "Learning Tools Interoperability Core Specification 1.3", IMS Global Learning Consortium, "IMS Final Release", emitida em 16/04/2019 (o © 2023 da página é do sítio) |
| MCP | `modelcontextprotocol.io/specification/latest` e `2026-07-28` | "Model Context Protocol", revisão 2026-07-28 (a vigente em 09/12/2026); repositório `modelcontextprotocol/modelcontextprotocol`, licença MIT |
| Web Push | `rfc-editor.org/info/rfc8030` e `rfc8292` | RFC 8030, Thomson, Damaggio e Raymor (ed.), dezembro de 2016; RFC 8292, Thomson e Beverloo, novembro de 2017; o DOI não foi confirmado e fica de fora |
| Push API (W3C) | `w3.org/TR/push-api/` | Working Draft de 21/11/2026, editores Marcos Caceres e Kagami Rosylight; citado como rascunho |
| LGPD, art. 33 | `planalto.gov.br` (Lei 13.709/2018) | "Capítulo V, Da transferência internacional de dados"; entrada já existe |
| OpenSpec | `github.com/Fission-AI/OpenSpec`; `api.github.com/repos/Fission-AI/OpenSpec` | "Spec-driven development (SDD) for AI coding assistants", organização Fission-AI, licença MIT; repositório criado em 05/08/2025 (é o ano da referência, 2025) |
| Conventional Commits | `conventionalcommits.org/pt-br/v1.0.0/` | "Conventional Commits", versão 1.0.0 |

**Não entram:** a UML 2.5.1 da OMG (a página `omg.org/spec/UML/2.5.1` responde 403, e o PDF também não baixa; só a busca confirma "formal/17-12-05, dezembro de 2017"), e o DOI das duas RFC. A UML fica como pergunta ao dono. Cada referência nova é **citada no texto** de um capítulo desta change (pgvector, RAG e Push no capítulo 03; LTI, MCP e LGPD art. 33 no apêndice; OpenSpec e Conventional Commits no capítulo 03), para que a lista não tenha obra sem citação. As citações em prosa (BRASIL, 2018, art. 33) etc. seguem a forma autor-data que os capítulos 01 e 02 já usam.

### D9. README da raiz e `docs/README.md`

- **Raiz**: a situação na data lista o que existe em 09/12/2026 (documentação, protótipo histórico, código do produto no repositório próprio, apêndice), com o que o repositório do código registra sobre a produção ("a Univag está configurada em produção", sem endereço, sem host); a seção de navegação ganha o apêndice. A imagem da abertura (`docs/figuras/telas/assistente-claro.png`) e a frase sobre o protótipo dependem das capturas novas: ficam para o ponto de espera.
- **`docs/README.md`**: a instrução de geração dos diagramas passa a dizer que o PlantUML roda em Docker local (`http://localhost:8085`), pelo MCP `plantuml` ou por `curl` com `Content-Type: text/plain; charset=utf-8`; o índice ganha o apêndice; a correspondência com o Apêndice D.5 ganha a linha do apêndice e o "Anexo A da especificação" da UML vira "Anexo A da especificação da UML", para não colidir com o nome do apêndice. A **lista de figuras** (todos os `.puml` e PNG, com capítulo e figura) e as linhas que descrevem o capítulo 04 e a pasta `figuras/` dependem do que a `docs-interface-e-template` produzir: ficam para o ponto de espera.

### D10. Placeholders com dono e conferência final

**Regra.** Um "[a preencher ...]" ou "[a confirmar ...]" tem dono quando o colchete diz quem responde: "pelo grupo", "— grupo" ou "com a coordenação". Há cerca de 50 "[a preencher pelo grupo]" nos capítulos 01, 02, 04, 06, 08 a 11 e no `docs/README.md`; eles **já têm dono** ("grupo"), e esta change não os reescreve (a maior parte está em arquivos que não são dela). Os que esta change cria usam `[a preencher — grupo]` e `[a confirmar — grupo]`. O capítulo 05 mantém o único "[a preencher pelo grupo]" da hospedagem.

**Conferência final** (tarefa 8.4, depois do ponto de espera):

1. Toda figura citada (`](diagramas/...)`, `](figuras/...)`) existe.
2. Todo `.puml` tem PNG do mesmo nome e vice-versa.
3. Nenhum ID antigo fora de `requisitos-abnt-v1/` (o check, etapa (d), e `grep -rn 'RF-0[0-9]\b'`).
4. Nenhum `[a preencher]` ou `[a confirmar]` sem dono: `grep -rnE '\[a (preencher|confirmar)[^]]*\]' docs README.md | grep -vE 'grupo|coordenação'` não imprime nada.
5. Todo link relativo `](...)` dos arquivos alterados aponta para arquivo que existe.
6. `src/README.md` e os demais README coerentes com o que mudou.

### D11. Ordem e ponto de espera

Primeiro tudo o que não depende da `docs-interface-e-template`: o apêndice e o diagrama, os capítulos 03, 12 e 13, as remissões, a linha 47, o README da raiz (sem a imagem) e o `docs/README.md` (sem a lista de figuras). O **ponto de espera** vem depois: a lista de figuras, a imagem do README da raiz, as linhas do capítulo 04 e da pasta `figuras/` e a conferência final dependem dos nomes finais das capturas e do PNG do `fluxo-principal`. As tarefas 8.x ficam desmarcadas até lá.

## Risks / Trade-offs

- **O código anda enquanto escrevo.** O repositório do código recebe commits (HEAD ainda era `9a4140e` no início da sessão anterior desta documentação). A tarefa 8.4 compara o `HEAD` com o da 1.2 e, se mudou, lista os arquivos de `Esclari.Api/Plataforma`, `Esclari.Api/Mcp`, `Esclari.Api/Acesso`, `Esclari.Api/Instituicoes` e `web/src/plataforma` que mudaram.
- **Duas fontes de "produção".** O repositório do código diz que a Univag está configurada em produção e que a feira é em 09/12/2026. Isso contradiz o capítulo 05 ("a hospedagem ... ainda não foi definida") só em parte (o capítulo manda o grupo preencher). Esta change **não** reescreve o capítulo 05 além das remissões; o registro reporta a divergência ao dono.
- **Capítulos 03 e 12 sem fatos do grupo.** Muitos campos dependem de quem esteve lá (papéis, vídeos, banca). Marcar com dono é a escolha; o custo é um capítulo com lacunas visíveis, que o grupo fecha depois.
- **"Apêndice" em vez de "anexo".** Muda a palavra que três capítulos usam. Se o dono preferir "anexo", é uma troca de texto nas mesmas linhas.

## Migration Plan

Só documentação e uma figura. Sem migração. O PNG do diagrama novo é gerado do `.puml` e conferido a olho. Nada é publicado: sem commit, sem push e sem arquivamento nesta etapa (o orquestrador roda verify, revisão e archive).

## Open Questions

Padrão assumido em cada uma, para o apply não parar:

1. **Apêndice ou anexo?** Padrão: "Apêndice A" (NBR 14724), em `docs/apendice-a-alem-do-mvp.md`.
2. **A banca de 20/11 e a entrega de 27/11 aconteceram?** Padrão: "[a confirmar — grupo]" no Quadro 3.5.
3. **Quem é o GP e qual o papel de cada integrante?** Padrão: "[a preencher — grupo]".
4. **Os vídeos, o banner e os slides finais existem?** Padrão: "[a preencher pelo grupo]"; só entra o que já está em `presentation/` e no repositório do código.
5. **Este repositório de documentação trabalha na `main`?** Padrão: o capítulo 03 descreve o que o `git log` mostra e remete à pergunta.
6. **Incluir a UML 2.5.1 da OMG nas referências?** Padrão: fora, até alguém conferir a página da OMG.
7. **A hospedagem de produção pode ser citada?** Padrão: o capítulo 05 continua com "[a preencher pelo grupo]"; o registro reporta que o repositório do código fala em produção.
