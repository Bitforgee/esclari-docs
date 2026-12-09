# Registro do apply: docs-interface-e-template

Apply feito em 09/12/2026. Nenhuma senha, token ou CPF real entra neste registro. Scripts e capturas brutas ficaram fora dos dois repositórios, em `$CLAUDE_JOB_DIR/tmp/interface/`. Nada foi commitado nem enviado, e a change não foi arquivada. `docs/requisitos-abnt-v1/` e os arquivos da `docs-fechamento` não foram tocados.

## 1. Fonte e imagem (tarefas 1.1 e 1.2)

Comandos em `D:\Repos\esclari` (só leitura) e em `localhost:8080`:

```
$ git rev-parse --short HEAD; git branch --show-current; git status --short | wc -l
41ec0bc
main
0
$ docker ps --format '{{.Names}} {{.Status}}'
esclari-api-1 Up 4 hours
plantuml-server Up 6 hours
esclari-docling-1 Up 6 hours (healthy)
esclari-postgres-1 Up 6 hours (healthy)
esclari-minio-1 Up 6 hours (healthy)
esclari-mailpit-1 Up 6 hours (healthy)
$ docker image inspect esclari-api --format '{{.Created}}'
2026-12-09T19:01:15.15706071Z
$ git log --format='%h %cI %s' --since=2026-12-09T18:55:00Z -- web/src Esclari.Api
f4d627a 2026-12-09T15:14:18-04:00 test(acesso): cover the manager entry after the temporary password change
f4ae30f 2026-12-09T15:01:30-04:00 fix(indicadores): read the chart point from the plot area and settle the verifier findings
```

Conferência da imagem contra o código (D1):

```
$ curl -s http://localhost:8080/api/instituicoes/demo
{"nome":"Demo","nomeCurto":null,"cor":null,"login":{...todos nulos...},"imagens":{"logo":null,"icone":null,...}}
$ curl -s 'http://localhost:8080/api/instituicoes?busca=demo' | grep -o '"slug":"[^"]*"'
"slug":"demo"
$ sha256 de /marca/logo-horizontal.svg (servido x web/public/marca/), 16 primeiros dígitos
144f9b11f8b35dc5
144f9b11f8b35dc5
$ curl -s http://localhost:8080/ | grep -o '<meta name="theme-color"[^>]*>'
<meta name="theme-color" content="#f7f5ee" media="(prefers-color-scheme: light)" />
<meta name="theme-color" content="#0e0e18" media="(prefers-color-scheme: dark)" />
$ grep -il univag (JS servidos)                 -> 0 arquivos
$ grep -l 'Pular para o conteúdo' | 'Alternar barra lateral' | 'esclari-tema' | 'Preto'  -> 1 arquivo cada
$ grep -l 'Conversas com o assistente no período' | 'Chamados resolvidos no período' | 'data-area'  -> 1 arquivo cada (cadeias do f4ae30f)
```

Resultado: a imagem confere com o `HEAD`. A imagem foi criada 15 s antes do commit `f4ae30f`, mas o bundle servido já traz as cadeias dele; `f4d627a` só mexe em testes. A marca é a padrão do Esclari (`cor` nula, sem logotipo nem ícone da `demo`, Tinta e Papel, zero ocorrências de "univag"): **sem divergência com a Univag**. A busca por `demo` devolveu só o slug `demo`.

## 2. Quem cita `figuras/telas` (tarefa 1.3)

```
$ grep -rn 'figuras/telas' docs src README.md --include=*.md --include=*.mjs --include=*.puml --include=*.html | grep -v 'docs/requisitos-abnt-v1\|openspec/changes/archive'
docs/README.md:30:| `figuras/` | Telas do protótipo, em `figuras/telas/` |
README.md:15:![Assistente do protótipo ...](docs/figuras/telas/assistente-claro.png)
$ git status --short docs/figuras/telas | wc -l
0
```

Antes do apply, os capítulos 04 e 06 também citavam a pasta; agora não citam (`grep -c` dá 0 nos dois). Os dois que restam são da `docs-fechamento`. Nada de `docs/figuras/telas/` foi apagado ou alterado.

## 3. O que foi criado na `demo` (tarefas 2.1 a 2.3)

Os scripts só citam o slug `demo`, não abrem `.env` e não chamam `DELETE` (`grep -n "DELETE\|\.delete(\|\.env" *.mjs` na pasta dos scripts: sem ocorrência; `SLUG = 'demo'` é a única instituição). O Mailpit foi consultado só com `to:<endereço exato>@demo.esclari`, sem listar a caixa e sem apagar nada. O navegador foi o Chromium embutido do Playwright de `D:\Repos\esclari\web\node_modules`, em contexto novo, sem as ferramentas `mcp__claude-in-chrome__*`. O limite de 5 acessos por minuto foi tratado com espera.

