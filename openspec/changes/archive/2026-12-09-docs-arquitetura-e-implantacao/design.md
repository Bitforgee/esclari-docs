# Design

## Context

Motivação e recorte: ver `proposal.md`. Este design fixa a fonte, o recorte do MVP, a numeração das figuras e dos quadros, o tipo UML e o conteúdo de cada diagrama, e corrige a proposta onde o código a desmente. Conferido em 09/12/2026.

**Fonte.** Repositório do produto `Bitforgee/Esclari`, clonado em `D:\Repos\esclari`, na `main` em `65fa99d` (a última migration é `20261206025627_CategoriaDescritaEAlternativas`). É só leitura: nada se grava lá. O repositório do produto continua recebendo commits (a change `docs-modelo-de-dados` viu o `HEAD` andar durante o planejamento), então a tarefa 1.2 fixa a fonte de novo na hora do apply. A ordem de autoridade é: o código e os `csproj`/`package.json`, depois o capítulo 02 (IDs e significado dos requisitos), depois o `ROADMAP.md` do produto, só como ponteiro. O `ROADMAP.md` está defasado em dois pontos (D9).

**Estado atual do capítulo 05.** Seções: "Arquitetura atual e proposta", "Visão geral da arquitetura" (Figura 5.1), "Diagramas de sequência" (5.2 a 5.5), "Diagrama de classes" (5.6, Quadro 5.1), "Modelo conceitual" (5.7), "Modelo lógico" (5.8), "Tecnologias utilizadas" (Quadro 5.2) e "Hospedagem". Os cinco diagramas de arquitetura e sequência são de outubro: `arquitetura` mistura componentes e implantação, e as sequências descrevem login por e-mail com "escolha de perfil", RAG sem busca vetorial, "setor de triagem" e e-mail sem fila. Nenhum deles tem `title`, linha de vida `nome:Tipo` nem resposta tracejada.

**Dono de cada trecho.** Esta change é dona do capítulo 05 inteiro, menos as seções "Diagrama de classes", "Modelo conceitual" e "Modelo lógico" e o Quadro 5.1, que são da `docs-modelo-de-dados` (D3). As duas mexem em `docs/05-arquitetura-da-solucao.md` e em `docs/README.md`, em linhas diferentes. A `docs-modelo-de-dados` já gerou os nove diagramas dela e deixou a tarefa 1.1 (porta: esta change arquivada) e as 6.x (texto do capítulo) abertas, então esta vem primeiro no capítulo.

## Goals / Non-Goals

**Goals:**
- O capítulo 05 descreve o sistema que existe em `65fa99d`, e cada RF, RNF, BR, UC e F citado foi relido no capítulo 02.
- Cada diagrama tem o tipo UML certo (componentes, implantação, sequência, atividades) e passa no checklist D2 de `docs-diagramas-uml`.
- Figuras e quadros têm numeração única, crescente, e a numeração que a `docs-modelo-de-dados` precisa (D3).
- Toda afirmação do capítulo que depende de um fato de código que não foi lido nesta fase tem uma conferência no apply (D10).

**Non-Goals:**
- Não alterar o repositório do produto, nem o capítulo 02: divergência achada é registrada e reportada, não corrigida.
- Não estender o `check-docs.mjs`. Ele só prova ST1, ST2, ST6 e CL1 (etapa e); as regras de componentes, implantação, sequência e atividades são conferidas por `grep` e pela leitura do PNG.
- Não documentar `Plataforma`, `Mcp`, Moodle/LTI, a troca de provedor de IA e a aparência da instituição: ficam numa nota "além do MVP" (D2).
- Não decidir a hospedagem de produção nem desenhar observabilidade: o capítulo registra a pendência e a limitação.
- Não reescrever o texto dos capítulos 01 a 04 nem o do protótipo.

## Correções à proposta

A leitura do código desmentiu pontos do `proposal.md`, que foi ajustado nos mesmos pontos:

| A proposta dizia | O código mostra | Evidência |
|---|---|---|
| Dependência externa "OpenAI" | O cliente fala os endpoints `chat/completions` e `embeddings` e o provedor é um dado por instituição: `ConfiguracaoIa.Provedor` aceita `openai` (padrão) e `google`. A troca (`/api/admin/ia`) é "além do MVP", como a `docs-modelo-de-dados` já decidiu para `ConfiguracaoIa` | `Dados/Ia/ConfiguracaoIa.cs`, `Dados/Ia/ModelosDeIa.cs`, `Assistente/Respostas/ChamarProvedor.cs` |
| O RAG sai como `resposta`, `pergunta`, `sem_base` ou `fora_do_escopo` | São **cinco** tipos finais: também `transferir` ("Vou transferir você para um atendente."). O `sem_base` tem vários motivos e há um rebaixamento por código no texto (`fora_do_escopo`) | `ConferirResposta.Decidir`, `Textos.cs` |
| "Subida por prazo e fallback para 'Não classificado' → Triagem" | Não há regra de triagem. O caminho é: o fluxo da categoria, no primeiro passo que resolve; senão o fluxo geral de "Não classificado" (se ele não existir, a API lança erro), no caminho escolhido e depois no padrão; senão o último setor do caminho padrão, sem fluxo. Um passo é pulado quando o setor está inativo, o curso não tem coordenação, a liderança do semestre não existe, ou a liderança só pede ciência e o chamado não tem conversa. "Triagem" é só o nome do setor de partida (ver a tabela de correções do Context do `design.md` da `docs-modelo-de-dados`) | `Dados/Fluxos/RoteamentoDeFluxo.cs`, `Chamados/Consulta/ConsultasDeFluxo.cs` |
| `mailpit`/SMTP como nó de implantação | O `mailpit` é um receptor de e-mail de desenvolvimento (portas 1025 e 8025). Em produção o e-mail sai pelo SMTP configurado em `Smtp__*` | `docker-compose.yml`, `EnviadorSmtp.cs` |
| A `api` sobe com os contêineres `postgres`, `minio`, `mailpit` e `docling` | A `api` só espera `postgres` (saudável), `minio` (saudável) e `mailpit` (iniciado). O `docling` é opcional (`Docling__Url`) e não é dependência | `docker-compose.yml` |
| Fatias: `Acesso`, `Administracao`, `Assistente`, `Chamados`, `Conhecimento`, `Indicadores`, `Instituicoes` | Certo: `Program.cs` as monta sob `/api` com autorização (Acesso, Instituicoes, Assistente, Chamados, Conhecimento, Administracao, Indicadores). Há também `Plataforma` e `Mcp` (fora do grupo `/api`) | `Program.cs` |
| Segurança: "cookie de sessão" | O cookie é `esclari.auth` (HttpOnly, `Secure` sempre, SameSite Strict, 1 h sem uso e 8 h no máximo). Do ASP.NET Core Identity só se usa o `PasswordHasher`; não há `UserManager`, `SignInManager` nem tabelas do Identity | `Acesso/AcessoExtensoes.cs`, `Acesso/CookieDeSessao.cs` |
| (não dizia) | O front-end é compilado para `Esclari.Api/wwwroot` e a API o serve (`UseStaticFiles` e `MapFallbackToFile`); em desenvolvimento o Vite faz proxy de `/api`, inclusive WebSocket | `Dockerfile`, `web/vite.config.ts`, `Program.cs` |

## Decisions

### D1. Fonte, escopo do capítulo e pergunta em aberto

A fonte é a de "Context". Dois fatos vêm de leitura de arquivo e não de memória: as rotas, de `Esclari.Api.Tests/Retratos/rotas.txt` (132 linhas), e as versões, de `Esclari.Api.csproj` e `web/package.json`. Um script em `$CLAUDE_JOB_DIR/tmp` extrai os dois e é a entrada dos quadros 5.2 e 5.3.

O capítulo cita só o que o MVP usa. O que o código entrega e o MVP não usa vira **uma nota** no fim do capítulo ("Além do MVP no código"), com os nomes e uma frase, e remete ao anexo que a `docs-fechamento` cria.

### D2. Recorte das rotas: regra exata

O Quadro 5.3 resume as rotas do MVP em grupos. A regra de exclusão é aplicada sobre o caminho de cada linha do `rotas.txt`:

| Fica de fora | Casa com | Linhas | Motivo |
|---|---|---|---|
| Plataforma | `/api/plataforma/` | 24 | Operador da plataforma, além do MVP |
| MCP | `/api/mcp/`, `/api/admin/mcp` | 4 | Token pessoal de MCP, além do MVP (`TokenMcp`) |
| Moodle/LTI | `/api/moodle/`, `/api/admin/moodle` | 5 | RNF-08 |
| Provedor de IA por instituição | `/api/admin/ia` | 2 | `ConfiguracaoIa`, além do MVP |
| Aparência | `/api/admin/aparencia`, `/api/instituicoes/{slug}/imagens/` | 5 | A função `aparencia.gerenciar` está marcada "Além do MVP" no capítulo 02; `ImagemInstituicao` está na lista da `docs-modelo-de-dados` |
| Hub de tempo real | `/api/tempo-real` e `/negotiate` | 2 | Não é rota de recurso: vira a linha "Tempo real (SignalR)" |
| Capturas | `/api/{**resto}` e `{*path:nonfile}` | 2 | Infraestrutura (404 em JSON e a SPA), não API |

**44 linhas excluídas, 88 do MVP**, em 22 grupos por prefixo (12 de primeiro nível e 10 em `admin/`): `auth` 10, `instituicoes` 3, `conversas` 8, `atendimento-direto` 1, `chamados` 16, `respostas-prontas` 1, `anexos` 1, `artigos` 1, `documentos` 2, `indicadores` 2, `push` 3, `conhecimento` 1 e, em `admin/`: `artigos` 6, `documentos` 5, `usuarios` 5, `matriculas` 1, `setores` 3, `categorias` 3, `cursos` 3, `respostas-prontas` 3, `fluxos` 6, `tipos` 4. O manifesto `GET /api/instituicoes/{slug}/manifest.webmanifest` fica (é do PWA, RNF-01, e está no grupo `instituicoes`). O script do apply recalcula esses números sobre o `rotas.txt` fixado e a tarefa só passa com **0 faltando e 0 sobrando** entre o quadro e a lista.

O quadro agrupa por fatia (Acesso, Instituições, Assistente, Chamados, Conhecimento, Administração, Indicadores), com prefixo, número de rotas, quem chama (aluno, equipe, gestor), o limite por minuto do grupo (policy do `rotas.txt`) e os UC. Rota por rota fica no repositório do produto (`rotas.txt`).

### D3. Numeração das figuras e dos quadros

A `docs-modelo-de-dados` fixa o número N da última figura antes de "Diagrama de classes" e usa N+1 a N+9; também escreve "Quadro 5.1" para as enumerações. Portanto, toda figura nova desta change entra **antes** da seção de classes, e os quadros novos entram **depois** de "Tecnologias":

| Figura | Arquivo | Seção |
|---|---|---|
| 5.1 | `arquitetura` (componentes) | Visão geral da arquitetura |
| 5.2 | `implantacao` (implantação) | Visão geral da arquitetura |
| 5.3 | `sequencia-login` | Diagramas de sequência |
| 5.4 | `sequencia-rag` | Diagramas de sequência |
| 5.5 | `sequencia-chamado` | Diagramas de sequência |
| 5.6 | `sequencia-atendimento` | Diagramas de sequência |
| 5.7 | `roteamento-por-fluxo` (atividades) | Subseção "Roteamento por fluxo", ainda antes de "Diagrama de classes" |
| 5.8 a 5.16 | os nove da `docs-modelo-de-dados` | Classes, conceitual e lógico |

**N = 7.** Os quadros ficam 5.1 (enumerações, da `docs-modelo-de-dados`), 5.2 (Tecnologias), 5.3 (rotas, seção "API e tempo real") e 5.4 (segurança, seção "Segurança"), e as duas seções novas entram entre "Tecnologias" e "Hospedagem". Assim a ordem de leitura é 5.1, 5.2, 5.3, 5.4, sem salto.

A "Hospedagem" cita a Figura 5.2 e não ganha figura própria. O parágrafo "Banco de dados" da visão geral, que cita "Figura 5.8", passa a citar a seção "Modelo lógico" pelo nome.

