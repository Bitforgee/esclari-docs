# Design

## Context

Motivação e recorte: ver `proposal.md`. Este design fixa a fonte, o que se captura e como, a estrutura dos capítulos 04 e 06, o desenho do diagrama, as correções à proposta e as respostas às perguntas em aberto. Conferido em 09/12/2026.

**Fonte.** Repositório do produto `Bitforgee/Esclari`, clonado em `D:\Repos\esclari`, na `main` em `41ec0bc` quando este design foi escrito (`git rev-parse --short HEAD`). O que se captura, porém, é a imagem `esclari-api` que está no ar (contêiner `esclari-api-1`, imagem criada em 2026-12-09T19:01:15Z, "Up" há horas), e não o código-fonte. Dois commits de `web/src` são posteriores a essa criação ou estão no limite: `f4ae30f` (2026-12-09T19:01:30Z, indicadores) e `f4d627a` (19:14:18Z, só teste). A tarefa 1.1 fixa o commit de novo na hora do apply e confere a imagem contra o código (D1).

**Estado atual dos capítulos.** O 04 mostra 11 telas do protótipo em Bootstrap (`figuras/telas/`), e o 06 descreve o padrão visual do protótipo, inspirado no GLPI, com tokens `--one-*`. Os dois têm "[a preencher pelo grupo]" (logotipo, hexadecimais, como o React reaproveita a identidade). O `fluxo-principal.puml` está parcial: login por "e-mail e senha", "setor de triagem", os conectores `(A)` e `detach` e a raia "Administrador". O ambiente local já está no ar (API em `http://localhost:8080`, Postgres, Mailpit, MinIO), e a instituição `demo` já existe.

**Correções à proposta.** A leitura do código desmentiu ou precisou estes pontos, e a proposta foi ajustada nos mesmos pontos:

| A proposta dizia | O que o repositório mostra | Evidência |
|---|---|---|
| O aluno "escolhe a instituição e entra", e o diagrama atual fala em "e-mail e senha" | O login é **instituição, CPF e senha** (RF-101); o CPF tem máscara e a escolha da instituição é uma busca por nome ou sigla com no mínimo 3 letras | `web/src/acesso/Acesso.tsx` (campos `cpf` e `senha`), `Escolha.tsx` (`busca.length >= 3`) |
| "Temas claro e escuro" | São **quatro** opções: Claro, Escuro, Preto (fundo `#000` para OLED, classe `.black`) e Sistema | `Autenticado.tsx` (`Temas`), `index.css` (`.black`), AD-063 |
| "Raias Aluno, Esclari, Equipe e Gestor" e "Administrador" nos textos atuais | O tipo é **Gestor** (Quadro 2.1); "Administrador" é do protótipo e do diagrama antigo | `docs/02`, Quadros 2.1 e 2.9 |
| Capturas em `docs/imagens/` "ou na pasta de figuras que o `docs/README.md` define" | O `docs/README.md` define `figuras/`. As capturas novas vão em `docs/figuras/sistema/`; `docs/figuras/telas/` continua sendo do protótipo e não é tocada | `docs/README.md`, quadro "Outras pastas" |
| "Cor da instituição com contraste mínimo de 4,5:1" | Vale, e é imposta nos dois lados: o formulário da Aparência marca em vermelho abaixo de 4,5 (`MinimoDeContraste`) e a API recusa a cor (`ContrasteDaCor.Aceita`, 4,5:1 contra o **branco**, porque o texto sobre a cor é branco). A Aparência é "além do MVP" (Quadro 2.9), então o capítulo 06 descreve a regra e não captura a tela | `web/src/aparencia.tsx`, `Esclari.Api/Instituicoes/Aparencia/ContrasteDaCor.cs` |
| "Componentes shadcn usados" | O quadro de componentes sai do cruzamento de `web/src/ui/` com os imports reais, e não de uma lista de memória (tarefa 4.2) | `ls web/src/ui` |
| "Barra inferior abaixo de 768 px" | Vale para a largura (`max-width: 767px`), e também para o **celular deitado** (altura até 479 px com ponteiro grosseiro). A barra tem de 3 a 5 destinos: o excedente vai para "Gerir", e "Conta" é sempre o último | `ui/use-mobile.ts` (`Celular`, `Deitado`), `Autenticado.tsx` (`LimiteDeAbas = 5`, `distribuir`, `abasDe`) |
| "Tutorial guiado" | É o tutorial de primeiro acesso (biblioteca driver.js): abre sozinho no primeiro acesso de cada usuário (chave `esclari-tutorial-1-{id}` no navegador), reabre por "Tutorial" no menu do usuário, e no celular junta os itens de "Gerir" em um passo só | `acesso/useTutorial.ts`, `passosDoTutorial.ts`, spec `tutorial-de-primeiro-acesso` |
| Texto do passo "Pronto" | O texto diz "Conta › Tutorial", mas na barra lateral o item está no **menu do usuário**, no rodapé. É uma inconsistência do produto, e o capítulo descreve o que a tela mostra | `passosDoTutorial.ts` e `Autenticado.tsx` (`MenuUsuario`) |
| Marca "Fio de procedência" e paleta Tinta e Papel (AD-062, AD-063) | Confere. Sem cor de instituição, a ação é a Tinta `oklch(0.216 0.073 281)` no claro e o Papel `oklch(0.970 0.010 94)` no escuro e no preto. Com `--marca`, os tokens misturam um traço da cor (`color-mix`) | `index.css`, AD-063 |