A `demo` **já existia**, e `preparar-e2e.mjs` não foi executado. Ela já tinha resíduos de e2e e de uso manual, que **não foram alterados**: 7 chamados (`ESC-000001` a `ESC-000007`, títulos fictícios sobre boleto), cerca de 16 cursos e 16 alunos "e2e" (e-mails `@e2e.esclari`) e os setores e categorias de partida. A conta de gestor da `demo` (Admin Demo) também já existia.

Criado ou garantido por mim, com nomes fictícios:

- Setores "Secretaria Acadêmica", "Coordenação de ADS" e "Coordenação de Administração". Cursos "Análise e Desenvolvimento de Sistemas" e "Administração", cada um com a coordenação como `setorCoordenacaoId`.
- Categorias "Financeiro" e "Documentos e declarações". Um fluxo publicado (v1) para cada uma. O de Financeiro tem dois caminhos: curso ADS e turno Noturno vai para a Secretaria Acadêmica, com 24 h e depois a coordenação do curso; o padrão vai para a Secretaria Acadêmica.
- Usuários (CPF da série fictícia `000.000.0NN-DD`, e-mails `@demo.esclari`): Alessandra Duarte (atendente, setores Triagem e Secretaria Acadêmica), Alexandre Lima (aluno, duas matrículas: ADS e Administração, `DEMO0001` e outra) e Aline Prado (aluna). As matrículas entraram por CSV, pela importação do gestor.
- Dois artigos fictícios, ativos: "Como emitir a segunda via do boleto" (Financeiro) e "Como pedir a declaração de matrícula" (Documentos e declarações).
- A senha do gestor da `demo` foi **redefinida pelo fluxo de primeiro acesso por link**, porque o Mailpit não tinha mensagem para `@demo.esclari` e a senha dele era desconhecida (pergunta 1).

Chamados de prova (a IA do contêiner respondeu às perguntas, e não foi preciso tocar na chave, no `.env`, em Integrações nem em Aparência; ver o número de perguntas na seção 6, item 9):

| Número | Como nasceu | Estados |
| --- | --- | --- |
| `ESC-000008` | Alexandre, pela conversa, com "Falar com atendente" (escolha da matrícula ADS), categoria Financeiro | Aberto → `POST /api/chamados/{n}/assumir` (F2, Em atendimento) → resposta pública com `aguardaAluno` (F3, Aguardando aluno) → resposta do aluno em `POST /api/chamados/{n}/mensagens` (F4, Em atendimento) → `POST /api/chamados/{n}/resolver` (F5, Resolvido). Termina Resolvido, sem confirmar, para a captura de "Confirmar resolução" e "Rejeitar resolução" |
| `ESC-000009` | Aline, por `POST /api/atendimento-direto` | Aberto, na fila |
| `ESC-000010` | Alexandre (matrícula de Administração), por `POST /api/atendimento-direto` | Aberto → `assumir` (F2) → uma resposta pública: Em atendimento |

## 4. Capturas e conferência (tarefas 2.4 a 2.6)

Chromium headless, tema claro, `deviceScaleFactor` 1, PNG da viewport, com o `addInitScript` que marca o tutorial como visto (menos nas capturas do tutorial). Cada imagem foi lida (Read) depois de gerada. Em todas: nenhum dado real, nenhum e-mail ou CPF real, nenhuma aba do navegador, marca padrão do Esclari, `demo` como única instituição. Duas imagens foram refeitas porque o rodapé fixo cortava o conteúdo (`chamado-aluno`, que ficou em 1440×1200, e `chamado-equipe`, em 1440×1120), e uma foi refeita por mostrar o campo "Eventos" sobreposto ao título (`chamado-equipe-celular`, com "Eventos" desmarcado). O diálogo "Falar com atendente" foi refeito com a matrícula escolhida e, depois da revisão independente, de novo com a escolha do assunto (seção 10). `usuarios` também foi refeita depois da revisão (seção 10, C1).

Observações da leitura, que valem para o capítulo:

- `fila`, `chamados-gestor`, `indicadores`, `tema-*`, `escolha-do-tema`, `barra-*` e `pular-para-o-conteudo` mostram os 7 chamados antigos de e2e (títulos fictícios) ao lado dos 3 criados no apply. O `indicadores` mostra "Amostra pequena" e 7 chamados em atraso, por causa deles.
- `usuarios`: **esta observação foi corrigida na seção 10 (C1).** A primeira versão da captura foi filtrada por `demo.esclari` e mostrava o CPF `123.456.***-**` (mascarado aqui) da conta de gestor que já existia na `demo`; o registro dizia que ele era "de teste, não de pessoa real", e isso não tinha prova (o número passa nos dígitos verificadores e está fora da série `000.000.00N-DD` da D2). A captura foi refeita só com a série fictícia `000.000.0NN`. `tipos` conta 18 alunos e `cadastros` conta 18 cursos, por causa dos resíduos de e2e.
- `chamado-aluno`, `chamado-equipe` e `chamados-gestor` mostram nomes, e-mail e a matrícula `DEMO0001` fictícios.
- `menu-atendente-e-gestor` é a composição de dois recortes da barra lateral. Os menus mostram "Aparência" e "Integrações", que são além do MVP; as telas delas não foram abertas.
- A tela da liderança de semestre ("Enviar à liderança") não foi capturada: exigiria uma turma com líder cadastrado.