**Exceção estreita.** Enquanto a `docs-modelo-de-dados` não aplicar a 6.1, as legendas antigas "Figura 5.6", "5.7" e "5.8" e as menções a elas, nas três seções dela, colidiriam com as novas 5.6 e 5.7. Esta change troca **só esses números** (para 5.8, 5.9 e 5.10), e nada mais nessas seções; a 6.1 da outra change reescreve tudo depois, com 5.8 a 5.16. A tarefa que faz isso confere por `diff` que só dígitos mudaram.

### D4. Diagramas: tipo, conteúdo e checklist

Título no formato dos já convertidos: `title <tipo> <Nome>` (`uc Acesso`, `stm Chamado`), sem dois-pontos: `title cmp Arquitetura`, `title dep Implantação`, `title sd ...`, `title act Roteamento por fluxo`. O README ganha `dep` na regra GE1 (marcado "a conferir no Anexo A da especificação", como as cláusulas), e perde a linha "Numeração das mensagens… se mantida": **`autonumber` sai das cinco sequências**, o capítulo as descreve em prosa e não cita número de mensagem, e a linha do desvio deixa de ter objeto.

| Arquivo | Tipo | Regras | O que o diagrama mostra |
|---|---|---|---|
| `arquitetura` | `cmp` | CP1 | Sem ator, `node`, `cloud` nem `database`, e sem `componentStyle rectangle`. Componentes «component»: Front-end PWA, a API (`Esclari.Api`) com as sete fatias e o domínio `Dados`, e os serviços usados. Interfaces fornecidas (pirulito) pela API: API HTTP/JSON e Tempo real (SignalR); requeridas (soquete): persistência SQL, armazenamento de objetos (S3), envio de e-mail (SMTP), Web Push, provedor de IA e conversão de PDF. As portas ficam na borda da API, e o texto diz qual fatia usa qual. Dependências tracejadas. `Plataforma` e `Mcp` não aparecem |
| `implantacao` | `dep` | DP1, DP2 | Nó do navegador (artefato: SPA/PWA com *service worker*); nó do contêiner `api` com ambiente de execução .NET 10 e artefatos `Esclari.Api.dll` e `wwwroot`; nós `postgres` (PostgreSQL 18 + pgvector, volume de dados), `minio` (bucket versionado) e `docling` (opcional); nó `mailpit` marcado «desenvolvimento»; fora do compose: provedor de IA, serviço Web Push do navegador e servidor SMTP. Cada caminho leva o protocolo e a porta (HTTPS, WebSocket, TCP 5432, HTTP 9000, SMTP, HTTP 5001). Sem `cloud` nem `database`: estereótipo no `node`/`artifact`. Nenhuma credencial, só os nomes das variáveis |
| `sequencia-login` | `sd` | SQ1 a SQ4 | Instituição, CPF e senha; recusa igual para CPF ou senha inválidos e para conta inativa (anti-enumeração, RF-101); conta com verificação em duas etapas: cookie de etapa curta e código TOTP ou de recuperação; sessão `esclari.auth`. Sai a "escolha de perfil" (RNF-16: um único tipo). Limite de 5 por minuto por IP (429) |
| `sequencia-rag` | `sd` | SQ1 a SQ4 | Substitui `sequencia-conversa`. Aluno, SPA, API, PostgreSQL, provedor: `gerarEmbedding` da consulta (mascarada, RNF-18), `buscarFontes` (K = 5, o padrão de `Rag:K`, só fontes vigentes), leitura dos anexos da janela, montagem do prompt, chamada ao provedor (20 s) e `classificar`. Cinco saídas: `resposta` (conferência passou), `pergunta`, `transferir`, `fora_do_escopo` e `sem_base`; rebaixam para `sem_base` a falha de busca ou de embedding, o anexo ilegível, a falha do provedor e a conferência (fonte, trecho, link, número, texto longo); código no texto vira `fora_do_escopo` |
| `sequencia-chamado` | `sd` | SQ1 a SQ4 | `transferir(conversa, matrícula?, assunto?)`: matrícula única ou escolhida (UC-205), assunto escolhido quando há dúvida (UC-204), categoria por ALUNO, IA, ARTIGO e PADRAO (RF-304), transação com o contador da instituição (`ESC-NNNNNN`, RF-306), `rotear` pelo fluxo (diagrama 5.7), criação do chamado em Aberto (F1) e, depois do `commit`, o aviso de tempo real à fila do setor em chamada assíncrona. **Sem e-mail nem push**: a abertura não os enfileira (`Avisos` só roda na resposta pública, no duplicado, na resolução e no lembrete; conferido na tarefa 1.3). Repetir o pedido devolve o mesmo chamado (RF-307) |
| `sequencia-atendimento` | `sd` | SQ1 a SQ4 | Fila do setor (UC-301), `assumir` (F2), `responder` público ou nota (UC-303), `resolver` (F5, UC-305) e a confirmação; e-mail e push saem do agendador em chamada assíncrona (`->>`) e o tempo real avisa as telas; conflito de `xmin` devolve 409 (RNF-20) |
| `roteamento-por-fluxo` | `act` | AT1 a AT4 | Escolha do caminho (primeiro cujas condições casam, senão o padrão), passos pulados, subida por prazo e o fim do caminho; fallback para o fluxo geral de "Não classificado" e, por último, o último setor do caminho padrão. Início, fim de atividade e fim de fluxo distintos; decisões com guardas que se excluem e junção; sem conector de página |

