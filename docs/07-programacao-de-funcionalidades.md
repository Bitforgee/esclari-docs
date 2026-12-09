# Programação de funcionalidades

Este capítulo mostra o que o produto entrega: as funcionalidades do produto mínimo viável, as telas e as rotas da API que as realizam, o que ainda falta e como rodar o sistema. O código do produto (API e front-end) fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari). Os requisitos citados usam a numeração do capítulo de especificação do projeto, e os casos de uso, a do Quadro 2.12. Telas e rotas foram conferidas contra o código no commit `9a4140e`, de 09/12/2026: as telas, em `web/src/App.tsx`, e as rotas, em `Esclari.Api.Tests/Retratos/rotas.txt`, o retrato que o teste `RetratoTests` compara com as rotas vivas da API.

## Funcionalidades do MVP

O Quadro 7.1 liga cada funcionalidade do produto mínimo viável aos casos de uso, aos requisitos funcionais, à tela e às rotas da API. A tela é o caminho da aplicação web, em que `:slug` é o endereço da instituição (por exemplo, `/univag/fila`). As rotas citam o método e o padrão. Os 63 requisitos funcionais e os 44 casos de uso do capítulo 2 aparecem no quadro.

Quadro 7.1 — Funcionalidades do produto mínimo viável

| Funcionalidade | Perfil | UC | RF | Tela | Rota da API |
| --- | --- | --- | --- | --- | --- |
| Escolher a instituição e entrar com CPF e senha, com código da verificação em duas etapas quando ela está ativa | Usuário | UC-101 | RF-101 | `/`; `/:slug` | `GET /api/instituicoes`; `GET /api/instituicoes/{slug}`; `POST /api/auth/login`; `POST /api/auth/codigo`; `GET /api/auth/me`; `POST /api/auth/logout` |
| Criar ou refazer a senha por um link de uso único enviado por e-mail | Usuário | UC-102 | RF-102 | `/:slug/primeiro-acesso`; `/:slug/definir-senha` | `POST /api/auth/primeiro-acesso`; `POST /api/auth/definir-senha` |
| Ativar e desativar a verificação em duas etapas, com códigos de recuperação | Usuário | UC-103 | RF-103 | `/:slug/verificacao` | `POST /api/auth/2fa/segredo`; `POST /api/auth/2fa`; `DELETE /api/auth/2fa` |
| Trocar a senha, encerrando as outras sessões | Usuário | UC-104 | RF-104 | `/:slug/trocar-senha`; `/:slug/conta` | `POST /api/auth/senha` |
| Conversar com o assistente, que responde só com as fontes vigentes, pergunta "Isso resolveu?" e encerra a conversa com um desfecho | Aluno | UC-201 | RF-201 a RF-205, RF-207 a RF-209 | `/:slug/assistente` | `POST /api/conversas`; `POST /api/conversas/{id:long}/mensagens`; `GET /api/conversas/{id:long}`; `POST /api/conversas/{id:long}/avaliacao`; `POST /api/conversas/{id:long}/encerrar` |
| Anexar fotos e PDF à conversa | Aluno | UC-202 | RF-206 | `/:slug/assistente` | `POST /api/conversas/{id:long}/mensagens`; `GET /api/conversas/anexos/{id:long}` |
| Falar com atendente a qualquer momento, com escolha do assunto e da matrícula, protocolo `ESC-NNNNNN` e roteamento pelo fluxo da categoria | Aluno | UC-203 a UC-205 | RF-301 a RF-307, RF-501, RF-502 | `/:slug/assistente` | `POST /api/conversas/{id:long}/transferir`; `GET /api/conversas/{id:long}/destino` |
| Pedir atendimento direto, sem conversa com o assistente | Aluno | UC-203 | RF-308 | `/:slug/assistente` | `POST /api/atendimento-direto` |
| Acompanhar as solicitações e o histórico de cada uma, com atualização em tempo real | Aluno | UC-206 | RF-417, RF-804 | `/:slug/solicitacoes`; `/:slug/chamados/:numero` | `GET /api/chamados`; `GET /api/chamados/{numero}`; `POST /api/tempo-real/negotiate`; `* /api/tempo-real` |
| Responder ao setor, com anexos | Aluno | UC-207 | RF-402, RF-405 a RF-407 | `/:slug/chamados/:numero` | `POST /api/chamados/{numero}/mensagens`; `GET /api/anexos/{id:long}` |
| Confirmar ou rejeitar a resolução, a rejeição só dentro do prazo e com motivo | Aluno | UC-208 | RF-408 | `/:slug/chamados/:numero` | `POST /api/chamados/{numero}/confirmar`; `POST /api/chamados/{numero}/rejeitar` |
| Cancelar a solicitação enquanto não estiver resolvida | Aluno | UC-209 | RF-409 | `/:slug/chamados/:numero` | `POST /api/chamados/{numero}/cancelar` |
| Consultar a fila do setor, do chamado mais antigo para o mais novo | Atendente e Líder | UC-301 | RF-403, RF-804 | `/:slug/fila` | `GET /api/chamados`; `GET /api/chamados/filtros` |
| Assumir o chamado, inclusive o que está com outro atendente | Atendente e Líder | UC-302 | RF-404 | `/:slug/chamados/:numero` | `POST /api/chamados/{numero}/assumir` |
| Responder, registrar nota interna e aguardar o aluno, com respostas prontas e aviso por e-mail e Web Push | Atendente e Líder | UC-303, UC-304 | RF-401, RF-405 a RF-407, RF-414 a RF-416 | `/:slug/chamados/:numero` | `POST /api/chamados/{numero}/mensagens`; `GET /api/respostas-prontas`; `GET /api/push/chave`; `POST /api/push/subscricao`; `DELETE /api/push/subscricao` |
| Resolver o chamado com um texto, inclusive o que está com outro responsável | Atendente e Líder | UC-305 | RF-408, RF-415, RF-416 | `/:slug/chamados/:numero` | `POST /api/chamados/{numero}/resolver` |
| Encaminhar para outro setor e subir para a etapa seguinte do fluxo | Atendente; Atendente e Líder | UC-306, UC-307 | RF-410, RF-411 | `/:slug/chamados/:numero` | `POST /api/chamados/{numero}/encaminhar`; `POST /api/chamados/{numero}/subir` |
| Reclassificar e marcar como duplicado | Atendente | UC-308, UC-309 | RF-412, RF-413 | `/:slug/chamados/:numero` | `POST /api/chamados/{numero}/reclassificar`; `POST /api/chamados/{numero}/duplicado` |
| Criar um artigo em rascunho a partir de um chamado resolvido | Atendente e Líder | UC-310 | RF-607 | `/:slug/chamados/:numero` | `POST /api/chamados/{numero}/artigo` |
| Cadastrar, editar, ativar, arquivar e renovar artigos, com nova versão a cada edição | Gestor | UC-401 a UC-403 | RF-601 a RF-603, RF-605 | `/:slug/artigos` | `GET /api/admin/artigos`; `POST /api/admin/artigos`; `PUT /api/admin/artigos/{id:long}`; `POST /api/admin/artigos/{id:long}/ativar`; `POST /api/admin/artigos/{id:long}/arquivar`; `POST /api/admin/artigos/{id:long}/renovar`; `GET /api/artigos/versoes/{id:long}`; `GET /api/conhecimento/validade` |
| Cadastrar documentos PDF, com versões, arquivamento e renovação | Gestor | UC-404 | RF-604 | `/:slug/documentos` | `GET /api/admin/documentos`; `POST /api/admin/documentos`; `POST /api/admin/documentos/{id:long}/versoes`; `POST /api/admin/documentos/{id:long}/arquivar`; `POST /api/admin/documentos/{id:long}/renovar`; `GET /api/documentos/versoes/{id:long}`; `GET /api/documentos/{id:long}/arquivo` |
| Cadastrar, editar e desativar usuários, e redefinir a verificação em duas etapas | Gestor | UC-501, UC-502 | RF-103, RF-701, RF-704 | `/:slug/usuarios` | `GET /api/admin/usuarios`; `POST /api/admin/usuarios`; `PUT /api/admin/usuarios/{id:long}`; `POST /api/admin/usuarios/{id:long}/desativar`; `POST /api/admin/usuarios/{id:long}/redefinir-2fa` |
| Gerenciar tipos de usuário e as funções de cada um | Gestor | UC-503 | RF-702 | `/:slug/tipos` | `GET /api/admin/tipos`; `POST /api/admin/tipos`; `PUT /api/admin/tipos/{id:long}`; `DELETE /api/admin/tipos/{id:long}` |
| Importar as matrículas dos alunos por CSV, tudo ou nada | Gestor | UC-504 | RF-703 | `/:slug/matriculas` | `POST /api/admin/matriculas/importacao` |
| Gerenciar setores, categorias, cursos e respostas prontas | Gestor | UC-505 | RF-705 | `/:slug/cadastros` | `GET /api/admin/setores`; `POST /api/admin/setores`; `PUT /api/admin/setores/{id:long}`; `GET /api/admin/categorias`; `POST /api/admin/categorias`; `PUT /api/admin/categorias/{id:long}`; `GET /api/admin/cursos`; `POST /api/admin/cursos`; `PUT /api/admin/cursos/{id:long}`; `GET /api/admin/respostas-prontas`; `POST /api/admin/respostas-prontas`; `PUT /api/admin/respostas-prontas/{id:long}` |
| Editar o fluxo de atendimento de uma categoria, testar o destino e publicar uma versão imutável | Gestor | UC-506 a UC-508 | RF-502 a RF-505 | `/:slug/cadastros/fluxos/:id` | `GET /api/admin/fluxos`; `POST /api/admin/fluxos`; `PUT /api/admin/fluxos/{id:long}/rascunho`; `DELETE /api/admin/fluxos/{id:long}/rascunho`; `POST /api/admin/fluxos/{id:long}/simular`; `POST /api/admin/fluxos/{id:long}/publicar` |
| Consultar os indicadores por período e por setor | Gestor e Atendente | UC-509 | RF-801 a RF-803 | `/:slug/indicadores` | `GET /api/indicadores`; `GET /api/indicadores/detalhe` |
| Buscar chamados e exportar a lista em CSV, sem dados pessoais do aluno | Gestor e Atendente | UC-510 | RF-804, RF-805 | `/:slug/chamados` | `GET /api/chamados/busca`; `GET /api/chamados/exportar` |
| Rotinas do sistema: abandonar conversa inativa, lembrar o aluno, resolver e fechar sem resposta, subir de etapa por prazo, avisar atraso e avisar a validade do conhecimento | Sistema | UC-601 a UC-607 | RF-208, RF-416, RF-418, RF-419, RF-506, RF-605, RF-606 | — (agendador que roda a cada 60 segundos, sem tela) | — (sem rota HTTP) |