Arquivos finais, figuras e tamanhos (`stat`, tarefa 2.6). O total é 3,4 MB em 42 PNG, o maior tem 166 KB (nenhum passa de 600 KB), e não foi preciso otimizar (`test -d D:/Repos/esclari/web/node_modules/sharp` deu "não": o `sharp` não existe, então ficou o PNG do Playwright, como a tarefa 2.6 prevê):

| Figura | Arquivo (`docs/figuras/sistema/`) | Tamanho em px | Peso | Conferência (Read) |
| --- | --- | --- | --- | --- |
| 4.2 | `escolher-instituicao.png` | 1440x900 | 18 KB | ok |
| 4.3 | `entrar.png` | 1440x900 | 45 KB | ok |
| 4.4 | `primeiro-acesso.png` | 1440x900 | 45 KB | ok |
| 4.5 | `tutorial-boas-vindas.png` | 1440x900 | 66 KB | ok |
| 4.6 | `assistente-inicio.png` | 1440x900 | 57 KB | ok |
| 4.7 | `assistente-resposta.png` | 1440x900 | 68 KB | ok |
| 4.8 | `assistente-apos-nao.png` | 1440x900 | 70 KB | ok |
| 4.9 | `assistente-sem-resposta.png` | 1440x900 | 58 KB | ok |
| 4.10 | `falar-com-atendente.png` | 1440x900 | 89 KB | ok; refeita na seção 10 (W2): escolha do assunto e matrícula escolhida |
| 4.11 | `assistente-chamado-aberto.png` | 1440x900 | 74 KB | ok |
| 4.12 | `minhas-solicitacoes.png` | 1440x900 | 46 KB | ok |
| 4.13 | `chamado-aluno.png` | 1440x1200 | 91 KB | ok; refeita em 1200 px de altura |
| 4.14 | `assistente-celular.png` | 360x780 | 55 KB | ok |
| 4.15 | `solicitacoes-celular.png` | 360x780 | 33 KB | ok |
| 4.16 | `chamado-aluno-celular.png` | 360x780 | 53 KB | ok |
| 4.17 | `fila.png` | 1440x900 | 127 KB | ok; traz os 7 chamados antigos de e2e |
| 4.18 | `chamado-equipe.png` | 1440x1120 | 114 KB | ok; refeita em 1120 px de altura, com "Eventos" desmarcado |
| 4.19 | `fila-celular.png` | 360x780 | 62 KB | ok; traz os 7 chamados antigos de e2e |
| 4.20 | `chamado-equipe-celular.png` | 360x780 | 47 KB | ok; refeita com "Eventos" desmarcado |
| 4.21 | `menu-atendente-e-gestor.png` | 580x900 | 48 KB | ok; composição de dois recortes |
| 4.22 | `indicadores.png` | 1440x900 | 161 KB | ok; números dos chamados de teste, "Amostra pequena" |
| 4.23 | `chamados-gestor.png` | 1440x900 | 162 KB | ok; traz os 7 chamados antigos de e2e |
| 4.24 | `artigos.png` | 1440x900 | 67 KB | ok |
| 4.25 | `documentos.png` | 1440x900 | 55 KB | ok; estado vazio |
| 4.26 | `usuarios.png` | 1440x900 | 65 KB | ok; refeita na seção 10 (C1): busca `000.000.0`, só as 3 contas da série fictícia |
| 4.27 | `tipos.png` | 1440x900 | 70 KB | ok; 18 alunos contam os resíduos de e2e |
| 4.28 | `matriculas.png` | 1440x900 | 77 KB | ok |
| 4.29 | `cadastros.png` | 1440x900 | 61 KB | ok; 18 cursos contam os resíduos de e2e |
| 4.30 | `editor-de-fluxos.png` | 1440x900 | 70 KB | ok |
| 4.31 | `testar-o-fluxo-dialogo.png` | 1440x900 | 88 KB | ok |
| 4.32 | `testar-o-fluxo.png` | 1440x900 | 85 KB | ok; resultado do teste (ADS, 3º semestre, noturno) |
| 4.33 | `gerir-celular.png` | 360x780 | 30 KB | ok |
| 6.1 | `tema-claro.png` | 1440x900 | 129 KB | ok; traz os 7 chamados antigos de e2e |
| 6.2 | `tema-escuro.png` | 1440x900 | 133 KB | ok; traz os 7 chamados antigos de e2e |
| 6.3 | `tema-preto.png` | 1440x900 | 105 KB | ok; traz os 7 chamados antigos de e2e |
| 6.4 | `escolha-do-tema.png` | 1440x900 | 131 KB | ok; menu aberto sobre a fila |
| 6.5 | `barra-lateral-recolhida.png` | 1440x900 | 124 KB | ok; traz os 7 chamados antigos de e2e |
| 6.6 | `barra-lateral-768.png` | 768x900 | 123 KB | ok; traz os 7 chamados antigos de e2e |
| 6.7 | `barra-inferior-767.png` | 767x900 | 104 KB | ok; traz os 7 chamados antigos de e2e |
| 6.8 | `tutorial-passo-assistente.png` | 1440x900 | 69 KB | ok |
| 6.9 | `tutorial-celular.png` | 360x780 | 38 KB | ok |
| 6.10 | `pular-para-o-conteudo.png` | 1440x900 | 129 KB | ok; foco depois de um Tab |

