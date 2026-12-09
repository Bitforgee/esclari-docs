# Proposal

## Why

O capítulo 05 descreve uma arquitetura proposta (PWA, API com Identity, PostgreSQL) que não define endpoints e tem hospedagem "a preencher". O sistema real usa fatias verticais com Mediator, PostgreSQL com pgvector, MinIO, SMTP com fila, SignalR, Web Push e OCR opcional, tudo em contêineres. Esta change reescreve a parte de arquitetura e comportamento do capítulo 05. O modelo de dados fica para `docs-modelo-de-dados`.

## What Changes

- **Arquitetura atual × proposta**: a seção "proposta" passa a ser a arquitetura implementada.
- **Visão em camadas e módulos**:
  - Front-end React + Vite + TypeScript, PWA com service worker próprio, servido pela própria API.
  - API ASP.NET Core .NET 10 com minimal APIs e fatias verticais (`Acesso`, `Administracao`, `Assistente`, `Chamados`, `Conhecimento`, `Indicadores`, `Instituicoes`), Mediator e domínio em `Dados/`.
  - PostgreSQL 18 + pgvector, MinIO, SMTP e Docling (opcional).
  - Ficam numa nota "além do MVP": `Plataforma`, `Mcp`, Moodle/LTI, a troca de provedor de IA por instituição e a aparência da instituição (D2 do `design.md`).
- **Tecnologias** (Quadro 5.2) com as versões lidas dos `csproj` e do `package.json`, e **hospedagem**: o `Dockerfile` (contêiner único da API com a SPA) e o `docker-compose.yml` como ambiente de desenvolvimento e demonstração. **Pergunta em aberto**: a hospedagem de produção continua indefinida no código; o padrão é descrever o compose e registrar a pendência.
- **API** (Quadro 5.3, seção nova "API e tempo real"): um quadro-resumo dos grupos de rotas do MVP, extraído de `Esclari.Api.Tests/Retratos/rotas.txt` (88 das 132 linhas; a regra de exclusão e a contagem estão no D2 do `design.md`), e o hub de tempo real.
- **Segurança** (Quadro 5.4, seção nova "Segurança"): cookie de sessão, senha, 2FA, limites por minuto, tamanho de anexos, isolamento por instituição, mascaramento antes do provedor e conferência das respostas da IA.
- **Numeração** (D3 do `design.md`): Figuras 5.1 a 5.7 antes de "Diagrama de classes" (a `docs-modelo-de-dados` passa a usar 5.8 a 5.16), e Quadros 5.3 e 5.4 depois de "Tecnologias". Até a outra change aplicar, só os números das legendas antigas das seções dela são trocados.
- **Diagramas PlantUML**, todos com o PNG gerado em `docs/diagramas/`:
  - `arquitetura.puml`: revisado e passa a ser diagrama de componentes (`cmp`), com interfaces fornecidas e requeridas; sem nós.
  - `implantacao.puml`: novo (diagrama de implantação, `dep`, com os contêineres `api`, `postgres`, `minio` e `docling`, o `mailpit` como nó de desenvolvimento, o navegador PWA e, fora do compose, o provedor de IA, o serviço Web Push e o SMTP).
  - `sequencia-login.puml`: revisado (instituição, CPF e senha, segunda etapa com TOTP, sessão; sai a escolha de perfil).
  - `sequencia-conversa.puml`: reescrito como `sequencia-rag.puml`, novo, mostrando embedding, busca de 5 trechos no pgvector, prompt, provedor, conferência e as cinco saídas `resposta`, `pergunta`, `transferir`, `sem_base` e `fora_do_escopo`. O `sequencia-conversa.puml` sai.
  - `sequencia-chamado.puml`: revisado (transferir, escolha do assunto e da matrícula, protocolo `ESC-`, entrada no fluxo).
  - `sequencia-atendimento.puml`: revisado (fila, assumir, responder com push, e-mail e tempo real, resolver).
  - `roteamento-por-fluxo.puml`: novo, diagrama de atividades da escolha do caminho, das etapas puladas, da subida por prazo e do fim do caminho (fluxo geral de "Não classificado" e, por último, o último setor do caminho padrão).