Fonte: elaborado pelos autores (2026), com base no código do produto no commit `9a4140e`.

O produto traz ainda recursos que ficam fora do recorte do MVP (Quadro 1.3): o console do operador da plataforma e a implantação de instituições, a aparência por instituição, a entrada pelo Moodle, o servidor MCP e o provedor de IA por instituição. Eles não entram no Quadro 7.1; o [Apêndice A](apendice-a-alem-do-mvp.md) os descreve.

## Lacunas e pendências

O Quadro 7.2 lista o que ainda não está provado ou feito. A fonte das pendências é o `ROADMAP.md` do código, cujo estado é de 18/11/2026 (o último commit que mexeu nas pendências é de 18/11; os de 29/11 e 30/11 só trocaram caminhos de `.specs` por OpenSpec e retiraram as ferramentas `crapper` e `dryer`). Cada pendência foi conferida com o que o repositório registrou depois: os commits, as 29 mudanças arquivadas desde 19/11 e as decisões (AD). O estado "feito" exige registro de conclusão; "sem registro" quer dizer que nenhum commit, mudança arquivada ou decisão registra a conclusão, e não que o item falta nem que foi feito; "planejado" é o que está decidido e ainda não foi executado.

Quadro 7.2 — Lacunas e pendências

| Item | Estado | Fonte e data |
| --- | --- | --- |
| Ensaio de ponta a ponta com a chave real da OpenAI: chat, busca vetorial, indexação pelo agendador e assistente respondendo no contêiner | Planejado; sem registro de conclusão | `ROADMAP.md`, Etapa 5 (18/11). A chamada real à OpenAI com imagem e PDF foi registrada em 04/11 (resposta 200), mas não é o ensaio de ponta a ponta |
| Prova real do provedor Google (Gemini) | Feito, só para o adaptador do Google | Comando manual `ia provar-google`, rodado em 29/11/2026, com 4 linhas "ok" e saída 0 (AD-091 a AD-093); nunca roda em teste automatizado |
| Medição da taxa de "não encontrei" com provedor real, com o limite de 1 resposta em cada 3 do `ROADMAP.md` | Planejado; sem registro de medição | O indicador por instituição existe desde 18/11 (AD-073); os testes automatizados usam provedor simulado |
| Carga da UNIVAG: setores, cursos, categorias, regras e artigos, PDFs institucionais e CSV de alunos de teste | Sem registro de conclusão | `ROADMAP.md`, Etapa 5 (18/11). A única mudança em andamento sobre a UNIVAG, `marca-univag-na-producao`, trata da marca e não da carga |
| Hospedagem e domínio | Feito, segundo o registro da mudança em andamento `marca-univag-na-producao` | Os commits `3965705` e `9a4140e` (09/12/2026) tratam a UNIVAG como em produção, com o domínio `esclari.com.br`; a confirmação do ambiente é do grupo |
| SMTP real e par de chaves VAPID de produção, com a conferência manual do aviso por Web Push | Sem registro de conclusão | `ROADMAP.md`, Etapa 5, e a seção "Blockers" de `openspec/decisoes.md` (16/11) |
| Acessibilidade conferida por pessoa com leitor de tela (WCAG 2.2 AA), Safari, Firefox e aparelho físico | Sem registro de conclusão | Nas verificações independentes, "não verificado": `estrutura-visual` (05/11/2026) e `editor-de-fluxos-minimalista` (07/12/2026) |