O diagrama é a Figura 4.1, `docs/diagramas/fluxo-principal.png`, 3415x2464, 103 KB. Todas as 42 capturas são citadas por um dos dois capítulos (nenhuma sobra).

## 5. Capítulos e diagrama (tarefas 3.1 a 5.2)

```
$ f=docs/04-projeto-de-interface.md
$ grep -c 'figuras/telas' $f      -> 0
$ grep -c 'prototipo-v1-one' $f   -> 1
$ grep -c 'triagem' $f            -> 0   (só aparece "Triagem", o nome do setor de partida, na descrição da Figura 4.29)
$ laço test -f nas 33 referências ](figuras/...) e ](diagramas/...) do 04 -> 33 ok, nenhum FALTA
$ grep -c '^Figura 4\.' $f        -> 33    (imagens: 33)
$ f=docs/06-template-padrao-da-aplicacao.md
$ grep -c 'GLPI\|Bootstrap' $f    -> 0
$ grep -c 'a preencher' $f        -> 1    (justificativa das cores, ver a pergunta 2)
$ laço test -f nas 10 referências do 06 -> 10 ok; grep -c '^Figura 6\.' -> 10 (imagens: 10)
$ grep -c 'detach\|(A)\|triagem\|Administrador' src/diagramas/fluxo-principal.puml -> 0
$ IDs UC-xxx e RF-xxx do .puml, conferidos um a um contra `| UC-xxx |` e `| RF-xxx |` do capítulo 02 -> todos existem; as transições citadas (F1 a F7, F9, F10 e F12) são do Quadro 2.6
$ curl -X POST --data-binary @src/diagramas/fluxo-principal.puml ... http://localhost:8085/png -> 200
```

Leitura do PNG do fluxo principal (Read, 3415x2464): moldura `act Fluxo principal` no alto; raias na ordem Aluno, Esclari, Equipe e Gestor; um `start` e quatro `stop` (acesso recusado, resolvida pelo autoatendimento, encerrada pelo aluno e o final do gestor), todos fins de atividade (AT1), sem fim de fluxo; decisões com guardas `[sim]` e `[não]` (AT2); sem `(A)` e sem `detach` (AT3). O laço da rejeição (F6) e o laço de encaminhar (F9) voltam ao início do atendimento. A primeira versão tinha a decisão "Pede para falar com um atendente?" com o ramo `[sim]` vazio e a troca de raia no ramo `[não]`, e o PlantUML desenhou o `[sim]` atravessando o `stop`; foi corrigida com uma ação em cada ramo e o PNG foi gerado de novo.

Os valores do capítulo 06 vieram do código, com o arquivo de origem em cada tabela. Os hexadecimais do Quadro 6.2 e as razões do Quadro 6.3 foram calculados por script a partir dos valores `oklch` de `web/src/index.css`, e o cálculo reproduz os hexadecimais do AD-062 (Tinta `#15133A`, Papel `#F7F5EE`, fundo escuro `#0E0E18`) e a razão de 4,98:1 do erro sobre o Papel do AD-063. O quadro de componentes cruzou `ls web/src/ui` com os imports reais: todo componente é importado fora de `ui/` ao menos uma vez, exceto `separator`, que só o `sidebar` importa.

## 6. Divergências entre código, proposta e design

