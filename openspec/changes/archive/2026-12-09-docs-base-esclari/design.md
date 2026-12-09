# Design

## Context

Motivação e recorte: ver `proposal.md`. Este design trata do "como" e corrige três pontos do proposal, conferidos no repositório em 07/12/2026:

- **Referência do código desatualizada.** O proposal fixa `D:\Repos\esclari` em `e8399d4`. O HEAD atual é `ed89170`, 4 commits depois. Esses commits registram o AD-100 (o "Testar" do editor de fluxos usa a versão do servidor), que não afeta nenhum texto desta change.
- **Alcance da troca de nome maior que o Impact.** "Univag One", "One" como produto e `ONE-n` aparecem também nos capítulos 02 a 09 e 12, em `docs/README.md`, `citation.cff`, `src/README.md` e em quatro fontes PlantUML: `contexto`, `casos-de-uso`, `fluxo-principal` e `sequencia-chamado`. O capítulo 11 não cita o nome.
- **Referências ao back-end que será removido.** `src/backend/`, `One.Api` e `One.slnx` aparecem em `AGENTS.md`, `README.md`, `src/README.md` e nos capítulos 03, 05, 07, 08 e 09.

Restrições que moldam a abordagem:

- `.claude/cctk.json` roda o check ao fim de **todo turno com edição**. Hoje ele roda `dotnet build` e `dotnet test` em `src/backend/`.
- O servidor PlantUML local (`http://localhost:8085`) responde **HTTP 400** com o cabeçalho `X-PlantUML-Diagram-Error` quando há erro de sintaxe e 200 quando a fonte é válida (testado em 07/12/2026).
- `docs/requisitos-abnt-v1/` não pode ser alterado. `AGENTS.md` tem alterações não commitadas, que são a versão que vale.

## Goals / Non-Goals

**Goals:**

- Trocar o nome e o protocolo em todo texto vivo do repositório, sem reescrever o conteúdo dos capítulos que as changes 2 a 8 vão refazer.
- Deixar um check que se possa rodar a cada turno, rápido quando nada relevante mudou, e que prove o critério de pronto do proposal.
- Remover `src/backend/` sem deixar link quebrado nem comando que não roda mais.

**Non-Goals:**

- Atualizar requisitos, casos de uso, arquitetura, modelo de dados ou testes para o comportamento do Esclari. Isso fica com as changes 2 a 7. Aqui, nesses capítulos, muda só o nome, o protocolo e o apontamento para o código.
- Refazer as capturas de tela do protótipo (`docs/figuras/telas/`). Elas mostram `ONE-1052` e continuam como registro histórico.
- Renomear arquivos históricos, como `docs/pesquisas/One_*.md`.

## Decisions

### D1. Referência do código: `ed89170`, não `e8399d4`

Na apply, a referência passa a ser o HEAD de `D:\Repos\esclari` naquele momento, conferido com `git -C D:\Repos\esclari log -1`. O hash vai para o glossário e para o quadro de recorte ("conferido no código em `<hash>`"). Hoje esse HEAD é `ed89170`. Se o HEAD tiver avançado e algum AD novo contradisser o quadro de recorte, a apply para e pergunta.

*Alternativa rejeitada*: manter `e8399d4`. Assim o documento nasceria citando um estado que o próprio código já superou.

### D2. Troca mecânica em todo texto vivo; o histórico fica marcado ou fica fora

Duas categorias:

1. **Texto vivo** (capítulos 00 a 13, `docs/README.md`, `README.md`, `citation.cff`, `src/README.md`, `AGENTS.md` e as fontes `.puml`). Recebe a troca: "Univag One (BitForge)" vira "Esclari (BitForge)", "o One" vira "o Esclari" e `ONE-n` vira `ESC-NNNNNN` (exemplo `ESC-000123`). Nos capítulos 00, 01 e 12 a troca vem com reescrita de texto. Nos demais, só o termo muda.
2. **Registro histórico.** São passagens que descrevem o que já aconteceu com o nome antigo: o nome do repositório `One` no capítulo 03, a execução de `dotnet test src/backend/One.slnx` no registro de testes (09), o título apresentado em aula no capítulo 12 e o texto alternativo das capturas do protótipo no capítulo 04. Entram também as linhas dos capítulos 07 e 10 que citam o protocolo `ONE-n` que o protótipo histórico mostra na tela. Essas linhas ficam como estão e recebem o marcador invisível `<!-- nome-antigo: histórico -->` no fim da linha. O check aceita a linha que tem esse marcador.

