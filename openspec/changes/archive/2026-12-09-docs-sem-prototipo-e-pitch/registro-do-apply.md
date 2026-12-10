# Registro do apply

Data: 09/12/2026. Código do produto não tocado. Nenhum arquivo apagado.

## Levantamento (tarefa 1.1)

Menções ao protótipo antes da change, fora de `src/prototipo/`, do arquivo de changes e de `docs/requisitos-abnt-v1/` (`grep -rlniE 'protótipo|prototipo|bitforgee\.github\.io' --include=*.md --include=*.mjs --include=*.json --include=*.yml --include=*.puml .`):

| Arquivo | Menções |
|---|---|
| `docs/09-registro-de-testes-de-software.md` | 21 |
| `docs/08-plano-de-testes-de-software.md` | 20 |
| `src/README.md` | 17 |
| `docs/03-metodologia.md` | 12 |
| `docs/relatorios-periodicos/rp3.md` | 11 (registro datado, fica) |
| `docs/05-arquitetura-da-solucao.md` | 11 |
| `docs/pesquisas/roadmap.md` | 8 (cópia sem alteração, fica) |
| `.claude/scripts/check-docs.mjs` | 7 (a etapa (c) segue valendo, a pasta continua) |
| `docs/pesquisas/One_Caminho_Para_Criar_Um_Bom_Produto.md` | 6 (fica) |
| `README.md` | 6 |
| `AGENTS.md` | 5 |
| `docs/README.md` | 4 |
| `docs/12-apresentacao-do-projeto.md` | 4 |
| `docs/10-plano-de-testes-de-usabilidade.md` | 3 |
| `docs/07-programacao-de-funcionalidades.md` | 3 |
| `docs/04-projeto-de-interface.md` | 3 |
| `docs/06-template-padrao-da-aplicacao.md` | 2 |
| `docs/01-documentacao-de-contexto.md` | 2 |
| `presentation/README.md` | 1 (índice das apresentações, fica) |
| `docs/acompanhamento/feedback-cliente.md` | 1 (fica) |
| `docs/11-registro-de-testes-de-usabilidade.md` | 1 |
| `docs/02-especificacao-do-projeto.md` | 1 |

## Slides do pitch (Drive, só leitura)

Busca `title contains 'esclari-pitch' or title contains 'pitch-esclari-v3'` no Drive do dono. A pasta "0 Inbox" tem `pitch-esclari-v3.pdf` (criado em 09/12/2026, acesso privado), `esclari-pitch.pdf` (25/11/2026, acesso por link) e duas cópias intermediárias de `pitch-esclari.pdf` (09/12/2026), que o dono não citou e que ficaram de fora. Os dois arquivos citados foram lidos como texto com o conector; os PDFs não foram baixados nem copiados (4,8 MB e 1 MB; o conector devolve só texto ou base64). Nada foi compartilhado nem alterado no Drive.

Pontos dos slides que a documentação registra como afirmação dos slides, sem verificação:
- `pitch-esclari-v3.pdf`: "A Univag é a primeira, no ar em esclari.com.br/univag". Nenhum acesso a produção foi feito para conferir (regra do `AGENTS.md`).
- `pitch-esclari-v3.pdf`: "Mais de 3.300 testes automatizados na API e na interface". Não foi copiado para a documentação; o capítulo 09 traz a contagem do commit fixado e deve prevalecer.

## Agente B (caps. 01 a 03, README, AGENTS)

Tarefas 3.1, 3.2 e 3.3. Atenção na 3.2: o "Verificar:" não passa ao pé da letra, porque a grep do capítulo 03 acha também a linha 73 (Fase 2 do Quadro 3.3, "com um protótipo navegável"), deixada de propósito; a decisão é do dono (pergunta 3). Escopo: `docs/01`, `docs/02` (só a linha 119), `docs/03`, `README.md`, `docs/README.md`, `src/README.md`, `AGENTS.md`. Nenhum arquivo apagado, nenhum commit, nenhum push. `src/prototipo/`, `docs/figuras/`, `presentation/` e as pastas de registro datado não foram tocados.

### O que saiu, por arquivo