1. As do quadro "Correções à proposta" do `design.md` valem como estão (login por CPF, quatro temas, "Gestor", pasta `docs/figuras/sistema/`, contraste nos dois lados, quadro de componentes do cruzamento, barra inferior também no celular deitado, tutorial driver.js, `Conta › Tutorial`, paleta AD-062/063).
2. **Capturas a mais que a D3**: onze, `assistente-inicio`, `assistente-apos-nao`, `assistente-chamado-aberto`, `chamados-gestor`, `chamado-aluno-celular`, `fila-celular`, `chamado-equipe-celular`, `gerir-celular`, `testar-o-fluxo-dialogo`, `barra-lateral-recolhida` e `tutorial-passo-assistente`. Todas entram nos capítulos. As telas de equipe e de gestor no celular ilustram o RNF-02.
3. **Alturas**: `chamado-aluno` (1200 px) e `chamado-equipe` (1120 px) saíram da altura de 900 px da D2, porque o rodapé fixo escondia os botões "Rejeitar resolução" e as ações.
4. **Prazos no diagrama**: a D5 previa a ação "Esperar o fim do prazo ...". No `fluxo-principal.puml` o prazo da etapa (F10) e os de 7 dias (F7, F12) ficaram em uma nota ao lado de "Fechar o chamado", porque três ramos de espera dentro do laço da rejeição deixariam o desenho ilegível. A linha do `docs/README.md:69` (desvio do evento de tempo) continua valendo para o `roteamento-por-fluxo`; o `fluxo-principal` não a contradiz.
5. **Aviso da liderança**: está no texto (passo 3 e A3 do UC-203) e no diagrama, mas não tem captura, porque a `demo` não tem turma com líder.
6. **Tutorial**: não tem RF nem UC no capítulo 02 (a especificação dele está só no repositório do produto, `tutorial-de-primeiro-acesso`). O Quadro 4.1 marca "—".
7. **"Em 7 passos"** do tutorial é o do aluno que está no assistente; o número muda com o tipo de usuário.
8. **Resíduos de e2e na `demo`** aparecem em várias capturas (seção 4) e não foram alterados.
9. **Perguntas ao provedor de IA**: a D2 dizia "uma pergunta só". Pelos scripts e pelos horários das capturas foram **ao menos cinco**: "Como emito a segunda via do boleto?" quatro vezes (um teste do provedor e três sessões de captura do aluno) e "Qual é o horário de funcionamento da biblioteca aos sábados?" uma vez (`assistente-sem-resposta`); uma reexecução de script pode ter enviado mais, e a `demo` não tem rota de listagem para contar. Todas com texto fictício, sem dado pessoal, e a lacuna que a D2 previa (provedor com falha) não ocorreu. Na seção 10 (W2) foi mais uma: "Preciso de uma declaração de que meu boleto está pago, para entregar no estágio. Quem me atende?", que deixou uma conversa nova do Alexandre sem chamado.

## 7. Para a `docs-fechamento`

Nada abaixo foi editado por esta change.

- `docs/README.md:13` (item 5 do índice) diz "fluxo principal e telas do protótipo": passa a ser "telas do produto". O item 7 (Template padrão da aplicação) pode ficar.
- `docs/README.md:30` (linha `figuras/` do quadro de pastas): hoje só cita `figuras/telas/` (protótipo); precisa citar `figuras/sistema/` (capturas do produto na `demo`, 09/12/2026) e dizer que `figuras/telas/` é histórico.
- `docs/README.md:69` (desvio do evento de tempo): vale para o `roteamento-por-fluxo`. O `fluxo-principal` usa uma nota para os prazos; se o dono quiser, a linha passa a citar os dois diagramas.
- `README.md:15`: a imagem do topo é `docs/figuras/telas/assistente-claro.png` (protótipo). Pode virar `docs/figuras/sistema/assistente-resposta.png` (Figura 4.7), com legenda do produto.
- `docs/01-documentacao-de-contexto.md:71` aponta o capítulo 04 como "Prototipar o fluxo principal e publicar o protótipo navegável". O capítulo ainda guarda o link do protótipo, em "Protótipo (histórico)"; o texto do objetivo pode citar também as telas do produto.
- `docs/02-especificacao-do-projeto.md:47` continua dizendo que o capítulo 10 não foi reescrito; esta change não mexe nisso. O tutorial de primeiro acesso não tem requisito no capítulo 02.
- **Exportar CSV na fila do atendente.** O RF-805 diz "para quem tem acesso a todos os chamados", e no Quadro 2.9 a função `chamados.ver_todos` (que inclui exportar a lista) é "não" para o Atendente, mas o UC-510 lista o Atendente como ator. No produto, o botão "Exportar CSV" aparece na fila do atendente (Figura 4.17) e `GET /api/chamados/exportar` devolve 200 (`text/csv`) para a sessão do atendente da `demo` e para a do gestor (conferido só pelo status, sem guardar o corpo). Depois da revisão (seção 10, W4), o capítulo 04 só descreve o que a captura mostra, sem citar o RF-805 na Figura 4.17. Cabe à `docs-fechamento` decidir se o capítulo 02 passa a dizer que o atendente exporta, ou se o produto deve recusar.
- Nomes finais: capturas em `docs/figuras/sistema/` (seção 4); Figuras 4.1 a 4.33 no capítulo 04 e 6.1 a 6.10 no capítulo 06; Quadros 4.1 e 6.1 a 6.5. Nenhum outro capítulo cita figura ou quadro dos capítulos 04 e 06 (`grep` por `Figura 4.`, `Figura 6.`, `Quadro 4.` e `Quadro 6.` fora deles dá 0).