`sequencia-conversa.puml` e o PNG saem; nenhuma figura aponta para eles (conferido por `grep`, D8).

### D5. Quadros novos e reescritos

- **Quadro 5.2 (Tecnologias).** Reescrito com as versões que o script lê dos arquivos: .NET 10 (`net10.0`), `Mediator` 3.0.2 (gerador de código, **não** MediatR), EF Core 10 com Npgsql 10.0.3, Pgvector.EntityFrameworkCore 0.3.0, AWSSDK.S3, MailKit, Lib.Net.Http.WebPush, PdfPig; no front-end, React, Vite, TypeScript, Tailwind, Radix, TanStack Query, React Router, `@microsoft/signalr`, Workbox e vite-plugin-pwa; PostgreSQL 18 com pgvector 0.8.7 (pela etiqueta da imagem), Docling Serve 1.40.0, Node 24 só no estágio de build do `Dockerfile`, MinIO (imagem fixada por digest, **sem número de versão inventado**) e Mailpit (desenvolvimento). Os modelos de IA padrão vêm de `ModelosDeIa.cs`. As linhas do protótipo continuam, e "(planejado)" e "(proposta)" saem. A tabela é gerada a partir do script, e nenhum número é digitado de memória.
- **Quadro 5.3 (rotas).** D2.
- **Quadro 5.4 (segurança).** Uma linha por controle, com a decisão, o RNF/BR que a exige e onde o código a aplica: sessão e cookie (RNF-15, RNF-17), senha e *hash* (RNF-15), verificação em duas etapas (RNF-15), limites por minuto (RNF-19: `auth` 5 por IP, `mensagens` 10 por usuário, `acoes` 30, `exportar` 5, `instituicoes` 60 por IP; o limite de MCP fica na nota "além do MVP"), isolamento por instituição (RNF-21), autorização por função e por chamado (RNF-13), anexos (RNF-11: PDF, JPG e PNG, tipo pelos primeiros bytes, 10 MiB, 3 por conversa; PDF da base com 20 MB), mascaramento antes do provedor (RNF-18), conferência das respostas (RNF-22 e RF-202), histórico imutável (RNF-06) e concorrência por `xmin` (RNF-20).

### D6. Texto do capítulo: o que muda e o que fica

Seções reescritas por completo: "Arquitetura atual e proposta" (a arquitetura "proposta" passa a ser a implementada; o histórico do processo atual fica), "Visão geral da arquitetura", "Diagramas de sequência", "Tecnologias utilizadas" e "Hospedagem". Seções novas: "Roteamento por fluxo", "API e tempo real" e "Segurança". Os títulos existentes não mudam (nenhum outro capítulo ou README usa âncora do capítulo 05, conferido por `grep`).