- `docs/01-documentacao-de-contexto.md`
  - Linha 9 (RP3): o texto "Ele serve de base para o protótipo, para a implementação e..." virou "O protótipo foi uma versão antiga, substituída pelo produto; o fluxo principal e as telas do Esclari estão no capítulo Projeto de interface. Este texto serve de base para a implementação e para a avaliação do piloto." A parte "que pede a documentação dos requisitos com diagramas, o protótipo e o retorno do cliente" ficou, porque descreve o que o RP3 pedia.
  - Objetivo específico 3 (roadmap): "Prototipar o fluxo principal e publicar o protótipo navegável" virou "Descrever o fluxo principal e as telas do produto (Projeto de interface). O protótipo visual que o grupo fez antes foi uma versão antiga, substituída pelo produto."
- `docs/02-especificacao-do-projeto.md`: só a linha 119; saiu "O protótipo em `src/prototipo/`, " e a frase passou a começar por "As pesquisas e os relatórios guardam a numeração da época...".
- `docs/03-metodologia.md`
  - Linha 12: "o protótipo entrou na versão publicada (...) e aquele repositório continua publicando o site do protótipo" virou a frase de histórico: a primeira versão do grupo foi um protótipo visual navegável, entrou neste repositório pela versão que estava publicada (commit `e10c6d3`), o produto o substituiu e o site dele está fora do ar. A marca `nome-antigo: histórico` ficou na linha.
  - Linha 14: `src/prototipo/` saiu da lista de pastas do repositório.
  - Quadro 3.1: o escopo `prototipo` saiu da mensagem de commit.
  - Linha 117 (check): "se o protótipo passa nos testes quando muda" virou "se o protótipo antigo passa nos testes quando muda". Continua verdadeira: o `check-docs.mjs` tem 5 etapas ((a) diagramas, (b) nome antigo, (c) protótipo se mudar, (d) IDs, (e) UML) e a (c) segue testando a pasta enquanto ela existir.
  - Quadro 3.6: saiu a linha "GitHub Actions e GitHub Pages" (workflow `deploy-pages.yml`); "Node.js e Google Chrome" virou "Node.js | Roda o check desta documentação (`.claude/scripts/check-docs.mjs`)" (sem servidor estático, suítes e Chrome); na Fonte do quadro, "nos READMEs dos repositórios `prototipo-v1-one` e `One`" virou "no README do repositório `One`", porque a linha que usava o README do `prototipo-v1-one` saiu.
- `README.md` (CRLF preservado): saíram a linha "Protótipo" da tabela "Situação do projeto" (link do GitHub Pages, pasta e contagens de 67/20/20 testes), o bloco "Acesso rápido (protótipo)" e "Execução local" (URL, ambiente, comando do servidor estático) e, no fim, "Protótipo e fontes dos diagramas" virou "Fontes dos diagramas". No lugar do bloco, um parágrafo só com dois ponteiros: o README de `Bitforgee/Esclari` (instalação, execução e teste do produto) e `src/README.md` (fontes dos diagramas e como gerar as imagens), para a seção "Instruções de Instalação, Execução e Acesso" do modelo não ficar vazia.
- `docs/README.md`: "o protótipo e as fontes dos diagramas" virou "as fontes dos diagramas" (parágrafo de abertura); a linha de `figuras/` e a legenda da lista de capturas deixaram de citar `figuras/telas/`. Lista dos 29 diagramas, das 42 capturas e instruções do PlantUML local: intactas.
- `src/README.md`: saíram a linha do protótipo da tabela, a seção "Pré-requisitos" (só valia para o protótipo) e a seção "Protótipo" inteira (link do GitHub Pages, comandos, contagens de testes). Ficaram a tabela com `Bitforgee/Esclari` e `src/diagramas/` ("29 diagramas") e "Código do produto". Acrescentei uma seção "Diagramas" de 3 linhas com o comando `curl` que gera o PNG (o mesmo do `AGENTS.md` e do `docs/README.md`), porque a tarefa descreve o arquivo como "fontes dos diagramas e como gerar os PNG" e o arquivo não tinha essa instrução. No "Histórico de versões": 0.1.0 "publicado no GitHub Pages" virou "a primeira versão do grupo (hoje fora do ar, substituída pelo produto)"; 0.3.0 "a versão publicada" virou "a versão que estava publicada".
- `AGENTS.md`: a linha do protótipo virou "Protótipo antigo, fora do ar, sem manutenção: `src/prototipo/`" (sem Bootstrap e sem GitHub Pages); a linha de comandos virou "Protótipo antigo (só se alterar `src/prototipo/`)", com o mesmo comando, porque a etapa (c) do check o usa; a frase "Os demais testes do protótipo estão em `src/README.md`" foi apagada (o `src/README.md` não os lista mais, e redirecioná-la acrescentaria uma instrução de execução). O escopo de commit `prototipo` ficou, porque o `AGENTS.md` só devia perder a menção ao GitHub Pages e o protótipo como algo vigente.