## Goals / Non-Goals

**Goals:**

- Os capítulos 04 e 06 descrevem o produto, e não o protótipo, com cada tela mostrada por uma captura do sistema real, numerada e citada no texto.
- O fluxo principal cita só UC, RF e transições (F1 a F13) que existem no capítulo 02, e o diagrama sai do checklist UML 2.5.1.
- Nenhuma captura mostra dado real, e a captura não toca nada fora da instituição `demo`.
- O capítulo 06 diz as cores, as fontes, os raios e os temas **como estão no código**, e preenche os "[a preencher]" que o código ou as decisões respondem.

**Non-Goals:**

- Mudar o código do produto, o capítulo 02, os capítulos 03, 12 e 13 ou os dois README (são da `docs-fechamento`).
- Capturar as telas "além do MVP" (Aparência, Integrações, console da plataforma) ou o MCP.
- Validar com o cliente. Continua pendente e registrada como pendente.
- Apagar as capturas do protótipo. `docs/figuras/telas/` fica como está.

## Decisions

### D1. Fonte fixada, em dois níveis

O commit do apply é o `HEAD` de `D:\Repos\esclari` na hora da tarefa 1.1 (`git rev-parse --short HEAD`, ramo e `git status --short`), registrado em `registro-do-apply.md`. A fonte das **telas**, porém, é a imagem em execução. A tarefa 1.2 confere se as duas coincidem: o `sha256` de `/marca/logo-horizontal.svg` servido contra o de `web/public/marca/`, o `theme-color` servido (`#F7F5EE`, AD-063), a busca por "univag" nos JS servidos, e a presença nos JS de cadeias do código (`Pular para o conteúdo`, `Alternar barra lateral`, `esclari-tema`, `Preto`). Se algo divergir, a divergência vai para o registro e **não se contorna**: a captura vale para o que está no ar, e o capítulo diz em qual commit foi conferido.

**Alternativa recusada: subir um build novo.** Recompilar o contêiner (`docker compose up --build`) trocaria a imagem em uso e leria o `.env` com a chave real da IA. **Alternativa recusada: servir o front-end do código-fonte com `vite`.** Mostraria o que o código diz, e não o que roda, e exigiria instalar dependências no repositório de código, que é só leitura.

### D2. Como se captura, e o que nunca se faz

- **Ferramenta.** Navegador headless do Playwright de `D:\Repos\esclari\web\node_modules` (Chromium embutido), contexto novo a cada conta, script em `$CLAUDE_JOB_DIR/tmp` (fora dos dois repositórios). As ferramentas `mcp__claude-in-chrome__*` **não** se usam: dirigem o Chrome real do dono, com os logins dele.
- **Instituição.** Só `demo` (já existe; o `preparar-e2e.mjs` só cria `demo` e `e2e` se faltarem, e não apaga nada, então não precisa rodar). Na escolha da instituição, digita-se "demo"; antes, `GET /api/instituicoes?busca=demo` mostra se vem outra instituição, e então se captura só o campo digitado.
- **Contas.** Inventadas, criadas pelo próprio gestor da `demo` pela API de administração: um gestor, um atendente e um aluno com duas matrículas (para a escolha da matrícula). CPF só de formato válido, sem uso real (a série `000.000.00N-DD`, que não é emitida). O primeiro acesso passa pelo Mailpit, buscando só `to:<endereço exato>@demo.esclari`; nada é apagado do Mailpit.
- **Limite de acesso.** As rotas de acesso aceitam 5 requisições por minuto por IP (RNF-19). O script entra uma vez por conta e reaproveita o `storageState`, com a espera do `limitado()` das specs e2e.
- **Tutorial.** Todo contexto leva o `addInitScript` que marca o tutorial como visto (o de `web/e2e/teste.ts`), menos o da captura do próprio tutorial.
- **IA.** Uma pergunta só. Se o provedor falhar, a tela de falha ("não encontrei", com "Falar com atendente" em destaque) é legítima e ilustra o RF-204; a lacuna vai para o registro. Não se abre `.env`, Integrações nem Aparência.
- **Formato.** PNG da viewport (`fullPage: false`), `deviceScaleFactor: 1`, tema claro salvo onde o tema é o assunto. Cada imagem é lida (Read) antes de entrar no capítulo.

