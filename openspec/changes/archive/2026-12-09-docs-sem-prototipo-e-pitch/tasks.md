# Tasks

Fonte: o `proposal.md` desta change. Escopo: só documentação; nenhum arquivo é apagado; `docs/requisitos-abnt-v1/`, `docs/relatorios-periodicos/`, `docs/pesquisas/` e `docs/acompanhamento/` ficam como estão (registro datado). O registro do apply é `registro-do-apply.md`. Nenhum commit nem push sem pedido do dono.

## 1. Levantamento

- [x] 1.1 Listar as menções ao protótipo fora de `src/prototipo/`, do arquivo e de `openspec/changes/archive`: `grep -rlniE 'protótipo|prototipo|bitforgee\.github\.io' --include=*.md --include=*.mjs --include=*.json --include=*.yml --include=*.puml .`. Verificar: a lista está no registro, por arquivo, com a contagem.

## 2. Capítulos 04 a 11 (agente A)

- [x] 2.1 Capítulos 04, 06 e 07: remover as seções "Protótipo (histórico)" e as frases e figuras que citam o link do GitHub Pages ou `src/prototipo/`; no 07, ajustar "Repositório" para dizer só onde ficam a documentação e o código. Verificar: `grep -niE 'protótipo|prototipo|bitforgee\.github\.io' docs/04-*.md docs/06-*.md docs/07-*.md` não acha link nem seção do protótipo (uma frase de contexto é aceita, se disser "versão antiga, fora do ar").
- [x] 2.2 Capítulo 05: tirar as linhas do protótipo do Quadro 5.2, as menções em "Arquitetura" e na "Hospedagem" (GitHub Pages e `deploy-pages.yml`), e ajustar o parágrafo do Quadro 5.2 e o de "Repositório". Verificar: `grep -n -iE 'protótipo|prototipo|github pages|deploy-pages' docs/05-*.md` não acha nada; os quadros seguem numerados em sequência.
- [x] 2.3 Capítulos 08 e 09: remover "Testes do protótipo (histórico)" (Quadros 8.13 e 8.14) e "Histórico do protótipo" (Quadros 9.3 em diante), e as frases das aberturas que os anunciam. Verificar: `grep -c -iE 'protótipo|prototipo' docs/08-*.md docs/09-*.md` dá 0; todo `Quadro 8.N` e `9.N` citado tem a linha de definição `Quadro N.M —`; nenhuma linha com `nome-antigo` ficou sem a marca (o check (b) passa).
- [x] 2.4 Capítulos 10 e 11: trocar "protótipo" por o Esclari, na instituição de demonstração (dados fictícios), nos testes de usabilidade; tirar o link. Verificar: `grep -n -iE 'protótipo|prototipo|bitforgee\.github\.io' docs/10-*.md docs/11-*.md` não acha nada; os "[a preencher pelo grupo]" seguem com dono.

## 3. Capítulos 01 a 03, README e AGENTS (agente B)

- [x] 3.1 Capítulos 01 e 02: ajustar a frase do RP3 e o passo do roadmap que pedem "publicar o protótipo navegável" (dizer que o protótipo foi uma versão antiga, substituída pelo produto), e a linha 119 do capítulo 02 que cita `src/prototipo/` (única edição permitida no capítulo 02, sem mudar requisito, regra, caso de uso nem quadro). Verificar: `git diff -U0 docs/02-*.md` mostra só essa linha; o check (d) passa.
- [x] 3.2 Capítulo 03: tirar as descrições de ferramentas do protótipo (GitHub Pages, workflow `deploy-pages.yml`, suítes de teste e servidor estático em Node), o `src/prototipo/` da lista de pastas e o escopo `prototipo`; manter só a frase de histórico e as linhas do cronograma de outubro. Verificar: `grep -n -iE 'protótipo|prototipo|github pages|deploy-pages' docs/03-*.md` só acha a frase de histórico e as linhas do cronograma.
- [x] 3.3 `README.md`, `docs/README.md`, `src/README.md`, `AGENTS.md`: tirar o "Acesso rápido (protótipo)", o link, a linha da tabela, os comandos de rodar o protótipo e a menção "publicado no GitHub Pages"; `src/README.md` fica só com as fontes dos diagramas; no `docs/README.md`, a linha de `figuras/` deixa de citar `figuras/telas/`. Os arquivos do protótipo não são apagados. Verificar: `grep -n -iE 'bitforgee\.github\.io|github pages' README.md docs/README.md src/README.md AGENTS.md` não acha nada.

## 4. Capítulo 12: slides do pitch

- [x] 4.1 Remover "Apresentação do protótipo inicial" e a linha "Demonstração do protótipo" do Quadro 12.1; acrescentar a seção "Slides do pitch" com `esclari-pitch.pdf` (pré-banca, novembro de 2026) e `pitch-esclari-v3.pdf` (versão de 09/12/2026), o que cada um cobre e a pendência do link; atualizar o Quadro 12.2 e o endereço da aplicação (segundo os slides: `esclari.com.br/univag`). Verificar: `grep -n -iE 'protótipo|prototipo' docs/12-*.md` não acha nada; os dois nomes de arquivo e o endereço aparecem; todo "[a preencher]" restante tem dono.
- [x] 4.2 Se o capítulo 05 disser que a hospedagem não está definida, atualizá-lo para citar o que os slides dizem, com a fonte. Verificar: `grep -n 'esclari.com.br' docs/05-*.md docs/12-*.md` mostra a fonte nas duas frases.

## 5. Conferência

- [x] 5.1 Referências cruzadas: todo "Quadro N.M" citado tem definição no capítulo, todo link relativo aponta para arquivo existente, e nenhum capítulo cita `figuras/telas`. Verificar: laço em `$CLAUDE_JOB_DIR/tmp` imprime `0` para quadros sem definição e `0` para links quebrados; a saída vai para o registro.
- [x] 5.2 Conferir o escopo: `git status --short` lista só `docs/*.md`, `README.md`, `src/README.md`, `AGENTS.md` e `openspec/`; nenhum arquivo apagado (`git status --short | grep '^ D'` vazio, fora a pasta da change); `docs/requisitos-abnt-v1`, `docs/relatorios-periodicos`, `docs/pesquisas`, `docs/acompanhamento` e `src/prototipo` sem alteração.
- [x] 5.3 Rodar `node .claude/scripts/check-docs.mjs`. Verificar: termina com `CHECK OK`, com a saída colada no registro.