### Comandos e saídas

3.1: `git diff -U0 docs/02-*.md | grep -E '^@@'`
```
@@ -119 +119 @@ Fonte: elaborado pelos autores com base na especificação de regras de negócio
```
Um único hunk de uma linha. O check (d) passou (saída do check abaixo).

3.2: `grep -n -iE 'protótipo|prototipo|github pages|deploy-pages' docs/03-*.md` acha só as linhas 9, 12, 18 (história dos repositórios e a frase de histórico), 73 (Fase 2 do roadmap), 117 (frase do check) e 157 e 158 (cronograma de outubro). Nenhuma menção a GitHub Pages, `deploy-pages` nem `src/prototipo/`.

3.3: `grep -n -iE 'bitforgee\.github\.io|github pages' README.md docs/README.md src/README.md AGENTS.md` não acha nada (saída vazia, exit 1). `grep -n 'figuras/telas'` nos mesmos arquivos e nos caps. 01 a 03: vazio.
`grep -rniE 'bitforgee\.github\.io|prototipo-v1-one'` nos arquivos do escopo: só `docs/03-metodologia.md` linhas 9, 12 e 18 (histórico de repositórios) e `src/README.md` linha 30 (Histórico de versões 0.3.0).

Laço de links e quadros (script em `$CLAUDE_JOB_DIR/tmp/confere-links.mjs`, fora do repositório), sobre os 7 arquivos do escopo:
```
links quebrados: 0
quadros sem definição: 0
```

`node .claude/scripts/check-docs.mjs` (com as edições do agente A e do dono no working tree):
```
(a) diagramas alterados: 0
(b) nome antigo: 0 ocorrência(s) em 138 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 49 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 0 diagrama(s) de classes alterado(s)
CHECK OK
```

### O que ficou de propósito

- `docs/03-metodologia.md` linhas 9, 12 e 18: nomes e história dos repositórios `prototipo-v1-one` e `One` (fatos de 2026, o proposal os permite).
- `docs/03-metodologia.md` linha 73 (Quadro 3.3, Fase 2): "com um protótipo navegável" e "protótipo testado e ajustado" descrevem a fase como o roadmap (`pesquisas/roadmap.md`, cópia sem alteração) a define; não prometem protótipo publicado. Não alterei, para o quadro continuar fiel ao roadmap. Se o dono preferir, a mudança é uma linha.
- `docs/03-metodologia.md` linhas 157 e 158 (cronograma de outubro): são entregas do calendário do PEI IV; a 158 diz que os slides de 14/10 estão em `presentation/`, o que continua verdadeiro porque a pasta não foi apagada.
- `docs/README.md` linha de `pesquisas/`: "copiados sem alteração do repositório do protótipo" (origem das cópias, fato histórico).
- `docs/01` linha 9: "que pede ... o protótipo e o retorno do cliente" (o que o RP3 pedia).
- `src/README.md` "Histórico de versões" (0.1.0 e 0.3.0): registro de versões do repositório; a 0.3.0 ainda cita `src/prototipo/`, que existe.
- `presentation/README.md` e `src/prototipo/` não foram tocados.

### Perguntas