### D3. O que se captura

A lista é a do apply; o nome do arquivo é o final. Os números das figuras podem mudar, mas todo "Figura N.M" citado no texto tem a definição `Figura N.M — título` no mesmo capítulo (tarefa 6.2). Largura de desktop 1440×900; celular 360×780 (o piso do RNF-02); e 767×900 e 768×900 para o ponto de quebra.

| Arquivo (`docs/figuras/sistema/`) | Tela (rota) | Quem | Largura | Observação |
|---|---|---|---|---|
| `escolher-instituicao.png` | `/` | Visitante | 1440 | "demo" digitado, uma instituição na lista |
| `entrar.png` | `/demo` | Visitante | 1440 | campos CPF e senha vazios |
| `primeiro-acesso.png` | `/demo/primeiro-acesso` | Visitante | 1440 | |
| `tutorial-boas-vindas.png` | `/demo/assistente` | Aluno | 1440 | primeiro acesso, balão "Bem-vindo ao Esclari" |
| `assistente-resposta.png` | `/demo/assistente` | Aluno | 1440 | resposta com "Isso resolveu?"; se a IA falhar, só a de `assistente-sem-resposta.png` |
| `assistente-sem-resposta.png` | `/demo/assistente` | Aluno | 1440 | "não encontrei" e "Falar com atendente" em destaque (RF-204) |
| `falar-com-atendente.png` | `/demo/assistente` | Aluno | 1440 | diálogo com a escolha do assunto e da matrícula |
| `minhas-solicitacoes.png` | `/demo/solicitacoes` | Aluno | 1440 | protocolo `ESC-NNNNNN` |
| `chamado-aluno.png` | `/demo/chamados/:numero` | Aluno | 1440 | chamado Resolvido, com "confirmar" e "rejeitar" |
| `assistente-celular.png`, `solicitacoes-celular.png` | `assistente`, `solicitacoes` | Aluno | 360 | barra inferior |
| `fila.png` | `/demo/fila` | Atendente | 1440 | |
| `chamado-equipe.png` | `/demo/chamados/:numero` | Atendente | 1440 | assumir, responder, nota, resolver |
| `menu-atendente-e-gestor.png` | barra lateral | Atendente e Gestor | 1440 | duas capturas lado a lado, sem rótulo no desenho |
| `indicadores.png` | `/demo/indicadores` | Gestor | 1440 | |
| `artigos.png`, `documentos.png` | `/demo/artigos`, `/demo/documentos` | Gestor | 1440 | um artigo fictício; documentos sem PDF enviado |
| `usuarios.png`, `tipos.png`, `matriculas.png`, `cadastros.png` | rotas de mesmo nome | Gestor | 1440 | |
| `editor-de-fluxos.png`, `testar-o-fluxo.png` | `/demo/cadastros/fluxos/:id` | Gestor | 1440 | lista de caminhos; resultado de "Testar" |
| `tema-claro.png`, `tema-escuro.png`, `tema-preto.png`, `escolha-do-tema.png` | uma tela fixa | Atendente | 1440 | o capítulo 06 |
| `barra-inferior-767.png`, `barra-lateral-768.png` | uma tela fixa | Atendente | 767 e 768 | ponto de quebra |
| `tutorial-celular.png` | `/demo/assistente` | Aluno | 360 | balão no celular |
| `pular-para-o-conteudo.png` | qualquer tela | Atendente | 1440 | foco visível depois do `Tab` |

### D4. Estrutura do capítulo 04