## 8. Perguntas em aberto para o dono

1. Pode-se manter a senha do gestor da `demo` redefinida pelo primeiro acesso? Se não, qual conta usar.
2. A justificativa da escolha das quatro cores da marca (campo do capítulo 06, ainda "[a preencher pelo grupo]") está em algum documento do grupo além do AD-062 e do AD-063? Os dois só registram o papel das cores e a recusa do vermelho como cor de ação.
3. O último passo do tutorial diz "Conta › Tutorial", e no computador o item está no menu do usuário, no rodapé da barra lateral. É para corrigir no produto? O capítulo 06 não repete o texto do passo.
4. A `demo` ficou com 3 contas, 2 artigos, 3 chamados, 3 setores, 2 cursos, 2 categorias com fluxo publicado e uma conversa sem chamado (a da escolha do assunto, seção 10), criados para as capturas, além dos resíduos de e2e que já havia. Mantém ou limpa? Se quiser capturas sem os 7 chamados antigos (fila, indicadores), é preciso limpar a `demo` pelo produto ou pelo banco, e o apply as refaria.
5. Quer a tela da liderança de semestre ("Enviar à liderança")? Exige uma turma com líder cadastrado na `demo`.
6. A validação com o cliente continua **pendente**: o capítulo 04 mantém os quatro campos "[a preencher pelo grupo]".

## 9. Check do repositório (tarefa 6.2)

Rodado em 09/12/2026, no fim do apply:

```
$ node .claude/scripts/check-docs.mjs
(a) diagramas alterados: 2
(b) nome antigo: 0 ocorrência(s) em 138 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 49 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 0 diagrama(s) de classes alterado(s)
CHECK OK
```

(O item (a) conta o `fluxo-principal` e o `plataforma-multi-instituicao`, este da `docs-fechamento`.)

```
$ openspec list
Changes:
  docs-interface-e-template     ✓ Complete    just now
  docs-fechamento               19/24 tasks   4m ago
```

## 10. Correções pós-revisão

Uma revisão independente achou 1 CRITICAL, 4 WARNING e 3 SUGGESTION. As correções foram feitas em 09/12/2026, com as mesmas regras do apply: só a instituição `demo`, nada commitado, nada arquivado, `docs/requisitos-abnt-v1/` e o capítulo 02 intactos. Os scripts temporários ficaram em `$CLAUDE_JOB_DIR/tmp/interface/` (`fix-usuarios.mjs`, `varre-cpf.mjs`, `controle-cpf.mjs`, `assunto.mjs`).

| Achado | Correção |
| --- | --- |
| C1 | `usuarios.png` refeita só com a série fictícia; 42 capturas relidas; texto, alt text e registro corrigidos |
| W1 | Quadro 6.5 refeito (Popover, Calendar e Input de data) pelo uso real |
| W2 | Escolha do assunto capturada na `demo`; o `falar-com-atendente.png` agora mostra assunto e matrícula |
| W3 | Figura 4.11: "prazo da etapa" virou meta de primeira resposta |
| W4 | "Exportar CSV" descrito neutro; RF-805 saiu da linha 4.17; divergência abaixo |
| Sugestões | `--primary`, UC-309 e a barra do celular corrigidos |

### C1. CPF fora da série fictícia em `usuarios.png`

A primeira captura mostrava o CPF da conta de gestor que já existia na `demo` (`123.456.***-**`, mascarado aqui). O número passa nos dígitos verificadores e está fora da série `000.000.00N-DD` da D2; o registro dizia que "não é de pessoa real" sem prova, e a afirmação foi retirada (seção 4). Como a conta existia antes do apply, o número vem da preparação de e2e do produto (o `docs/07` e os testes do produto o usam como fixture), mas isso mostra o uso como dado de teste e não prova que ele não pertence a alguém.

Correção, sem desfocar nem cortar nada: a tela de Usuários tem busca por nome, CPF ou e-mail, e a captura foi refeita buscando `000.000.0`, que só casa com as contas criadas por mim. A conta do Admin simplesmente não está na lista:

```
$ node fix-usuarios.mjs
Alessandra Duarte  000.000.011-63  alessandra.duarte@demo.esclari  Atendente · Triagem, Secretaria Acadêmica
Alexandre Lima     000.000.021-35  alexandre.lima@demo.esclari     Aluno
Aline Prado        000.000.031-07  aline.prado@demo.esclari        Aluno
CPFs na tela: 000.000.011-63 000.000.021-35 000.000.031-07 | fora da serie 000.000: 0
foto usuarios 1440x900 /demo/usuarios
```

Conferência de todas as capturas, em duas frentes:

1. **Varredura do texto de 19 telas** (visitante, aluno A e B, atendente e gestor; todas as rotas das capturas, com texto visível, valores de campos, `title` e `aria-label`; a busca era por CPF com máscara e por 11 dígitos):

```
$ node varre-cpf.mjs
... (19 linhas, uma por rota)
TOTAL fora da serie 000.000: 0
$ node controle-cpf.mjs        # controle positivo: a lista de usuários SEM filtro
controle positivo, usuarios sem filtro: CPF-like 20 fora da serie: 17
```

As duas únicas rotas com um "CPF" são `/demo` e `/demo/primeiro-acesso`, e são o exemplo do campo (`Ex.: 000.000.000-00`), que está na série. O controle positivo mostra que a varredura enxerga CPF quando há (17 fora da série na lista sem filtro, dos resíduos de e2e).

2. **Releitura visual (Read) das 42 capturas**, uma a uma, procurando CPF em qualquer lugar. Resultado: o único CPF que aparece em captura é o da série `000.000.0NN` em `usuarios` (3 contas) e o exemplo `000.000.000-00` em `entrar` e `primeiro-acesso`. Diálogos, menus, tutorial e o resultado do teste do fluxo (abertos por clique, fora da varredura de texto) só foram conferidos a olho, e nenhum mostra CPF. `chamados-gestor`, `fila*`, `chamado-*` e `matriculas` mostram nome, e-mail, matrícula `DEMO0001` e títulos fictícios, sem CPF; `matriculas` só mostra o cabeçalho do modelo CSV, sem linha de dado.

Texto: o capítulo 04 (Figura 4.26) agora diz que a busca é por `000.000.0` e que as demais contas, inclusive a do gestor, ficaram de fora porque o CPF delas não segue a série; o alt text deixou de falar em "um gestor". O `usuarios.png` antigo foi sobrescrito, e como `docs/figuras/sistema/` nunca foi commitado (`git log --all -- docs/figuras/sistema` dá 0 linhas), o PNG com o CPF não está em nenhum histórico deste repositório.

**Achado para o dono (fora desta change):** o mesmo CPF aparece em texto no `docs/07-programacao-de-funcionalidades.md:92` (como "Usuário de demonstração", com a frase "não pertence a pessoa nenhuma") e em três arquivos da change arquivada `docs-funcionalidades-e-testes` (`design.md:129`, `registro-do-apply.md:201`, `tasks.md:40`). Não foram tocados. Se a regra da D2 vale para a documentação, a `docs-fechamento` pode trocar o exemplo por um CPF da série `000.000.00N-DD`. Os scripts temporários fora dos repositórios (`prep1.mjs`, `estado.json`) também guardam esse CPF, porque foi com ele que entrei na `demo` pelo primeiro acesso; ficam fora dos repositórios.

### W1. Quadro 6.5 (Popover e Calendar)

Cruzamento feito de novo com `grep` pelas importações de `ui/popover` e `ui/calendar` e pelos usos reais em `web/src`:

```
Popover:  Autenticado.tsx:93 (menu Tema)  ·  acesso/Conta.tsx:44 (menu Tema no celular)
          administracao/fluxos/EscolhaMultipla.tsx:78 (curso, semestre, turno e modalidade, via EditorDeCondicoes)
          Periodo.tsx:19 (calendário da validade do artigo)
Calendar: Periodo.tsx:27, e o Periodo só é usado em conhecimento/Artigos.tsx:213
Datas:    indicadores/Indicadores.tsx:208,212 e chamados/Busca.tsx:133,135 usam <Input type="date">
```

O Quadro 6.5 já não diz que Popover e Calendar servem ao período dos indicadores: o Popover cobre o menu Tema, as escolhas múltiplas do editor de fluxos e a validade do artigo; o Calendar só aparece na validade do artigo; o período dos indicadores e os filtros da fila usam o campo `date` nativo (linha de Input).

### W2. Escolha do assunto (UC-204, RF-302)

A tela existe: o diálogo mostra "Sobre o que é seu pedido?" quando o assistente sugere ao menos dois assuntos (`Transferencia.Opcoes` exige duas categorias que não sejam a padrão; a `demo` tem exatamente duas, Financeiro e Documentos e declarações). O botão "Falar com atendente" fica desabilitado até a escolha (`podeConfirmar`, `assuntoPendente`). Com a pergunta ambígua "Preciso de uma declaração de que meu boleto está pago, para entregar no estágio. Quem me atende?" (Alexandre, matrícula DEMO0001), o diálogo trouxe "Documentos e declarações", "Financeiro" e "Outro assunto" (a categoria padrão "Não classificado") e a escolha da matrícula. Funcionou na primeira tentativa. O diálogo foi aberto, fotografado e fechado sem confirmar: **nenhum chamado foi criado**, só ficou uma conversa nova do Alexandre na `demo` (mais uma pergunta ao provedor de IA, seção 6, item 9).