1. O Quadro 3.1 (cap. 03) não lista mais o escopo `prototipo` (o pedido mandava tirá-lo), mas o `AGENTS.md`, que é a fonte citada do quadro, ainda lista. Alinhar como: tirar do `AGENTS.md` também, ou devolver ao quadro?
2. A linha "Produto" da tabela de situação do `README.md` ainda diz "onde a aplicação roda e o endereço dela: [a preencher — grupo]". O capítulo 12 (tarefa 4.1) vai trazer `esclari.com.br/univag` segundo os slides. Quem atualiza essa linha do `README.md` depois, para os dois ficarem iguais? Não toquei, porque a tarefa 3.3 só manda remover.
3. O Quadro 3.3, linha da Fase 2 (item "ficou de propósito" acima): manter como no roadmap ou tirar "protótipo navegável"?

## Agente A (caps. 04 a 11)

Tarefas 2.1, 2.2, 2.3 e 2.4. Escopo: `docs/04` a `docs/11`. Nenhum arquivo apagado, nenhum commit, nenhum push. `docs/01` a `03`, `docs/12`, README, `AGENTS.md`, `src/prototipo/`, `docs/figuras/`, `presentation/`, `docs/requisitos-abnt-v1/`, `docs/relatorios-periodicos/`, `docs/pesquisas/` e `docs/acompanhamento/` não foram tocados. Os capítulos 05, 10 e 11 estão em CRLF e continuam em CRLF; os demais estão em LF e continuam em LF. Nenhuma frase de contexto sobre o protótipo foi mantida (a opção "prefira não ter nenhuma").

### O que saiu, por capítulo

- `docs/04-projeto-de-interface.md`: a seção "Protótipo (histórico)" inteira (link do GitHub Pages, link para `src/prototipo/`, commit `e10c6d3`). Em "Validação com o cliente", "a apresentação do protótipo nem do produto à coordenação" virou "a apresentação do Esclari à coordenação". Quadro 4.1 e Figuras 4.1 a 4.33 intactos.
- `docs/05-arquitetura-da-solucao.md`:
  - Arquitetura: saiu a frase "O protótipo visual (capítulo 4, código em `src/prototipo/`) não segue esta arquitetura...". Ficou só a frase do repositório do código.
  - Quadro 5.2: saíram as 4 linhas "Protótipo visual" e a linha "Testes do protótipo"; o parágrafo de abertura passou a dizer "as tecnologias do produto implementado e as ferramentas de documentação". A linha "Versionamento e publicação | Git, GitHub, GitHub Actions e GitHub Pages | ... e publicação do protótipo" virou "Versionamento | Git e GitHub | Repositórios públicos (RNF-10)". A linha "Ambiente de desenvolvimento | Kiro IDE | Desenvolvimento do protótipo visual" saiu.
  - Hospedagem: os dois parágrafos do protótipo (GitHub Pages, `deploy-pages.yml`, repositório `prototipo-v1-one`) viraram uma frase: "O código do produto (API e front-end) fica no repositório Bitforgee/Esclari, e este repositório guarda a documentação (RNF-10)."
- `docs/06-template-padrao-da-aplicacao.md`: a seção "Protótipo (histórico)" inteira (a que remetia ao capítulo 4 como "etapa histórica").
- `docs/07-programacao-de-funcionalidades.md`: a seção "Protótipo (histórico)" inteira (inclui a frase sobre a triagem no protótipo, as contagens 67/20/20 e a remissão a `src/README.md`). "Repositório" passou a dizer "A documentação fica neste repositório, e o código do produto (API e front-end) fica em Bitforgee/Esclari".
- `docs/08-plano-de-testes-de-software.md`: a seção "Testes do protótipo (histórico)" inteira (Quadros 8.13 e 8.14, os limites da cobertura, os comandos e o aviso sobre a suíte ponta a ponta) e a última frase da abertura. O capítulo termina na linha "Casos de teste complementares ...: [a preencher pelo grupo]". Quadros 8.1 a 8.12 em sequência.
- `docs/09-registro-de-testes-de-software.md`: a seção "Histórico do protótipo" inteira e a última frase da abertura. **Atenção: a seção não era só do protótipo.** Ela trazia também os resultados do esqueleto de API (Quadro 9.4, casos CT-01 a CT-04, o parágrafo "Back-end" do relatório), o defeito D1 (Quadro 9.5) e a reexecução de 20/10 (Quadro 9.6). Tudo saiu, porque a regra era "Quadros 9.3 em diante e o relatório do protótipo". O capítulo fica com os Quadros 9.1 e 9.2.
- `docs/10-plano-de-testes-de-usabilidade.md` e `docs/11-registro-de-testes-de-usabilidade.md`: ver as decisões abaixo.