Ordem: (1) introdução, que diz que as telas são capturas do produto na instituição fictícia `demo` e que o protótipo ficou como etapa de validação; (2) **Fluxo principal**, em nove passos, cada um com UC, RF e transição (D5), e a Figura 4.1; (3) **Telas do produto**, em quatro grupos (acesso, aluno, equipe, gestão), com o Quadro 4.1 (figura, tela, perfil, UC, RF) no começo; (4) **Protótipo (histórico)**, um parágrafo curto com o link do GitHub Pages, porque `docs/01-documentacao-de-contexto.md` aponta para o capítulo; (5) **Validação com o cliente**, mantida como pendente, com os campos "[a preencher pelo grupo]". Cada figura tem legenda `Figura 4.N — título`, o `![texto alternativo](...)` e `Fonte: captura do sistema (instituição demo), 09/12/2026.` O capítulo não repete rota nem endpoint: isso é do Quadro 7.1.

### D5. Fluxo principal e o diagrama

Os nove passos da proposta, com os casos de uso do Quadro 2.12 e as transições do Quadro 2.6:

| Passo | UC | RF | Transição |
|---|---|---|---|
| 1. Escolhe a instituição e entra (CPF e senha; primeiro acesso por link) | UC-101, UC-102 | RF-101, RF-102 | |
| 2. Conversa com o assistente | UC-201 | RF-201, RF-202, RF-204, RF-207, RF-208 | |
| 3. Fala com um atendente, com a escolha do assunto e da matrícula, e o aviso da liderança | UC-203, UC-204, UC-205 | RF-301 a RF-303 | |
| 4. Recebe o protocolo | UC-203 | RF-305 a RF-307 | F1 |
| 5. O chamado entra no fluxo da categoria; sem fluxo, vale o geral | UC-203 (roteamento) | RF-501, RF-502 | |
| 6. A equipe atende e resolve; encaminha ou sobe quando precisa; sem resposta no prazo, a etapa sobe | UC-301 a UC-307, UC-605 | RF-401, RF-403 a RF-405, RF-410, RF-411, RF-506 | F2 a F5, F9, F10 |
| 7. O aluno confirma ou rejeita | UC-208 | RF-408 | F6, F7 |
| 8. O chamado fecha, pelo aluno ou pelo prazo; sem resposta do aluno, a equipe aguarda e o sistema resolve | UC-604, UC-603 | RF-402, RF-418 | F7, F12 |
| 9. Os indicadores medem o resultado | UC-509 | RF-801 a RF-803 | |

O `fluxo-principal.puml` tem as raias **Aluno**, **Esclari** (o sistema), **Equipe** (atendente e líder) e **Gestor**, e o título `act Fluxo principal` (GE1). Desvios do D7 da `docs-diagramas-uml`: o conector `(A)` e o `detach` saem (AT3), e a rejeição da resolução (F6) vira um laço `repeat ... repeat while` que envolve atender, resolver e confirmar, com o aviso de que o chamado volta à equipe. Pelo checklist: o início, o fim de atividade e o fim de fluxo são nós diferentes (AT1; só `start` e `stop`, porque o diagrama é um só fio de controle); as decisões têm guardas entre colchetes que se excluem (AT2); a raia é partição (AT4). O prazo da etapa e os prazos de 7 dias (F7, F12) são desenhados como a ação "Esperar o fim do prazo ...", o desvio que o `docs/README.md` já declara para o diagrama de atividades; se a frase da linha precisar de ajuste, vai para "Para docs-fechamento" no registro. Os IDs do diagrama passam pelo check (d).

**Alternativa recusada: um diagrama por perfil.** Seriam quatro figuras sem ligação entre elas, e o diagrama de casos de uso (Figuras 2.4 a 2.9) já mostra quem faz o quê; o que falta é a ordem.

### D6. "Setor de triagem" (pendência repassada por `docs-modelo-de-dados`)

Os capítulos 07 e 08 já saíram do termo. O capítulo 04 (passo 10 do fluxo atual) e o `fluxo-principal.puml` (linha "Rotear pela categoria ou para o setor de triagem") dizem "setor de triagem". Agora dizem que o chamado entra no **fluxo da categoria** e, sem fluxo publicado ou sem etapa que resolva um destino, no **fluxo geral de "Não classificado"** (RF-501, RF-502). "Triagem" fica só como o nome do setor de partida que o produto cria (já explicado no glossário e no capítulo 05); o capítulo 04 não o cita como regra.

### D7. Estrutura do capítulo 06

