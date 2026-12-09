# Proposal

## Why

Os capítulos 07, 08 e 09 mapeiam e testam o protótipo em JS puro e o esqueleto de API (só `/health`). O sistema real tem cerca de 130 rotas, testes de integração xUnit, testes de interface no `web/` (unitários e e2e) e retratos que conferem as rotas. A documentação de funcionalidades e testes precisa descrever o que foi entregue e como foi verificado.

## What Changes

- **Cap. 07, Programação de funcionalidades**:
  - Quadro funcionalidade × RF × tela × rota, com as funcionalidades do MVP.
  - Lacunas reais, tiradas das pendências do ROADMAP do código: ensaio com a chave real, carga da UNIVAG, hospedagem.
  - Instruções de acesso: `docker compose up`, comandos de terminal para criar instituição e carga, usuário de demonstração fictício.
  - O protótipo passa a ser uma seção histórica curta.
- **Cap. 08, Plano de testes de software**:
  - Estratégia real em quatro frentes:
    - testes de integração da API, com o banco em contêiner;
    - testes do front-end (unitários e e2e);
    - retrato de rotas e testes de nome do produto;
    - limites de qualidade no build (CA1502, complexidade).
  - Rastreabilidade teste × RF/UC por amostragem de grupos de teste.
  - Testes planejados que faltam: ensaio de ponta a ponta com IA real e taxa de "não encontrei".
- **Cap. 09, Registro de testes**:
  - Nova execução da suíte do repositório do código, com data, commit, comando e resultado (total, passou, falhou).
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
- Execução necessária: rodar a suíte em `D:\Repos\esclari` para registrar o resultado. É só leitura daquele repositório; nada é alterado lá. Os comandos vêm do `AGENTS.md` e do `README.md` do código.
- Fontes: `Esclari.Api.Tests/**`, `Retratos/rotas.txt`, `web/` (configurações de teste), `ROADMAP.md` (só as pendências, conferidas com as changes arquivadas depois de 18/11) e `openspec/changes/archive/*/` (verificações).
- Pronto quando:
  - O cap. 09 traz o comando, a data, o commit e a saída resumida de uma execução real.
  - Todo RF do MVP aparece em pelo menos uma linha da rastreabilidade, ou está marcado como "sem teste automatizado".

## Dimensões

- Validação e limites: os casos de teste de limites (anexos, CSV, limites por minuto) aparecem na rastreabilidade.
- Falha parcial: casos de importação tudo ou nada e de falha do provedor de IA.
- Duplicatas: casos de transferência idempotente e de duplicado.
- Autorização: casos 403 e 404 por papel e função.
- Concorrência: caso de conflito de versão do chamado.
- Ciclo de vida dos dados: casos de validade e arquivamento.
- Dependência externa: os testes com provedor de IA simulado são distinguidos do ensaio real pendente. **Pergunta em aberto**: registrar o ensaio real antes da entrega? O padrão é deixá-lo como "planejado".
- Transições de estado: os casos da matriz de permissões por estado.
- Observabilidade: n/a.