### Decisões que vão além de trocar a palavra (capítulo 10)

1. "Perfil no protótipo" virou "Perfil no Esclari" (Quadro 10.1) e "Administrador" virou "Gestor" no Quadro 10.1 e nos Quadros 10.5 e 10.6, porque os tipos de partida do Esclari são Aluno, Atendente e Gestor (BR-A2), e o capítulo 04 usa "gestor".
2. C2 (Quadro 10.3): "protocolo no formato ONE-n" virou "ESC-NNNNNN" (RF-306). A marca `nome-antigo: histórico` saiu da linha, porque ela não tem mais o nome antigo.
3. C4 (Quadro 10.5): "deixe-o disponível para os alunos" virou "disponível para o assistente usar" (o capítulo 04 diz que o aluno nunca vê o artigo), e "cria o artigo e o publica / situação publicado" virou "cria o artigo e o ativa / situação ativo (RF-602)". O Objetivo ("cria e publica") e os títulos ("publicar artigo") ficaram, com "publicar" como verbo comum.
4. "Ambiente e procedimento": a "Aplicação" (link, "computador, tablet e smartphone") virou o Esclari na instituição `demo`, em computador ou celular, com remissão ao capítulo 7 ("Instruções de acesso"); "Dados" (simulados no navegador, "Restaurar dados demonstrativos") virou dados fictícios da `demo`, com o moderador deixando os dados de partida do cenário; "Acesso" (o login só escolhe o perfil, sem senha) virou conta fictícia da `demo` com instituição, CPF e senha (RF-101), sem autocadastro (RNF-12), com as contas prontas antes da sessão. Os passos de preparação são proposta minha de plano, não um fato.
5. Entrou um "[a preencher pelo grupo]" novo: "Como restaurar a `demo` entre as sessões". O dono é o grupo, como nos demais. Nenhum resultado foi inventado: os Quadros 10.1 (quantidades), 11.1 e 11.2 e o relatório do capítulo 11 seguem em branco.
6. Capítulo 11: só "perfil no protótipo" virou "perfil no Esclari".

### Comandos e saídas

Cada "Verificar:" do `tasks.md`, rodado na raiz do repositório:

2.1: `grep -niE 'protótipo|prototipo|bitforgee\.github\.io' docs/04-*.md docs/06-*.md docs/07-*.md`
```
(saída vazia, exit 1)
```
2.2: `grep -n -iE 'protótipo|prototipo|github pages|deploy-pages' docs/05-*.md`
```
(saída vazia, exit 1)
```
Quadros do capítulo 05 definidos: 5.1 a 5.4, em sequência.

2.3: `grep -c -iE 'protótipo|prototipo' docs/08-*.md docs/09-*.md`
```
docs/08-plano-de-testes-de-software.md:0
docs/09-registro-de-testes-de-software.md:0
```
2.4: `grep -n -iE 'protótipo|prototipo|bitforgee\.github\.io' docs/10-*.md docs/11-*.md`
```
(saída vazia, exit 1)
```
Os "[a preencher pelo grupo]" dos capítulos 10 e 11 seguem todos com o dono "grupo" (nenhum foi removido; entrou um novo, com dono).

Marca `nome-antigo` (`grep -c 'nome-antigo'` em `git show HEAD:docs/<cap>.md` e no arquivo atual): só mudaram dois capítulos.
```
09-registro-de-testes-de-software: HEAD=3 agora=0   (as 3 linhas marcadas estavam na seção removida)
10-plano-de-testes-de-usabilidade: HEAD=1 agora=0   (a linha foi reescrita, sem ONE-n)
04, 05, 06, 07, 08, 11: HEAD=0 agora=0
```
O check (b) confirma que nenhuma linha ficou sem a marca (saída do check abaixo).