Seções: **Identidade** (marca "Fio de procedência", paleta Origem, Origem clara, Tinta e Papel com os hexadecimais do AD-062, e a regra de que Origem não é cor de controle, AD-063); **Cores e tokens** (variáveis CSS `--background`, `--primary`, ... em `oklch`, valores do `index.css`, e o Quadro 6.1 com os tokens por tema; os tokens `--grafico-*`); **Tipografia e forma** (Public Sans para o texto, Source Serif 4 para os títulos, raios de 4, 6, 12 e 16 px); **Temas** (Claro, Escuro, Preto, Sistema; Figuras 6.x); **Cor da instituição** (variável `--marca`, mistura em `color-mix`, contraste mínimo 4,5:1 contra o branco, validado no formulário e na API; sem captura, por ser além do MVP); **Layout** (painel com barra lateral recolhível, topo, conteúdo; barra inferior abaixo de 768 px, de 3 a 5 destinos; tabela vira cartões; Quadro 6.2 e Figuras do ponto de quebra); **Componentes** (shadcn/Radix sobre Tailwind; Quadro de componentes); **Ícones** (lucide-react); **Tutorial guiado**; **Acessibilidade** (alvo de toque de 44 px, foco de 2 px, link "Pular para o conteúdo", `prefers-reduced-motion`, `aria-live`, tema do sistema); **Protótipo (histórico)** (um parágrafo; os relatórios de WCAG e de responsividade do protótipo são citados como do protótipo). Termina com "Como o front-end reaproveita a identidade": agora é resposta, e não pendência. O capítulo não cita GLPI nem Bootstrap como base visual (prova: `grep -c 'GLPI\|Bootstrap' docs/06-*.md` dá 0).

Os "[a preencher pelo grupo]" do 06 (arquivo do logotipo; hexadecimais; como o React reaproveita a identidade) são respondidos pelo código e pelo AD-062: os SVG ficam em `web/public/marca/` do repositório do código. A **justificativa da escolha das cores** é decisão de design do dono e fica registrada como pendente se o AD-062 não a der por escrito.

### D8. Capturas antigas

`docs/figuras/telas/` (14 arquivos do protótipo) **não é apagada**. Antes de os capítulos 04 e 06 deixarem de citá-las, `grep -rn 'figuras/telas'` em `docs/`, `src/` e nos README lista quem mais as cita; a lista vai para o registro. Hoje, além dos dois capítulos, `README.md:15` usa `docs/figuras/telas/assistente-claro.png` e `docs/README.md:29` descreve a pasta. Os dois são da `docs-fechamento`.

### D9. Respostas às perguntas em aberto

- **Chave de IA** (proposta, "Dependência externa"). Usa-se o que o contêiner em execução já tem. Não se procura a chave, não se abre `.env`, e ela não aparece em captura nem em registro. Se o provedor errar, a captura é a tela do RF-204 e a lacuna é sinalizada; o capítulo diz o que a captura mostra, e não que o assistente respondeu.
- **Onde ficam as capturas.** `docs/figuras/sistema/` (D3).
- **Que commit vale.** O da tarefa 1.1, com a conferência da imagem da D1.
- **Validação com o cliente.** Continua pendente; o capítulo mantém os quatro campos "[a preencher pelo grupo]".
- **Telas além do MVP.** Não entram (Non-Goals).

## Risks / Trade-offs

- **A imagem em execução pode diferir do código** (dois commits no limite). Mitigação: a conferência da D1, e a divergência vai para o registro, sem contornar.
- **A senha do gestor da `demo` é redefinida.** O Mailpit não tem mensagem para `@demo.esclari`, então a senha do gestor não é conhecida; entrar exige "primeiro acesso" por link e **sobrescreve** a senha que o dono tenha definido. É conta fictícia no fluxo documentado; o fato vai para o registro e para as perguntas ao dono.
- **O provedor de IA pode falhar.** Mitigação: D2 (tela do RF-204 como captura legítima).
- **O limite de acesso.** 5 por minuto por IP; o script espera em vez de insistir.
- **Captura com dado real.** A instituição só é `demo`, as contas são inventadas, e cada PNG é lido antes de entrar no capítulo.
- **Muitas figuras aumentam o repositório.** PNG de viewport, sem retina; tamanho conferido na tarefa 2.6.

## Migration Plan

Só documentação. Reversão: `git revert` do commit da change. As capturas do protótipo continuam no git e na pasta.

## Open Questions

Para o dono, repetidas no registro:

1. Pode-se manter a senha do gestor da `demo` redefinida pelo fluxo de primeiro acesso? Se não, qual conta usar.
2. A justificativa da escolha das cores (campo do capítulo 06) está em algum documento do grupo além do AD-062?
3. O passo "Pronto" do tutorial diz "Conta › Tutorial", e na barra lateral o item está no menu do usuário. Isso é para corrigir no produto?
