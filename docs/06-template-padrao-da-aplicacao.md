# Template padrão da aplicação

Este capítulo descreve o padrão visual do Esclari como ele está no front-end do produto: identidade, cores, tipografia, temas, layout, componentes, ícones, tutorial e acessibilidade. O front-end é uma aplicação React 19 com Vite, Tailwind CSS 4 e componentes shadcn sobre Radix UI (RNF-01). Os valores vêm do repositório do produto, [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari), no commit `41ec0bc` (arquivo `web/src/index.css`, pasta `web/src/ui/` e `web/public/marca/`), e das decisões AD-062, AD-063 e AD-064 do projeto. As telas são capturas do sistema na instituição fictícia `demo`, em 09/12/2026, sem cor de instituição; o capítulo 4 mostra cada tela do produto.

## Identidade visual

A marca do Esclari se chama **Fio de procedência** (AD-062). O símbolo é um único traço de curvas suaves, desenhado como um caminho preenchido, e a palavra-marca "esclari" tem contornos próprios, baseados na fonte Sora SemiBold. O símbolo tem uma versão de corte mais pesado para os tamanhos de 16 a 32 px. Os arquivos ficam no repositório do produto: os SVG em `web/public/marca/` (símbolo, palavra-marca, logotipo horizontal, horizontal para fundo escuro, vertical, branco, preto e favicon) e os PNG do aplicativo instalável em `web/public/icons/` (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png` e `apple-touch-icon.png`). As Figuras 4.2 e 4.3 mostram o logotipo horizontal nas telas de acesso.

A paleta da marca tem quatro cores. O Quadro 6.1 traz os códigos hexadecimais definidos no AD-062 e o papel de cada uma na interface, segundo o AD-063.

Quadro 6.1 — Paleta da marca

| Cor | Hexadecimal | Papel na interface |
| --- | --- | --- |
| Origem | `#C83A23` | Cor do símbolo. Não é cor de controle. |
| Origem clara | `#F16A4B` | Variação clara da Origem |
| Tinta | `#15133A` | Texto e cor de ação no tema claro |
| Papel | `#F7F5EE` | Fundo do tema claro e cor de ação nos temas escuro e preto |

Fonte: AD-062 e AD-063 do repositório do produto; elaborado pelos autores (2026).

A Origem fica fora de todo controle, foco, item ativo e cor de estado, inclusive do indicador do item ativo da barra lateral. O AD-063 anota, ao decidir isso, que o matiz da Origem (31,9 no espaço oklch) é próximo ao do vermelho de erro (27,3), e o AD-062 já registra que o vermelho foi recusado como cor de ação da interface. O logotipo, o ícone e a cor da instituição sempre prevalecem sobre os do Esclari: a `demo` usa os padrões.

Justificativa da escolha das quatro cores da marca: [a preencher pelo grupo]

## Cores e design tokens

As cores, os raios e a tipografia são design tokens: variáveis CSS em `oklch`, definidas em `web/src/index.css` e mapeadas pelo Tailwind para as classes de uso (`bg-background`, `text-foreground`, `bg-primary`, `border-border` e outras). Os componentes usam essas classes em vez de cores fixas. Há três blocos de valores: `:root`, para o tema claro; `.dark`, para o escuro; e `.black`, para o preto, que sobrepõe o escuro. Os neutros do tema claro são quentes (matiz 94, a do Papel, com cartões brancos), e os do escuro levam o matiz da Tinta (281). O Quadro 6.2 traz os tokens principais, sem cor de instituição.

Quadro 6.2 — Tokens principais por tema

| Token | Claro | Escuro | Preto |
| --- | --- | --- | --- |
| `--background` (fundo) | `oklch(0.970 0.010 94)` · `#F7F5EE` | `oklch(0.17 0.02 281)` · `#0E0E18` | `oklch(0 0 0)` · `#000000` |
| `--foreground` (texto) | `oklch(0.216 0.073 281)` · `#15133A` | `oklch(0.95 0.008 94)` · `#F0EEE9` | `oklch(0.92 0 0)` · `#E4E4E4` |
| `--card` (cartões e popovers) | `oklch(1 0 0)` · `#FFFFFF` | `oklch(0.205 0.02 281)` · `#151620` | `oklch(0.15 0 0)` · `#0B0B0B` |
| `--primary` (ação) | `oklch(0.216 0.073 281)` · Tinta | `oklch(0.970 0.010 94)` · Papel | o mesmo do escuro |
| `--primary-foreground` (texto sobre a ação) | `oklch(0.985 0 0)` | `oklch(0.216 0.073 281)` | o mesmo do escuro |
| `--muted-foreground` (texto secundário) | `oklch(0.48 0.012 281)` · `#5C5D64` | `oklch(0.71 0.01 281)` · `#A0A1A8` | `oklch(0.70 0 0)` · `#9E9E9E` |
| `--border` (bordas) | `oklch(0.89 0.012 94)` · `#DDDBD2` | `oklch(0.27 0.02 281)` · `#242530` | `oklch(0.26 0 0)` · `#242424` |
| `--destructive` (erro) | `oklch(0.55 0.22 27.3)` · `#D40C18` | `oklch(0.704 0.191 22.216)` · `#FF6467` | o mesmo do escuro |
| `--success` (sucesso) | `oklch(0.52 0.13 155)` · `#007E46` | `oklch(0.72 0.14 155)` · `#4EBE7D` | o mesmo do escuro |
| `--grafico-1` (azul) | `oklch(0.42 0.15 262)` | `oklch(0.64 0.14 262)` | o mesmo do escuro |
| `--grafico-2` (ocre) | `oklch(0.64 0.12 75)` | `oklch(0.88 0.12 85)` | o mesmo do escuro |
| `--grafico-3` (vermelho) | `oklch(0.53 0.17 20)` | `oklch(0.76 0.14 20)` | o mesmo do escuro |
| `--grafico-4` (grafite) | `oklch(0.31 0 0)` | `oklch(0.52 0 0)` | o mesmo do escuro |

Fonte: `web/src/index.css` do repositório do produto (commit `41ec0bc`); os hexadecimais foram calculados a partir dos valores em oklch e arredondados.

Sem cor de instituição, a cor de ação acompanha a cor do texto: no tema claro, `--primary` é igual a `--foreground` (a Tinta); no escuro e no preto, `--primary` é o Papel (`oklch(0.970 0.010 94)`), um tom quase branco, próximo ao do texto. Por isso a ação se reconhece pelo botão preenchido, pela barra de 3 px no item ativo do menu e pelo sublinhado dos links, e não só pela cor (AD-064). Os quatro tokens `--grafico-*` pintam os gráficos dos indicadores (Figura 4.22).

O Quadro 6.3 mostra o contraste de alguns pares de cores, calculado em 09/12/2026 a partir dos valores do Quadro 6.2, pela razão de luminância relativa do WCAG 2.x. O texto principal e o secundário passam de 4,5:1 nos três temas, e a borda dos campos de formulário (`--input`), que tem de 3,3:1 a 4,9:1, passa de 3:1.

Quadro 6.3 — Contraste de pares de cores dos tokens

| Par | Claro | Escuro | Preto |
| --- | --- | --- | --- |
| Texto principal sobre o fundo | 16,25:1 | 16,56:1 | 16,57:1 |
| Texto secundário sobre o fundo | 6,01:1 | 7,43:1 | 7,86:1 |
| Erro sobre o fundo | 4,98:1 | 6,62:1 | 7,26:1 |
| Sucesso sobre o fundo | 4,74:1 | 8,19:1 | 8,98:1 |
| Texto do botão sobre a ação | 16,97:1 | 16,25:1 | 16,25:1 |

Fonte: cálculo dos autores sobre `web/src/index.css` (2026).

## Tipografia e forma

O texto usa a **Public Sans** e os títulos usam a **Source Serif 4**, as duas na versão variável e instaladas como pacotes `@fontsource-variable` do produto, sem carregamento externo. Os títulos de tela e de cartão aparecem em serifa nas Figuras 4.3 e 4.13, e o texto corrido, em Public Sans. Os raios de canto são de 4, 6, 12 e 16 px (`--radius-xs`, `--radius-sm`, `--radius-md` e `--radius-lg`): os botões usam 6 px, os campos, 4 px, os cartões e as linhas de lista em cartão, 12 px, e os diálogos, 16 px.

## Temas

O Esclari tem quatro opções de tema: **Claro**, **Escuro**, **Preto** e **Sistema**. O Preto usa o fundo `#000000`, para telas OLED, e o texto em `oklch(0.92 0 0)`, e não em branco puro, para não borrar. O Sistema segue a preferência do sistema operacional e resolve para o Claro ou para o Escuro, nunca para o Preto. A escolha fica guardada no navegador, na chave `esclari-tema`, e vale quando a página é recarregada. O tema é aplicado por classes na tag `<html>`: `light`, `dark` ou `dark black`. A cor da barra do navegador também acompanha o tema do sistema: `#F7F5EE` no claro e `#0E0E18` no escuro.

As Figuras 6.1, 6.2 e 6.3 mostram a mesma tela, a fila do atendente, nos três temas.

Figura 6.1 — Fila do atendente no tema claro

![Fila de chamados no tema claro, com o fundo em Papel, a barra lateral e a tabela de chamados](figuras/sistema/tema-claro.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

Figura 6.2 — Fila do atendente no tema escuro

![Fila de chamados no tema escuro, com fundo azul-escuro e texto claro](figuras/sistema/tema-escuro.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

Figura 6.3 — Fila do atendente no tema preto

![Fila de chamados no tema preto, com fundo preto e texto claro](figuras/sistema/tema-preto.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

O botão "Tema", no rodapé da barra lateral, abre as quatro opções, como mostra a Figura 6.4.

Figura 6.4 — Escolha do tema

![Menu do botão Tema aberto sobre a fila, com as opções Claro, Escuro, Preto e Sistema](figuras/sistema/escolha-do-tema.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

## Cor da instituição

Cada instituição pode ter o próprio nome, logotipo, ícone e cor (a tela de Aparência é além do MVP e não aparece neste capítulo). A cor entra na variável `--marca` da tag `<html>`. Com ela, a ação passa a ser a cor da instituição: `--primary` vira `--marca` no claro e uma versão dela clareada (55 % da cor misturados ao branco, `--marca-clara`) no escuro e no preto. Os neutros recebem um traço da cor, de 2 % a 6 %, pela função `color-mix`; sem `--marca`, cada token cai no valor de base do Quadro 6.2, e nada fica tingido. Com a cor definida, o AD-064 reserva a cor de ação ao botão principal, ao item ativo, ao link e ao foco.

O texto sobre a cor da instituição é branco, por isso a cor precisa de contraste mínimo de 4,5:1 contra o branco. A regra vale nos dois lados: o formulário da Aparência mostra a razão em vermelho quando ela fica abaixo de 4,5:1 (constante `MinimoDeContraste`), e a API recusa a cor com a mensagem "Escolha uma cor mais escura: o texto branco precisa de contraste 4,5:1 sobre ela." (`ContrasteDaCor.Aceita`).

## Layout

As telas internas usam o mesmo painel: barra lateral, topo e conteúdo. A Figura 6.1 mostra o painel completo no tema claro.

- **Barra lateral**: tem 256 px de largura e agrupa os itens por seção (Atendimento, Conhecimento e Administração), com o nome e a marca da instituição no alto. O item ativo tem uma barra de 3 px à esquerda e o texto em destaque. No rodapé ficam o botão "Tema" e o menu do usuário, com o tutorial e a saída. A barra se recolhe até 48 px, só com os ícones e dicas ao passar o foco, pelo botão do rodapé ou por Ctrl+B (⌘+B no Mac), como na Figura 6.5.
- **Topo**: mostra o título da tela, ou o número do chamado, e, para o aluno, o sino de avisos.
- **Conteúdo**: as listas ocupam toda a largura ao lado da barra. As telas de leitura, como o assistente e o chamado do aluno, usam uma coluna centralizada de 768 px. O detalhe do chamado da equipe tem duas colunas: o histórico à esquerda e o painel "Ações" à direita (Figura 4.18).

As telas de acesso (escolha da instituição, entrada e primeiro acesso) não usam o painel: ficam em uma coluna centralizada sobre o Papel (Figuras 4.2 a 4.4).

Figura 6.5 — Barra lateral recolhida

![Fila de chamados com a barra lateral recolhida, mostrando só os ícones, e o conteúdo ocupando a largura restante](figuras/sistema/barra-lateral-recolhida.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

O RNF-02 pede que a interface funcione sem rolagem horizontal de 360 px a 1920 px de largura, e que, abaixo de 768 px, a navegação passe a uma barra inferior de 3 a 5 destinos. O Quadro 6.4 mostra como a navegação e as listas mudam.

Quadro 6.4 — Navegação e listas por largura de tela

| Largura | Navegação | Listas |
| --- | --- | --- |
| 768 px ou mais | Barra lateral de 256 px, recolhível a 48 px | Tabela |
| Até 767 px, ou celular deitado (altura até 479 px com ponteiro de toque) | Barra inferior com 3 a 5 destinos; o que não cabe vai para "Gerir", e "Conta" é sempre o último | Cada linha vira um cartão |

Fonte: elaborado pelos autores (2026), com base em `web/src/ui/use-mobile.ts` e `web/src/Autenticado.tsx` do repositório do produto.

As Figuras 6.6 e 6.7 mostram a mesma tela nos dois lados do ponto de quebra: com 768 px, a barra lateral e a tabela; com 767 px, a barra inferior e os cartões. A Figura 4.33 mostra o menu "Gerir" do gestor, com os itens agrupados.

Figura 6.6 — Fila com 768 px de largura

![Fila de chamados com 768 px de largura, com a barra lateral à esquerda e a tabela de chamados](figuras/sistema/barra-lateral-768.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

Figura 6.7 — Fila com 767 px de largura

![Fila de chamados com 767 px de largura, com os chamados em cartões e a barra inferior com Fila, Indicadores e Conta](figuras/sistema/barra-inferior-767.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

## Componentes

Os componentes ficam em `web/src/ui/` e seguem o estilo "new-york" do shadcn, com tokens em variáveis CSS e base neutra. São escritos sobre os primitivos do Radix UI e estilizados com Tailwind. O Quadro 6.5 lista os componentes que o produto usa, cruzando a pasta `web/src/ui/` com os arquivos que os importam. Todos aparecem em ao menos uma tela.

Quadro 6.5 — Componentes de `web/src/ui/` e seu uso

| Componente | Uso |
| --- | --- |
| Button | Ações, em vários tamanhos; chega a 44 px de altura no celular e com ponteiro de toque |
| Input, Textarea, Label e Native select | Campos de formulário; as seleções usam o `select` nativo estilizado, e as datas (período dos indicadores e filtros da fila) usam o campo `date` nativo do navegador |
| Table | Listas de chamados, usuários e cadastros; vira cartões abaixo de 768 px |
| Card | Blocos de conteúdo, indicadores e importação de matrículas |
| Badge | Estado do chamado e selos de atraso |
| Alert | Avisos e erros nos formulários |
| Dialog | Confirmações, "Falar com um atendente?", "Testar um aluno" e atalhos de teclado |
| Sheet | Painéis laterais, como os filtros da fila e o editor de um caminho do fluxo |
| Dropdown menu | Menu do usuário e ações da linha |
| Popover | Menu "Tema" (na barra lateral e na tela "Conta" do celular), escolhas múltiplas de curso, semestre, turno e modalidade nas condições dos caminhos do fluxo e o calendário da validade do artigo |
| Calendar | Seleção da faixa de datas da validade do artigo, dentro de um Popover; o período dos indicadores não o usa |
| Tabs | Abas dos indicadores e dos cadastros |
| Tooltip | Dicas, inclusive as dos itens da barra lateral recolhida |
| Skeleton e Spinner | Carregamento |
| Sonner | Avisos temporários (toasts) |
| Sidebar | Barra lateral do painel |
| Conversation e Message | Rolagem e balões da conversa com o assistente |

Fonte: elaborado pelos autores (2026), com base em `web/src/ui/` e nas importações de `web/src` (commit `41ec0bc`). O componente Separator existe, mas só o Sidebar o importa.

## Ícones

Os ícones vêm da biblioteca lucide-react e acompanham a cor do texto. Aparecem nos itens da barra lateral e da barra inferior, nos botões de ação e nos avisos, com 16 px na barra lateral. Os ícones decorativos levam `aria-hidden`, e o texto ao lado diz o que o ícone representa.

## Tutorial guiado

O tutorial de primeiro acesso usa a biblioteca driver.js. Ele abre sozinho na primeira entrada de cada pessoa, o que fica registrado no navegador na chave `esclari-tutorial-1-{id}`, e pode ser reaberto pelo item "Tutorial" do menu do usuário. Os passos mudam com o tipo de usuário: há um passo de boas-vindas, um para cada item do menu a que a pessoa tem acesso e, para o aluno que está no assistente, passos sobre o campo de mensagem, o anexo, "Falar com atendente" e "Nova conversa". No celular, os itens de "Gerir" viram um passo só. O último passo diz como rever o tutorial.

O balão do tutorial mostra o título, o texto, a barra de progresso ("Passo 2 de 7"), os botões "Anterior" e "Próximo", o atalho "Pular tutorial" e o botão de fechar, todos com ao menos 44 px de área de toque. As setas do teclado também avançam e voltam. O balão usa os mesmos tokens da interface, e por isso acompanha o tema. A Figura 4.5 mostra o primeiro passo no computador.

Figura 6.8 — Passo do tutorial que aponta o item "Assistente"

![Tela do assistente escurecida, com o item Assistente do menu em destaque e o balão do passo 2 de 7](figuras/sistema/tutorial-passo-assistente.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

Figura 6.9 — Primeiro passo do tutorial no celular

![Tela do assistente em celular, escurecida, com o balão Bem-vindo ao Esclari ocupando a largura da tela e a barra inferior ao fundo](figuras/sistema/tutorial-celular.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

## Acessibilidade

A base de acessibilidade do front-end inclui:

- **Link para pular ao conteúdo**: o primeiro elemento focável da página é "Pular para o conteúdo", que só aparece quando recebe o foco (Figura 6.10).
- **Foco visível** em todos os controles: contorno de 2 px na cor `--ring`, afastado 2 px do controle e movido para dentro onde o contêiner cortaria o contorno.
- **Alvos de toque de 44 px** nos botões e nos itens da barra lateral, no celular e com ponteiro de toque.
- **Contraste**: os pares do Quadro 6.3 e a cor da instituição, com no mínimo 4,5:1 contra o branco.
- **Mensagens temporárias e estados** em regiões `aria-live`, `role="status"` e `role="alert"`, e os ícones decorativos com `aria-hidden`.
- **Menos movimento**: com a preferência `prefers-reduced-motion`, as animações e as transições duram 0,01 ms.
- **Teclado**: Ctrl+/ abre a lista de atalhos, Ctrl+B abre e fecha o menu lateral, e as janelas fecham com Esc.
- **Tema do sistema**: a opção "Sistema" respeita a preferência de claro ou escuro do dispositivo.

Figura 6.10 — Link "Pular para o conteúdo" com o foco

![Fila de chamados com o link Pular para o conteúdo em destaque no canto superior esquerdo, depois da tecla Tab](figuras/sistema/pular-para-o-conteudo.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

O grupo não declara conformidade com a WCAG 2.2 AA. Os controles acima foram conferidos no código e nas capturas, e a conformidade só se declara depois de teste manual com leitor de tela e de auditoria, que este documento não registra.

## Protótipo (histórico)

O protótipo visual navegável, publicado no GitHub Pages e guardado em `src/prototipo/`, foi a primeira versão da interface, só com HTML, CSS e JavaScript e dados fictícios. Ele tinha padrões próprios de cores e de layout, e os relatórios de reformulação visual, de responsividade e de homologação dele valem só para ele. O padrão deste capítulo é o do produto, e o capítulo 4 descreve o protótipo como etapa histórica.

## Como o front-end reaproveita a identidade

O front-end do produto é a própria implementação deste padrão, e não um artefato paralelo. A identidade chega a ele por quatro caminhos: os tokens de cor, de raio e de fonte ficam em `web/src/index.css` e viram as classes do Tailwind; os logotipos e os ícones ficam em `web/public/marca/` e `web/public/icons/`; os temas são aplicados por classes na tag `<html>` pelo `ThemeProvider`; e a cor, o logotipo e o ícone de cada instituição vêm da consulta pública da instituição e entram pela variável `--marca` e pelas imagens, com a marca do Esclari como padrão. Quem criar uma tela nova usa os componentes de `web/src/ui/` e os tokens, sem cores fixas.