Referências cruzadas (script `$CLAUDE_JOB_DIR/tmp/refs.mjs`, fora do repositório), sobre `docs/04` a `docs/11`: quadros e figuras citados com o número do próprio capítulo têm definição `Quadro N.M —` / `Figura N.M —`; as definições estão em sequência; todo link relativo `](...)` aponta para arquivo existente.
```
quadros sem definicao: 0
figuras sem definicao: 0
links relativos quebrados: 0
```
Prova de que o laço detecta falha (arquivo falso fora do repositório, com um Quadro 9.7 e uma Figura 9.2 sem definição e um link para arquivo que não existe):
```
docs/09-x.md: Quadro citado sem definicao: 9.7
docs/09-x.md: Figura citada sem definicao: 9.2
docs/09-x.md: link quebrado -> nao-existe.md
quadros sem definicao: 1
figuras sem definicao: 1
links relativos quebrados: 1
```
Conferência global, em todos os `docs/*.md` (inclui os capítulos do outro agente e o 12): toda citação de Quadro ou Figura dos capítulos 4 a 11 tem definição (0 sem definição). Um `grep -rn` por "Histórico do protótipo", "Protótipo (histórico)", "Testes do protótipo", "capítulo 4, código" e `figuras/telas` em `docs`, `README.md`, `src` e `AGENTS.md` (fora de `src/prototipo/` e das pastas de registro datado): sem resultado. `git status --short | grep '^ D'`: vazio. `git status --short` nas pastas protegidas: vazio.

`node .claude/scripts/check-docs.mjs` (rodado depois de marcar as tarefas 2.1 a 2.4 no `tasks.md`):
```
(a) diagramas alterados: 0
(b) nome antigo: 0 ocorrência(s) em 138 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 49 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 0 diagrama(s) de classes alterado(s)
CHECK OK
```

### O que ficou de propósito

- Capítulo 05, Hospedagem, a frase "A hospedagem de produção do front-end, da API e do banco ainda não foi definida: [a preencher pelo grupo]": não toquei, porque é a tarefa 4.2 (a que cita `esclari.com.br/univag` segundo os slides). Ela cai num arquivo do meu escopo, então quem fizer a 4.2 edita o `docs/05` depois deste apply.
- Capítulo 05, linha "Versionamento": tirei o GitHub Actions além da letra da tarefa, porque nenhum dos dois repositórios tem `.github/` (`ls -a` na raiz deste repositório, e `git ls-files | grep -iE '\.github|workflows'` no repositório do código, ambos sem resultado), e o quadro só lista tecnologias que o código usa. O Kiro IDE saiu porque a linha dizia "Desenvolvimento do protótipo visual", e a única menção a Kiro fora de `openspec/changes/archive` era essa.
- Capítulo 11, abertura: "Até 16/10/2026, nenhum teste de usabilidade foi executado" ficou. A data é da época do protótipo, mas trocá-la seria afirmar algo novo.
- Capítulos 04 a 11: nenhum `nome-antigo` sobrou (ver a contagem acima).

### Perguntas

1. Capítulo 10, Objetivos, último item: "Validar, de forma manual, se uma busca simples na base de conhecimento já resolve as dúvidas, antes de investir em IA". Só fazia sentido com o protótipo (sem IA, comparava palavras-chave). O Esclari já usa IA. A frase sai ou é reescrita? Não mexi, porque não é menção ao protótipo.
2. Capítulo 10, C4: alinhar também o Objetivo e o título ("publica", "publicar artigo") com o critério ("ativa"), ou "publicar" fica como verbo comum?
3. Capítulo 11: a frase "Até 16/10/2026, nenhum teste de usabilidade foi executado" passa para "Até 09/12/2026"? O capítulo 10 diz "até agora".
4. Capítulo 10, "Ambiente e procedimento": o passo "o moderador deixa as contas prontas e os dados de partida" é proposta minha. O grupo confirma, e preenche como restaurar a `demo`?
5. Capítulo 05, Quadro 5.2: a linha "Versionamento" ficou só com Git e GitHub. Se o grupo usa GitHub Actions em algum repositório que eu não vi, a linha volta.