Pastas inteiras tratadas como histórico, fora da busca: `docs/requisitos-abnt-v1/`, `docs/pesquisas/`, `docs/relatorios-periodicos/`, `docs/acompanhamento/`, `presentation/`, `src/prototipo/` e `openspec/`. `.agents/` e `.claude/` (skills e o próprio script de check) também ficam fora: a palavra "One" aparece ali como inglês comum.

*Alternativas rejeitadas*: (a) trocar também os registros, o que falsificaria o histórico; (b) aceitar qualquer linha com a palavra "histórico", que deixaria passar "histórico do chamado"; (c) uma lista de arquivos e números de linha, que quebraria a cada edição.

### D3. Padrões da busca por nome antigo

O check procura, sem diferenciar caixa onde indicado:

- `Univag One` (sem diferenciar caixa);
- `ONE-[0-9n]` (protocolo);
- `One\.(Api|slnx)` e `src/backend` (back-end removido);
- `\b(o|do|no|ao|pelo|com o)\s+One\b` (com "One" em maiúscula) e `^#.*\bOne\b` (título Markdown), para pegar o nome do produto sem pegar inglês.

Os padrões ficam numa lista no topo do script, para a change 8 poder estender.

### D4. O check vira um script Node em `.claude/scripts/check-docs.mjs`

`cctk.json` passa a ter `{ "check": "node .claude/scripts/check-docs.mjs" }`. O Node já é pré-requisito do protótipo. Um script é mais fácil de ler e de testar do que uma linha de shell com três partes. O script roda três etapas, todas sem rede externa:

- **(a) Diagramas.** Lista os `.puml` de `src/diagramas/` alterados ou novos em relação ao `HEAD` (`git diff --name-only HEAD` mais `git ls-files --others --exclude-standard`). Envia cada um para `POST http://localhost:8085/png` com `charset=utf-8`. Falha se a resposta não for 200 e mostra `X-PlantUML-Diagram-Error` e `-Error-Line`. Falha também se o PNG de mesmo nome em `docs/diagramas/` não estiver entre os arquivos alterados, porque isso indica um `.puml` editado sem gerar a imagem de novo. Falha ainda se um `.puml` apagado deixar para trás o PNG de mesmo nome. Com o servidor fora do ar e algum `.puml` alterado, o check **falha** com a mensagem "suba o PlantUML local (porta 8085)", sem pular a etapa em silêncio. Sem `.puml` alterado, a etapa não faz nada.
- **(b) Nome antigo.** Lê os arquivos versionados e os novos (`git ls-files -co --exclude-standard`), ignora binários e as pastas de D2, aplica os padrões de D3 e aceita as linhas com o marcador. Imprime `arquivo:linha: trecho` de cada ocorrência e falha se houver alguma.
- **(c) Protótipo.** Só roda quando o diff toca `src/prototipo/`. Sobe `static-server.mjs` na porta 4178, roda `run-headless.mjs` e `smoke-app.mjs`, e derruba o servidor no `finally`.

Saída final: `CHECK OK` ou `CHECK FALHOU (<etapas>)`, com código de saída diferente de zero em caso de falha.

*Alternativa rejeitada*: rodar o PlantUML em todos os 13 `.puml` a cada turno. Seria mais lento e exigiria o Docker de pé até num turno que só edita texto.

### D5. Ordem da apply por causa do check a cada turno

Trocar o check cedo demais faz a etapa (b) falhar em todo turno, até a troca de nome terminar. Remover o back-end antes de trocar o check quebra o `dotnet build`. Por isso:

1. Primeiro o texto: glossário, contexto, troca de nome nos capítulos, referências ao back-end e diagramas. Durante essa fase, o check antigo (dotnet) continua passando, porque o back-end ainda existe.
2. Por último, num único turno: criar o script, trocar `cctk.json`, remover `src/backend/` e atualizar a tabela de Comandos do `AGENTS.md`. Em seguida, rodar `node .claude/scripts/check-docs.mjs` uma vez e mostrar a saída.

### D6. O que substitui as referências ao back-end

- Capítulos 05, 07 e 08: o parágrafo ou a linha que descreve `One.Api` e seus 4 testes vira uma frase curta: "O código do produto (API e front-end) fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari)." Os quadros de teste do back-end saem do capítulo 08, e o capítulo 07 perde os comandos `dotnet` e o plano de outubro da primeira fatia vertical, que continua em `docs/pesquisas/roadmap.md`. O conteúdo novo vem nas changes 4 e 6.
- Capítulo 03: a frase sobre `src/backend/` passa a dizer que o código saiu deste repositório e vive em `Bitforgee/Esclari`. O nome antigo do repositório (`One`) fica com o marcador.
- Capítulo 09 e "Histórico de versões" de `src/README.md`: são registros e ficam, com o marcador.
- `README.md` e `src/README.md`: a linha do back-end aponta para o repositório do código, e os comandos `dotnet` saem.
- `src/frontend/README.md` sai do repositório, com a linha dele em `src/README.md`, porque o front-end também vive em `Bitforgee/Esclari` (decidido pelo dono depois da verificação).

### D7. Quadro de recorte e perguntas em aberto

O quadro do proposal entra no capítulo 01 como "Quadro 1.x – Recorte do MVP", com a coluna de classificação e a fonte, ou seja, o AD ou a spec do código que justifica cada linha. As três perguntas em aberto do proposal (liderança no MVP, Web Push contra o RNF-09 e o documento em `D:\One\One`) seguem com o padrão assumido e aparecem num bloco "Decisões pendentes" logo depois do quadro. Assim, as changes seguintes acham o padrão e quem revisa vê o que falta decidir.

## Risks / Trade-offs

- [O marcador `<!-- nome-antigo: histórico -->` pode virar uma forma de silenciar o check] → Só registros (o que já aconteceu), textos alternativos de capturas antigas e descrições do que o protótipo histórico mostra na tela podem recebê-lo. A tarefa final lista toda linha marcada para a revisão.
- [O padrão `\bOne\b` em título pode pegar inglês num capítulo futuro] → Os capítulos são em pt-BR. Se acontecer, o padrão é ajustado no script, não com o marcador.
- [Com o PlantUML fora do ar, o turno falha] → É a intenção (D4a). A mensagem diz como subir o servidor, e só falha quando há `.puml` alterado.
- [A etapa (c) depende de Chrome ou Edge e fica lenta] → Ela só roda quando `src/prototipo/` muda. Depois desta change, isso deve ser raro, porque o protótipo é histórico.
- [Capítulos 02 a 09 ficam com o nome novo e o conteúdo antigo até as changes 2 a 7] → É aceito: é a ordem planejada das oito changes. O quadro de recorte deixa claro o que vai mudar.

## Migration Plan

Uma change, um commit (`docs: rename the product to Esclari and move the code reference out`). O `.claude/cctk.json` e o `.claude/scripts/check-docs.mjs` passam a ser versionados nesse commit. Por isso, `git revert` dele traz `src/backend/` de volta e **remove** os dois arquivos: o repositório fica sem check, e não com o check antigo. Para voltar a rodar o `dotnet`, recrie o `.claude/cctk.json` com este conteúdo:

```json
{ "check": "dotnet build src/backend/One.slnx -warnaserror -v q -nologo && dotnet test src/backend/One.slnx --no-build -v q --nologo" }
```

O mesmo revert devolve o `AGENTS.md` à última versão commitada, anterior também às alterações que já estavam pendentes antes desta change. Nada é publicado, e o push depende do "ok" do dono.
