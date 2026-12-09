# Proposal

## Why

Os 22 casos de uso do capítulo 02 seguem o fluxo de outubro (desfechos escalada/recusada, regra de roteamento, perfis fixos) e citam IDs de requisito que a change `docs-requisitos-e-regras` renumera. Esta change reescreve os UC e o diagrama de casos de uso para que correspondam ao sistema construído, dentro do recorte de MVP.

## What Changes

- **Quadro de casos de uso** (hoje Quadro 2.12) refeito, com pacotes revistos:
  - **Acesso**: entrar com CPF e senha, primeiro acesso, ativar e desativar o 2FA, trocar a senha.
  - **Atendimento ao aluno**: conversar com o assistente; anexar arquivo; falar com atendente, com escolher o assunto e escolher a matrícula como extensões (só acontecem quando o assistente fica em dúvida ou o aluno tem mais de uma matrícula); atendimento direto como fluxo alternativo; acompanhar a solicitação; responder; confirmar ou rejeitar a resolução; cancelar.
  - **Atendimento pelos setores**: consultar a fila; assumir; responder ou registrar nota, com resposta pronta e anexo; aguardar o aluno; resolver; encaminhar; subir de etapa; reclassificar; marcar como duplicado; criar artigo a partir do chamado.
  - **Base de conhecimento**: cadastrar e editar artigo, ativar e arquivar, renovar a validade, cadastrar documento PDF.
  - **Administração**: cadastrar e editar usuário (com a redefinição da verificação em duas etapas), desativar usuário, gerenciar tipos de usuário, importar matrículas, gerenciar cadastros (setor, categoria, curso, respostas prontas), editar, testar e publicar fluxo, consultar indicadores, buscar e exportar chamados.
  - **Rotinas automáticas**: encerrar conversa abandonada, lembrar o aluno que está sendo aguardado, resolver sem resposta, fechar resolvido, subir por prazo, avisar atraso, avisar validade.
- **Especificações**: uma por UC, no formato atual (ator, pré-condição, fluxo principal, alternativos, exceções, requisitos e regras relacionados), citando os IDs novos. A pré-condição passa a citar a função exigida. Os UC usam IDs de três dígitos, uma centena por pacote (UC-1xx a UC-6xx), para que o ID novo se distinga do antigo (design D1 e D2).
- **Diagrama**: `src/diagramas/casos-de-uso.puml` reescrito com os atores Aluno, Atendente, Líder, Gestor, Sistema, Provedor de IA, SMTP e Web Push, e o PNG gerado de novo. Casos de uso "além do MVP" (operador, Moodle, MCP) não entram.
- **Mapa UC antigo → novo**, para que as citações a UC sejam trocadas nesta change. Em 09/12/2026 elas estão só no capítulo 05, no `README.md` e em quatro PlantUML (design D8).

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos: `docs/02-especificacao-do-projeto.md`, a partir do diagrama de casos de uso; `src/diagramas/casos-de-uso.puml` e o PNG; as citações a UC em `docs/05`, no `README.md` e em `fluxo-principal.puml`, `sequencia-atendimento.puml` e `sequencia-conversa.puml`, com os PNG; `.claude/scripts/check-docs.mjs` (etapa dos IDs passa a conferir os UC) e a linha do check no `AGENTS.md`.
- Depende de `docs-requisitos-e-regras`, porque os UC citam os IDs novos.
- Fontes: `web/src/App.tsx` (telas), `Esclari.Api.Tests/Retratos/rotas.txt` (ações disponíveis), a lista de tarefas agendadas e `openspec/decisoes.md`.
- Pronto quando:
  - Todo UC tem especificação.
  - Todo RF do MVP é coberto por pelo menos um UC.
  - Uma busca por IDs de UC antigos fora do cap. 02 e de `requisitos-abnt-v1/` não retorna nada, e o check dos IDs passa a conferir os UC.
  - O PNG foi gerado de novo.

## Dimensões

- Validação e limites: cobertos nos fluxos de exceção de cada UC (CSV inválido, anexo recusado, fluxo sem setor ao publicar).
- Falha parcial: UC de importação (tudo ou nada) e UC de conversa (o provedor de IA falha, a resposta é `sem_base`).
- Duplicatas: UC "marcar como duplicado" e transferência idempotente no UC "falar com atendente".
- Autorização: a pré-condição de cada UC cita a função exigida.
- Concorrência: exceção "o chamado mudou" nos UC de atendimento.
- Ciclo de vida dos dados: UC de validade e renovação do conhecimento.
- Dependência externa: os UC com Provedor de IA, SMTP e Web Push nomeiam o ator.
- Transições de estado: cada UC de atendimento cita a transição do Quadro 2.6.
- Observabilidade: n/a.