A "Hospedagem" mantém o parágrafo do GitHub Pages (protótipo). O produto: o `Dockerfile` em três estágios (build do front-end em Node, publicação da API no SDK .NET 10, imagem final `aspnet:10.0` com a SPA em `wwwroot`, porta 8080) e o `docker-compose.yml` (`api`, `postgres`, `minio`, `mailpit`, `docling`) como ambiente de desenvolvimento e de demonstração; as variáveis de configuração que a produção precisa definir, **só pelo nome** (`ConnectionStrings__Esclari`, `Smtp__*`, `App__UrlBase`, `Llm__ChaveApi`, `Armazenamento__*`, `Docling__Url`, `Push__*`). Sobra um único `[a preencher pelo grupo]`: o endereço da hospedagem de produção, que o código não define. A frase "a aplicação precisa estar disponível para a banca em 20/11" sai: a data vem do calendário do capítulo 03 e já passou, então o capítulo cita o marco no passado ou remete ao capítulo 03, sem prometer o futuro.

### D7. Limitação de observabilidade

O código registra logs estruturados pelo `ILogger` (provedor, duração, tokens, motivo do `sem_base`) e não tem métrica, rastreamento nem alerta; o `ROADMAP.md` põe a observabilidade depois do piloto. O capítulo diz isso numa frase na "Hospedagem", sem inventar requisito.

### D8. Verificação

Em cada diagrama: `curl` do `AGENTS.md` com `http=200`, PNG aberto com a ferramenta Read (acentos, setas, rótulos, legibilidade a 16 cm de largura), e as regras do D2 por `grep` (linha de vida `nome:Tipo`, `-->` de resposta, `->>` em e-mail e push, `alt`/`opt` com guarda, nenhum `database`/`cloud`/`autonumber`, `title` com o tipo). No capítulo: cada figura citada tem `.puml` e PNG do mesmo nome; as legendas são estritamente crescentes e sem repetição; `grep` zera as frases do D9. `node .claude/scripts/check-docs.mjs` fecha a mudança com `CHECK OK`.

### D9. Frases das seções desta change que o código desmente

Cada uma vira um `grep` de verificação nas tarefas:

| Frase atual | Fato |
|---|---|
| "Os anexos nunca são enviados ao provedor" (RNF-03) | Os anexos da conversa vão ao provedor (`LerAnexosDaJanela`; RNF-03 e RNF-18 já dizem); os do chamado não são lidos pelo assistente |
| "Não há notificações *push* (RNF-09)" | Há Web Push (VAPID) e SignalR |
| "ASP.NET Core Identity" como autenticação | Só o `PasswordHasher` |
| "regra de roteamento" e "setor de triagem" | Fluxo por categoria, caminhos e etapas; "Não classificado" |
| "a sequência do número ESC-NNNNNN e o índice único parcial do setor de triagem" | Contador `ultimo_numero_chamado` por instituição; não há índice de triagem |
| "PostgreSQL (planejado)", "React… (planejado)" | Implementados |
| "Provedor/serviço de e-mail/hospedagem: `[a preencher pelo grupo]`" | Provedor: OpenAI por padrão; e-mail: SMTP configurável; só a hospedagem de produção continua em aberto |
| "perfis do usuário" e "escolha de perfil" | Um único tipo por usuário (RNF-16) |
| "banca em 20/11" | Já passou (hoje é 09/12/2026) |
| `ROADMAP.md` (linhas 363 e 367): anexos em `bytea` e SignalR "rejeitado" | O código usa MinIO (S3) e SignalR (`MapHub`). **Divergência do produto, só reportada** |

### D10. Fatos de código a conferir no apply (não afirmados aqui)

Não foram lidos até o fim nesta fase; o capítulo só os afirma depois de a tarefa correspondente os ler e registrar a evidência:

| Fato | Onde conferir |
|---|---|
| O mascaramento do RNF-18 acontece antes do pedido (conferido: é `Mascara.Aplicar`, em `Conferencia.cs`, chamado em `MontarPrompt`) | Quem chama `Mascara.Aplicar` (em `MontarPrompt`) |
| A transferência é idempotente (RF-307) | `POST /api/conversas/{id}/transferir`, `Conversa.Transferir` e o índice único de `chamado.conversa_id` |
| O conflito de `xmin` vira 409 com o aviso para recarregar (RNF-20) | `Problemas.Conflito` e `TratamentoDeErros` |
| A sessão tem teto de 8 h (existe `CookieDeSessao.Maxima`) | `CookieDeSessao.Validar` |
| Sem `Docling__Url`, o PDF da base é recusado ou aceito sem texto | `ConversorDePdf`, `ClienteDocling`, `OpcoesDoDocling` |
| Os grupos do hub e a autorização de entrada | `TempoRealHub`, `TempoRealGrupos` (`chamado:{inst}:{numero}`, `fila:{inst}:{setor}`) |
| A consulta de reserva do front-end (15 s sem conexão, 60 s com conexão, RNF-09) | `web/src` (`refetchInterval` ou equivalente) |
| E-mail e push são enfileirados na mesma transação do evento (conferido: só na resposta pública, no duplicado, na resolução e no lembrete; a abertura não enfileira) | Ações de `Chamados/Acoes/` e `EmailsSaida`/`PushesSaida` |
| Quais tarefas o agendador roda, e a qual UC 601 a 607 cada uma corresponde | Implementações de `ITarefaAgendada` e `Agendador` (ciclo de 60 s, `MaxTentativas = 5`) |
| O ponto em que a resposta do assistente é gravada em relação à resposta ao front-end (RF-209) | `Assistente/Conversas/` |

## Risks / Trade-offs

- **O repositório do produto anda durante o apply** → a tarefa 1.2 fixa `HEAD` e última migration de novo e roda `git diff --stat 65fa99d HEAD` sobre `Program.cs`, `Dockerfile`, `docker-compose.yml`, `*.csproj`, `package.json` e `rotas.txt`; diferença relevante refaz o D2 e o Quadro 5.2 antes de seguir.
- **Colisão com a `docs-modelo-de-dados` no capítulo 05 e no README** → ordem da porta (esta primeiro), exceção estreita do D3 com `diff` de só dígitos, e checagens de `git status` limitadas aos arquivos desta change, porque os nove `.puml` e PNG dela ficam sem commit na mesma árvore.
- **Três figuras quebradas no capítulo 05 entre os dois arquivamentos** → a `docs-modelo-de-dados` já apagou `classes.png`, `modelo-conceitual.png` e `modelo-logico.png`, e o capítulo continua apontando para elas até a 6.1 dela, que espera esta change arquivada. A conferência de imagens desta change (tarefa 7.1) lista essas três pelo nome como esperadas e exige que não haja nenhuma outra; esta change não as remenda, porque o remendo sairia no lugar do texto que a outra reescreve por inteiro. O dono precisa saber que, entre as duas mudanças, o capítulo tem três imagens ausentes.
- **Componentes e implantação ilegíveis** (sete fatias, oito nós, rótulos de protocolo) → cada PNG é aberto e conferido a 16 cm de largura; se não couber, a fatia vira lista no texto e sai do desenho, e os nós de apoio (`mailpit`, `docling`) ficam em compartimento único.
- **O PlantUML não desenha artefato dentro de nó, ambiente de execução ou a moldura `dep`** → o desvio é declarado em `docs/README.md` (como o D3 de `docs-diagramas-uml` faz), e não contornado com um desenho enganoso.
- **Credenciais de desenvolvimento no `docker-compose.yml`** → nenhum valor entra no capítulo, nos `.puml` nem no registro; só os nomes das variáveis.
- **Afirmação de código sem leitura** → D10: a afirmação espera a conferência.
- **Acento quebrado na geração do PNG** → `Content-Type: text/plain; charset=utf-8` (já no comando do `AGENTS.md`).

## Migration Plan

Não há implantação: a mudança é só documentação. A ordem do apply é esta change antes das tarefas 1.1 e 6.x da `docs-modelo-de-dados`, que esperam esta arquivada. Reverter é `git revert` dos commits da change; os PNG se regeneram dos `.puml`. O apply deixa o registro em `openspec/changes/docs-arquitetura-e-implantacao/registro-do-apply.md`.

## Open Questions

- **Hospedagem de produção.** O código não a define; o capítulo mantém um `[a preencher pelo grupo]`. Não muda a spec, a abordagem nem as tarefas.
- **Retenção do histórico (RNF-06).** O prazo segue a exigência do MEC, ainda pendente no capítulo 02; o capítulo 05 só cita o RNF.
- **Observabilidade.** Registrada como limitação (D7); decisão de produto, depois do piloto.