Fonte: elaborado pelos autores (2026), com base no `ROADMAP.md` e em `openspec/decisoes.md` do repositório do código, conferidos com os commits até `9a4140e`.

## Instruções de acesso

Os comandos abaixo vêm do `README.md` e do `AGENTS.md` do repositório do código, e nenhum deles foi executado para escrever este capítulo. São necessários o SDK do .NET 10, o Node 24 e o Docker. Para subir a aplicação inteira em contêineres, no endereço `http://localhost:8080`:

```bash
docker compose up -d --build
```

Esse comando recompila a imagem e substitui o contêiner da API que estiver rodando. Para trabalhar em desenvolvimento, suba só as dependências, a API em `http://localhost:5226` (aplica as migrations na subida) e o front-end com proxy para ela:

```bash
docker compose up -d postgres mailpit minio
dotnet run --project Esclari.Api
npm --prefix web ci
npm --prefix web run dev
```

Para a IA responder, informe a chave do provedor no `dotnet user-secrets` (`Llm:ChaveApi`) ou na variável de ambiente `LLM_CHAVE_API` do `.env`, que nunca é versionado. Sem a chave, o resto do sistema funciona e o assistente não responde.

**Primeira instituição.** O comando `instituicao criar` cria a instituição e o primeiro administrador:

```bash
dotnet run --project Esclari.Api -- instituicao criar --slug demo --nome "Instituição Demo" --fuso America/Cuiaba --admin-cpf <cpf> --admin-nome "Admin Demo" --admin-email admin@demo.exemplo
```

**Carga.** O comando `instituicao carga --slug <slug> --arquivo <arquivo>` aplica a uma instituição um arquivo de carga (setores, cursos, categorias, regras e artigos), e `instituicao avaliar-busca --slug <slug> --arquivo <arquivo>` avalia a busca com perguntas reais. As opções vêm da linha de uso da própria API (`instituicao criar ... | instituicao carga ... | instituicao avaliar-busca ...`). Na tela, o operador da plataforma também aplica modelos de carga, mas o console fica fora do MVP.

**Usuário de demonstração.** Com a API no contêiner, `npm --prefix web run e2e:preparar` cria as instituições `demo` e `e2e` (a segunda é a dos testes ponta a ponta), cada uma com um administrador fictício: `Admin Demo`, CPF `12345678909` (só o formato é válido; não pertence a pessoa nenhuma) e e-mail `admin@demo.esclari`. Não há senha pronta: o link para criar a senha chega ao Mailpit, a caixa de e-mail de desenvolvimento, em `http://localhost:8025`. Depois de criar a senha, a instituição `demo` abre em `http://localhost:8080/demo` (ou em `http://localhost:5173/demo`, com o servidor de desenvolvimento). Os testes automatizados estão descritos no capítulo 8.

## Protótipo (histórico)

Antes do produto, o grupo construiu um protótipo visual em HTML, CSS e JavaScript puros, com Bootstrap e dados simulados, que roda só no navegador e valida o fluxo completo com o cliente. Ele continua em `src/prototipo/` e publicado em <https://bitforgee.github.io/prototipo-v1-one/>, e as instruções para rodá-lo estão em [`src/README.md`](../src/README.md). Em 20/10/2026, as suítes do protótipo tinham 67 testes de unidade e de integração, 20 cenários de navegação e 20 verificações ponta a ponta, todos aprovados (capítulo 9, seção "Histórico do protótipo"). No protótipo, a triagem era um setor marcado nos dados de demonstração; no produto, o chamado sem regra segue o fluxo geral (RF-502). O protótipo não tem back-end, autenticação real nem inteligência artificial: o assistente compara palavras-chave com os artigos.

## Repositório

A documentação e o protótipo ficam neste repositório, e o código do produto fica em [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari).