- As cinco sequências perdem o `autonumber`, e a linha "Numeração das mensagens… se mantida" do quadro de desvios do `docs/README.md` sai; a regra GE1 do README ganha o `dep` (implantação).
- Os diagramas seguem o checklist de `docs-diagramas-uml` (D2), e os desvios do D7 são deste diagrama.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos:
  - `docs/05-arquitetura-da-solucao.md`, todas as seções exceto as de classes e modelos e o Quadro 5.1 (que são da `docs-modelo-de-dados`; nelas só mudam os números das legendas).
  - `docs/README.md`: o quadro "Padrão dos diagramas" (regra GE1 com `dep`; fim da linha de numeração das mensagens). A linha dos modelos ER é da `docs-modelo-de-dados`.
  - Os 7 `.puml` listados acima, com os PNG.
  - `sequencia-conversa.puml` e o PNG dele são removidos.
- Depende de `docs-requisitos-e-regras` e de `docs-casos-de-uso` (IDs de RNF e UC citados; as duas já estão arquivadas). A `docs-modelo-de-dados` depende desta: a tarefa 1.1 dela só passa com esta arquivada, e N = 7 (D3).
- Fontes:
  - `Program.cs`, `Dockerfile`, `docker-compose.yml`, `*.csproj` e `web/package.json`, no commit `65fa99d` do produto.
  - `rotas.txt`, `Assistente/Respostas/*` e `Dados/Fluxos/RoteamentoDeFluxo.cs`.
  - A change `editor-de-fluxos-minimalista` (AD-099), em vez da spec `fluxos-de-atendimento`, que está desatualizada.
  - O `ROADMAP.md` do produto só como ponteiro: duas linhas dele (anexos em `bytea` e SignalR "rejeitado") contradizem o código e ficam registradas como divergência.
- Pronto quando:
  - Toda figura citada no capítulo tem `.puml` e PNG do mesmo nome.
  - As legendas de figuras e quadros do capítulo são estritamente crescentes, sem repetição (Figuras 5.1 a 5.7 desta change; Quadros 5.2 a 5.4).
  - As versões do quadro de tecnologias batem com os `csproj` e o `package.json`.
  - O quadro de rotas bate com o `rotas.txt` sob a regra do D2 (0 faltando, 0 sobrando).
  - Nenhuma figura das seções desta change, nem dos outros capítulos, aponta para arquivo removido. As únicas referências quebradas do capítulo 05 são as três da `docs-modelo-de-dados` (`classes.png`, `modelo-conceitual.png`, `modelo-logico.png`, já apagados por ela), listadas pelo nome e corrigidas na 6.1 dela.
  - Nenhuma frase do D9 do `design.md` sobrou no capítulo.

## Dimensões

- Validação e limites: limites por minuto (RNF-19) e de tipo e tamanho de anexo (RNF-11) no Quadro 5.4.
- Falha parcial: filas de e-mail e push com até 5 tentativas (RNF-09); a falha do provedor vira `sem_base` na sequência RAG (RNF-22); a indexação de trechos com até 5 tentativas só entra no texto depois da conferência da tarefa 1.3.
- Duplicatas: transferência idempotente na sequência do chamado (RF-307).
- Autorização: cookie e sessão (RNF-15, RNF-17), função e papel por chamado (RNF-13) e filtro global por instituição (RNF-21) na seção de segurança.
- Concorrência: versão do chamado (`xmin`) na sequência de atendimento (RNF-20).
- Ciclo de vida dos dados: histórico imutável e bucket versionado e sem exclusão (RNF-06); lançamentos LTI apagados (citados na nota "além do MVP").
- Dependência externa: provedor de IA (OpenAI por padrão, RNF-03), SMTP e serviço de push (RNF-09) e Docling opcional no diagrama de implantação.
- Transições de estado: as sequências citam as transições F1 a F13 do Quadro 2.6.
- Observabilidade: **pergunta em aberto**. O código não tem observabilidade além dos logs (está no "depois do piloto" do ROADMAP). O padrão é registrar como limitação (D7 do `design.md`).
