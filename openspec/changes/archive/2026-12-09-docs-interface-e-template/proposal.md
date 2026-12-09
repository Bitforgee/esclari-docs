# Proposal

## Why

O capítulo 04 mostra as telas do protótipo em Bootstrap, e o capítulo 06 descreve um template inspirado no GLPI. O produto real usa React com Tailwind e shadcn/ui, tem a marca Esclari ("Fio de procedência", paleta Tinta e Papel; AD-062 e AD-063), layout de celular com barra inferior e tutorial de primeiro acesso. Esta change refaz a parte de interface da documentação com capturas do sistema real.

## What Changes

- **Fluxo principal** (cap. 04) reescrito em passos:
  1. O aluno escolhe a instituição e entra.
  2. Conversa com o assistente.
  3. Fala com um atendente.
  4. Recebe o protocolo.
  5. O chamado entra no fluxo da categoria.
  6. A equipe atende e resolve.
  7. O aluno confirma ou rejeita.
  8. O chamado fecha.
  9. Os indicadores medem o resultado.
- **Diagrama**: `fluxo-principal.puml` revisado (raias Aluno, Esclari, Equipe e Gestor; a escolha do assunto e da matrícula; o aviso de liderança; a subida por prazo; a resolução automática) e o PNG gerado de novo.
- **Telas** (Figuras 4.x) substituídas por capturas do sistema rodando localmente (`docker compose`), uma por tela do MVP:
  - Escolher a instituição, login, primeiro acesso.
  - Assistente (resposta, "Falar com atendente", escolha do assunto), Minhas solicitações.
  - Fila, detalhe do chamado.
  - Artigos, documentos, usuários e tipos, matrículas, cadastros, editor de fluxos com "Testar".
  - Indicadores.
  - Versões de celular das telas do aluno.
- **Telas do protótipo**: saem do capítulo; um parágrafo cita o protótipo como etapa de validação, com o link do GitHub Pages.
- **Template** (cap. 06) reescrito: marca Esclari, tokens de cor e tipografia, temas claro e escuro, cor da instituição com contraste mínimo de 4,5:1, componentes shadcn usados, layout de painel com barra lateral, barra inferior abaixo de 768 px, tutorial guiado e acessibilidade (alvos de toque, foco).
- **Validação com o cliente**: continua pendente e registrada como pendente.
- Os diagramas seguem o checklist de `docs-diagramas-uml` (D2), e os desvios do D7 são deste diagrama.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos:
  - `docs/04-projeto-de-interface.md` e `docs/06-template-padrao-da-aplicacao.md`.
  - `src/diagramas/fluxo-principal.puml` e o PNG.
  - Capturas novas em `docs/imagens/` (ou na pasta de figuras que o `docs/README.md` define).
  - As capturas antigas do protótipo deixam de ser citadas. Não são apagadas antes de confirmar que nenhum outro capítulo as usa.
- Depende de `docs-casos-de-uso` (o fluxo cita UC) e de `docs-base-esclari` (nome).
- Fontes: `web/src/App.tsx`, `web/src/Autenticado.tsx`, os tokens de tema em `web/src`, `openspec/decisoes.md` (AD-062, AD-063, AD-097, AD-099) e a spec `tutorial-de-primeiro-acesso`.
- **Dados das capturas**: só dados fictícios (instituição `demo`, alunos inventados), sem CPF real nem nada de alunos reais. O CPF que aparecer na tela precisa ser fictício e válido só em formato.
- Pronto quando:
  - Toda figura citada existe.
  - Nenhuma captura mostra dado real.
  - `fluxo-principal.png` foi gerado de novo.
  - O capítulo 06 não cita mais GLPI nem Bootstrap como base visual.

## Dimensões

- Validação e limites: larguras de 360 a 1920 px e o ponto de quebra de 768 px.
- Falha parcial: n/a.
- Duplicatas: n/a.
- Autorização: o menu é filtrado por função (texto e captura de um atendente × gestor).
- Concorrência: n/a.
- Ciclo de vida dos dados: capturas antigas preservadas no git; protótipo como histórico.
- Dependência externa: para capturar é preciso subir o `docker compose` do repositório do código. **Pergunta em aberto**: as capturas do assistente precisam de uma chave de IA. O padrão assumido é usar a chave de desenvolvimento do grupo, sem registrá-la em lugar nenhum, e capturar com a base de conhecimento fictícia.
- Transições de estado: o fluxo principal mostra as transições do Quadro 2.6 em linguagem de usuário.
- Observabilidade: n/a.