## Orquestrador: capítulo 12, ajustes e conferência final (tarefas 4.1, 4.2, 5.1 a 5.3)

- **4.1** `docs/12`: saíram a seção do protótipo inicial e a linha "Demonstração do protótipo" do Quadro 12.1; entraram "Slides do pitch do produto" (`esclari-pitch.pdf`, pré-banca de novembro de 2026, e `pitch-esclari-v3.pdf`, de 09/12/2026), a pendência do link ("[a preencher — grupo]", porque os PDFs não são copiados e o v3 está privado no Drive) e as linhas do Quadro 12.2. `grep -n -iE 'protótipo|prototipo' docs/12-*.md` não achou nada.
- **4.2** `docs/05` (Hospedagem), `docs/12` e `README.md`: a frase "hospedagem ainda não definida" virou "segundo os slides do pitch (versão 3, de 09/12/2026), a aplicação da Univag está no ar em `esclari.com.br/univag`"; onde ficam hospedados front-end, API e banco, e onde roda na feira, seguem "[a preencher — grupo]". Nenhum acesso ao endereço foi feito.
- **Ajustes pós-agentes**: capítulo 03 (Quadro 3.3, Fase 2, sem "protótipo navegável"), `AGENTS.md` (escopo de commit `prototipo` removido, para coincidir com o Quadro 3.1), capítulo 10 (objetivo de busca simples reescrito para fonte e "Falar com atendente"; C4 "ativar artigo", alinhado a "artigos ativos" do capítulo 02) e capítulo 11 ("os arquivos do projeto não registram nenhum teste de usabilidade executado", em 09/12/2026).
- **5.1** `confere-final.mjs` (descartável, em `$CLAUDE_JOB_DIR/tmp`): `quadros/figuras sem definição: 0 | links relativos quebrados: 0`. `grep -rn 'figuras/telas' docs/*.md README.md src/README.md` não acha nada.
- **5.2** `git diff -U0 docs/02-especificacao-do-projeto.md` tem 1 hunk (a linha 119). `git status --short | grep '^ D'` vazio. Sem alteração em `docs/requisitos-abnt-v1`, `docs/relatorios-periodicos`, `docs/pesquisas`, `docs/acompanhamento`, `src/prototipo`, `docs/figuras`, `presentation`.
- **5.3** `node .claude/scripts/check-docs.mjs`:

```
(a) diagramas alterados: 0
(b) nome antigo: 0 ocorrência(s) em 138 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 49 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 0 diagrama(s) de classes alterado(s)
CHECK OK
```

## Ficou de propósito

- Histórico de repositórios do capítulo 03 (`prototipo-v1-one`, `One`) e o cronograma de outubro; o histórico de versões do `src/README.md`; relatórios periódicos, pesquisas copiadas e `acompanhamento/`.
- Os arquivos `src/prototipo/`, `docs/figuras/telas/` e `presentation/2026-10-14-prototipo-inicial/` continuam no repositório; a etapa (c) do check e uma linha do `AGENTS.md` ("Protótipo antigo, fora do ar, sem manutenção") os cobrem.

## Perguntas em aberto ao dono

1. Apagar `src/prototipo/`, `docs/figuras/telas/` e os slides de 14/10 em `presentation/`? (Padrão assumido: manter.)
2. Compartilhar `pitch-esclari-v3.pdf` (hoje privado) e informar o link para o capítulo 12.
3. O pitch v3 diz "mais de 3.300 testes automatizados"; o capítulo 09 traz a contagem do commit fixado (1739 da API e 1441 da interface em 07/12 e a execução de 09/12). Alinhar os slides ao capítulo 09, ou o contrário.
4. O pitch v3 diz que a Univag está no ar em `esclari.com.br/univag`; a documentação registra como afirmação dos slides.
5. Capítulo 10: os passos de preparação da `demo` para os testes de usabilidade são proposta do agente, a confirmar pelo grupo.
