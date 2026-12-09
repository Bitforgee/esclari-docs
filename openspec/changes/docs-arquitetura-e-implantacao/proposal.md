# Proposal

## Why

O capítulo 05 descreve uma arquitetura proposta (PWA, API com Identity, PostgreSQL) que não define endpoints e tem hospedagem "a preencher". O sistema real usa fatias verticais com Mediator, PostgreSQL com pgvector, MinIO, SMTP com fila, SignalR, Web Push e OCR opcional, tudo em contêineres. Esta change reescreve a parte de arquitetura e comportamento do capítulo 05. O modelo de dados fica para `docs-modelo-de-dados`.

## What Changes

- **Arquitetura atual × proposta**: a seção "proposta" passa a ser a arquitetura implementada.
- **Visão em camadas e módulos**:
  - Front-end React + Vite + TypeScript, PWA com service worker próprio, servido pela própria API.
  - API ASP.NET Core .NET 10 com minimal APIs e fatias verticais (`Acesso`, `Administracao`, `Assistente`, `Chamados`, `Conhecimento`, `Indicadores`, `Instituicoes`), Mediator e domínio em `Dados/`.
  - PostgreSQL 18 + pgvector, MinIO, SMTP e Docling.
  - As fatias `Plataforma` e `Mcp` são citadas como "além do MVP".
- **Tecnologias** (Quadro 5.2) com as versões reais, e **hospedagem**: o contêiner único do `Dockerfile` e o `docker-compose.yml`. **Pergunta em aberto**: a hospedagem de produção continua indefinida no código; o padrão é descrever o compose e registrar a pendência.
- **API**: um quadro-resumo dos grupos de rotas, com as rotas do MVP (sem as de plataforma e MCP), extraído de `Esclari.Api.Tests/Retratos/rotas.txt`, e o hub de tempo real.
- **Segurança**: cookie de sessão, 2FA, limites por minuto, isolamento por instituição e conferência das respostas da IA.
- **Diagramas PlantUML**, todos com o PNG gerado em `docs/diagramas/`:
  - `arquitetura.puml`: revisado (componentes reais).
  - `implantacao.puml`: novo (diagrama de implantação com os contêineres `api`, `postgres`, `minio`, `mailpit`/SMTP e `docling`, e o navegador PWA).
  - `sequencia-login.puml`: revisado (CPF e senha, segunda etapa com TOTP, sessão).
  - `sequencia-conversa.puml`: reescrito como `sequencia-rag.puml`, novo, mostrando embedding, busca de 5 trechos no pgvector, prompt, provedor, conferência e as saídas `resposta`, `pergunta`, `sem_base` e `fora_do_escopo`. O `sequencia-conversa.puml` sai.
  - `sequencia-chamado.puml`: revisado (transferir, escolha do assunto e da matrícula, protocolo `ESC-`, entrada no fluxo).
  - `sequencia-atendimento.puml`: revisado (fila, assumir, responder com push, e-mail e tempo real, resolver).
  - `roteamento-por-fluxo.puml`: novo, diagrama de atividades da escolha do caminho, das etapas puladas, da subida por prazo e do fallback para "Não classificado" → Triagem.
- Os diagramas seguem o checklist de `docs-diagramas-uml` (D2), e os desvios do D7 são deste diagrama.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos:
  - `docs/05-arquitetura-da-solucao.md`, todas as seções exceto as de classes e modelos.
  - Os 7 `.puml` listados acima, com os PNG.
  - `sequencia-conversa.puml` e o PNG dele são removidos.
- Depende de `docs-requisitos-e-regras` (IDs de RNF citados) e de `docs-casos-de-uso` (as sequências citam UC).
- Fontes:
  - `Program.cs`, `Dockerfile`, `docker-compose.yml`, `*.csproj` e `web/package.json`.
  - `rotas.txt`, `Assistente/Respostas/*` e `Dados/Fluxos/RoteamentoDeFluxo.cs`.
  - A change `editor-de-fluxos-minimalista` (AD-099), em vez da spec `fluxos-de-atendimento`, que está desatualizada.
- Pronto quando:
  - Toda figura citada no capítulo tem `.puml` e PNG do mesmo nome.
  - As versões do quadro de tecnologias batem com os `csproj` e o `package.json`.
  - Nenhuma figura aponta para arquivo removido.

## Dimensões

- Validação e limites: limites por minuto e de tamanho no quadro de segurança.
- Falha parcial: filas de e-mail e push com tentativas; indexação de trechos com até 5 tentativas; a falha do provedor vira `sem_base` (sequência RAG).
- Duplicatas: transferência idempotente na sequência do chamado.
- Autorização: cookie, funções e filtro global por instituição na seção de segurança.
- Concorrência: versão do chamado (`xmin`) na sequência de atendimento.
- Ciclo de vida dos dados: bucket versionado e sem exclusão; lançamentos LTI apagados (citados como anexo).
- Dependência externa: OpenAI, SMTP, serviço de push e Docling opcional no diagrama de implantação.
- Transições de estado: as sequências citam o Quadro 2.6.
- Observabilidade: **pergunta em aberto**. O código não tem observabilidade além dos logs (está no "depois do piloto" do ROADMAP). O padrão é registrar como limitação.