A captura mostra assunto e matrícula juntos, então substituiu o `falar-com-atendente.png` (a Figura 4.10 e o número ficam; ninguém precisou ser renumerado, e o total continua em 42 PNG). O capítulo 04 explica o assunto (RF-302), o Quadro 4.1 liga a Figura 4.10 a UC-203 a UC-205 e RF-301 a RF-303, e o passo 3 do fluxo já citava o assunto. A escolha do assunto nunca esteve na lista "Não aparecem" do capítulo 04 (`docs/04`, parágrafo depois do Quadro 4.1); ela só faltava como captura, e agora está capturada, então a lista não precisou mudar.

### W3. Prazo no cartão do chamado aberto

`TransferirConversa.cs:26` devolve `prazos.PrimeiraRespostaHoras`, a meta de primeira resposta (24 horas por padrão, BR-D6 e BR-J6; Quadro 2.11), e não o prazo da etapa do fluxo (F10, que é outro conceito: a etapa vence e o chamado sobe). A Figura 4.11 diz agora "em quanto tempo a equipe responde (a meta de primeira resposta, de 24 horas por padrão, BR-D6 e Quadro 2.11)", e o alt text fala em "meta de resposta de 24 horas".

### W4. "Exportar CSV" na fila do atendente

O capítulo 04 só descreve o que a captura mostra: o botão aparece para o atendente e gera um arquivo sem as colunas de nome, CPF, e-mail e matrícula do aluno. Essa última parte vem do código, não do RF-805 nem da execução: o registro `Linha` de `Esclari.Api/Chamados/Consulta/ExportarChamados.cs:37-38` tem só número, título, estado, setor, categoria, categoria original, responsável, curso, semestre, as datas (criação, primeira resposta, resolução, fechamento), motivo, reaberturas e encaminhamentos. Eu só conferi o status 200 da rota; o corpo do CSV não foi lido nem guardado. O RF-805 saiu da linha 4.17 do Quadro 4.1 (que mantém UC-301, UC-510, RF-403, RF-804 e RF-419). O capítulo 02 não foi editado.

**Achado para o dono, ainda aberto.** O próprio capítulo 02 se contradiz: o RF-805 ("para quem tem acesso a todos os chamados") e o Quadro 2.9 (`chamados.ver_todos` inclui exportar, "não" para o Atendente) dizem que o atendente não exporta, mas o UC-510 lista o Atendente como ator e o fluxo alternativo A1 (`docs/02:1184`) diz que o Atendente abre a "Fila" e que "a mesma exportação vale dentro desse recorte (BR-A5)". O produto segue o UC-510: `GET /api/chamados/exportar` devolve 200 para o atendente e para o gestor (seção 7). A BR-A10 diz que a liderança de semestre não exporta, e o código concorda (`ExportarChamados.cs:45` devolve 403 "A exportação não está disponível para a liderança de turma."); o Quadro 4.1 chama o perfil da fila de "Atendente e líder", e a sessão de líder não foi testada (a `demo` não tem turma com líder). A `docs-fechamento` decide qual dos três textos do capítulo 02 vale, ou se o produto muda.

### Sugestões

- `docs/06`, tokens: "`--primary` igual a `--foreground`" só vale no tema claro (`index.css:22` e `:9`). Agora o texto diz que, no escuro e no preto, `--primary` é o Papel (`oklch(0.970 0.010 94)`, `index.css:66`), próximo do texto (`oklch(0.95 0.008 94)`, `index.css:53`).
- `docs/04`, Quadro 4.1: a Figura 4.18 cita UC-309 (a figura descreve "Duplicado"), e o intervalo passou de UC-302 a UC-308 para UC-302 a UC-309.
- `docs/04`, Figura 4.20: a captura é de um chamado Resolvido e a barra mostra só "Mais" (a folha chama "Mais ações", `ChamadoDetalhe.tsx:333`). A frase passou a dizer isso, e que com o chamado Aberto a barra traz também a ação principal, "Assumir" (`revisao.test.tsx:130-131`).

### Check depois das correções

```
$ node .claude/scripts/check-docs.mjs
(a) diagramas alterados: 2
(b) nome antigo: 0 ocorrência(s) em 138 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 49 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 0 diagrama(s) de classes alterado(s)
CHECK OK
$ openspec list
Changes:
  docs-interface-e-template     ✓ Complete    just now
  docs-fechamento               ✓ Complete    13m ago
$ ls docs/figuras/sistema | wc -l                               -> 42
$ grep -c '^Figura 4\.' docs/04-projeto-de-interface.md          -> 33 (imagens: 33)
$ referências ](figuras/...) dos capítulos 04 e 06, test -f     -> 42 arquivos distintos, nenhum FALTA
```

Pendências: as duas do dono acima (CPF em `docs/07` e na change arquivada; RF-805, Quadro 2.9 e UC-510). A validação com o cliente continua pendente, como na seção 8.
