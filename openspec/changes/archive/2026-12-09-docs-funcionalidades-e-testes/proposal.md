# Proposal

## Why

Os capítulos 07, 08 e 09 mapeiam e testam o protótipo em JS puro e o esqueleto de API (só `/health`). O sistema real tem 132 rotas registradas (130 da aplicação e 2 de reserva), testes de integração xUnit, testes de interface no `web/` (unitários e e2e) e retratos que conferem as rotas. A documentação de funcionalidades e testes precisa descrever o que foi entregue e como foi verificado.

## What Changes

- **Cap. 07, Programação de funcionalidades**:
  - Quadro funcionalidade × RF × tela × rota, com as funcionalidades do MVP.
  - Lacunas reais, tiradas das pendências do ROADMAP do código (parado em 18/11) e conferidas com o que o repositório registrou depois: ensaio com a chave real e taxa de "não encontrei", carga da UNIVAG e hospedagem. A que não tem registro de conclusão fica como "sem registro", e não como "feita" nem como "falta" (D6).
  - Instruções de acesso: `docker compose up`, comandos de terminal para criar instituição e carga, usuário de demonstração fictício.
  - O protótipo passa a ser uma seção histórica curta.
- **Cap. 08, Plano de testes de software**:
  - Estratégia real em quatro frentes:
    - testes de integração da API, com o banco em contêiner;
    - testes do front-end (unitários e e2e);
    - retrato de rotas e testes de nome do produto;
    - limite de complexidade no build (CA1502, AD-018). É o único portão de qualidade ativo: `crapper` e `dryer` saíram do projeto (AD-096) e o `mutator` está suspenso (AD-025); o capítulo diz isso.
  - Rastreabilidade dos 63 RF (não por amostragem): cada RF liga aos grupos de teste (classe ou arquivo) que o exercitam, a partir de `docs-requisitos-e-regras/evidencias.md` e conferida no commit fixado (D4).
  - Testes planejados que faltam: ensaio de ponta a ponta com IA real e taxa de "não encontrei".
- **Cap. 09, Registro de testes**:
  - Nova execução, neste computador, da suíte .NET e da suíte Vitest do repositório do código, com data, commit, comando e resultado (total, passou, falhou, código de saída). O e2e não é reexecutado: entra como "última execução registrada", com a data e o commit da change que o rodou (D3).
  - Defeitos relevantes registrados nas changes verificadas, como as 4 passadas da `editor-de-fluxos-minimalista`.
  - Os registros do protótipo, de 20/10/2026, ficam como histórico.
- Nenhum diagrama novo.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos: `docs/07-programacao-de-funcionalidades.md`, `docs/08-plano-de-testes-de-software.md` e `docs/09-registro-de-testes-de-software.md`.
- Depende de `docs-casos-de-uso` (rastreabilidade) e de `docs-arquitetura-e-implantacao` (rotas e stack).
- Execução necessária: rodar `dotnet build`, `dotnet test` e `npm --prefix web test` em `D:\Repos\esclari` para registrar o resultado. Nenhum arquivo rastreado é alterado lá (prova: `git status --short` igual antes e depois); os comandos vêm do `AGENTS.md` e do `README.md` do código. Sem `npm ci`, sem `docker compose up --build` e sem comando que use a chave real da IA (D3).
- Fontes: `Esclari.Api.Tests/**`, `Retratos/rotas.txt`, `web/` (configurações de teste), `ROADMAP.md` (só as pendências, conferidas com as changes arquivadas depois de 18/11) e `openspec/changes/archive/*/` (verificações).
- Pronto quando:
  - O cap. 09 traz o comando, a data, o commit e a saída resumida de uma execução real, com falha registrada como falha, se houver.
  - Todo RF do MVP aparece em pelo menos uma linha da rastreabilidade, ou está marcado como "sem teste automatizado"; todo teste citado existe no commit fixado.
  - `node .claude/scripts/check-docs.mjs` termina com `CHECK OK`.

## Dimensões

Cada linha aponta para o "Quadro de casos de borda" do cap. 08 (D4 do `design.md`), conferido por script contra o commit fixado.

- Validação e limites: os casos de teste de limites (anexos, CSV, limites por minuto) entram no quadro de casos de borda.
- Falha parcial: casos de importação tudo ou nada e de falha do provedor de IA, no mesmo quadro.
- Duplicatas: casos de transferência idempotente e de duplicado, no mesmo quadro.
- Autorização: casos 403 e 404 por papel e função, no mesmo quadro.
- Concorrência: caso de conflito de versão do chamado (RNF-20), no mesmo quadro.
- Ciclo de vida dos dados: casos de validade e arquivamento, no mesmo quadro.
- Dependência externa: os testes com provedor de IA simulado são distinguidos do ensaio real pendente (D2 e D6). **Pergunta em aberto**: registrar o ensaio real antes da entrega? O padrão é deixá-lo como "planejado".
- Transições de estado: os casos da matriz de permissões por estado (Quadros 2.6 e 2.10), no mesmo quadro.
- Observabilidade: n/a - a change só edita documentação e não cria log, métrica nem alerta.
