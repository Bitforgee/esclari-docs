# Design

## Context

Motivação e recorte: ver `proposal.md`. Este design fixa a numeração, o catálogo, o mapa dos UC antigos e a ordem do trabalho, e registra o que a leitura do repositório mostrou de diferente do proposal. Conferido em 09/12/2026, com o código em `39b9d70`, o commit que o capítulo 02 cita. O código já está 8 commits à frente de `39b9d70` (painel de indicadores e `soLideranca` no login). Em `Retratos/rotas.txt`, `App.tsx`, `Chamados/`, `Assistente/` e `Agendador.cs` só muda `Retratos/sucessos.txt`; o login (`Acesso/Login.cs`, `Eu.cs`, `CodigoDeEntrada.cs`) e os indicadores mudaram. A conferência continua em `39b9d70`, e as tarefas do UC-101 e do UC-509 leem também o que mudou depois.

**O que o repositório mostra e o proposal não dizia:**

| Ponto | Situação em 09/12/2026 | Efeito |
|---|---|---|
| Citações a UC fora do capítulo 02 | Só `docs/05` (UC-01, UC-02, UC-06, UC-07), `README.md` ("22 casos de uso") e quatro PlantUML (`casos-de-uso`: 22; `fluxo-principal`: UC-22; `sequencia-atendimento`: UC-07; `sequencia-conversa`: UC-02 duas vezes). Os capítulos 04, 07, 08 e 10 não citam nenhum | A troca mecânica é pequena; o proposal listava 04, 07, 08 e 10 por engano |
| Quadro 2.12 | Já é "UC novo × UC antigo", mas o "antigo" é o da versão 1 (12 UC, em `requisitos-abnt-v1/`) | O mapa da versão 1 sai do texto e fica no git, como o dos RF; o novo mapa é dos 22 UC atuais para os novos |
| Pré-condição | A introdução dos quadros diz que a função do ator *não* aparece como pré-condição (RNF-05, RNF-13, RNF-15) | Contradiz a dimensão "Autorização" do proposal: ver D4 |
| Status | O capítulo diz que todos os UC estão "Proposto", porque só havia protótipo | Os 63 RF estão "Desenvolvido" (Quadro 2.2): ver D6 |
| RF sem UC | Com os UC do proposal, ficariam sem UC o RF-704 (desativar usuário), o RF-308 (atendimento direto), o RF-415 (intervir) e a parte do gestor do RF-103 (redefinir a verificação em duas etapas) | O catálogo do D2 acrescenta um UC e encaixa os outros três como fluxos |
| Rotinas | O agendador tem 9 tarefas (`Tipo`): conversa, lembrete, aguardando, chamado, subir, atraso, validade, email e push. As duas últimas só enviam o que as outras enfileiram | 7 UC de rotina; e-mail e push não são UC (D7) |

## Goals / Non-Goals

**Goals:**

- Todo RF do Quadro 2.2 é citado por pelo menos um UC, e todo UC cita só RF, RNF, BR e F que existem.
- Nenhum ID de UC novo coincide com um antigo, e o check do repositório prova isso a cada turno.
- Cada UC pode ser conferido em um arquivo do código (rota, tela ou tarefa agendada).

**Non-Goals:**

- Reescrever os capítulos 04, 05, 07 e 08 além da troca dos IDs. O texto deles segue as changes 4 a 6.
- Casos de uso "além do MVP" (operador da plataforma, Moodle, MCP, aparência, configuração da IA): vão para o anexo da `docs-fechamento`.
- Trocar IDs em `src/prototipo/`, `docs/pesquisas/`, `docs/requisitos-abnt-v1/`, `docs/relatorios-periodicos/`, `docs/acompanhamento/` e `presentation/`, que são registro histórico.
- Alterar o código do produto. Uma divergência entre código e requisito vira nota no UC, e não correção.

## Decisions

### D1. UC em série de três dígitos, uma centena por pacote

Mesma lógica do RF (decisão do dono em 09/12/2026, na `docs-requisitos-e-regras`): o ID novo precisa ser distinguível do antigo, para que uma busca prove a troca. A centena indica o pacote, e um número removido não é reutilizado. As séries do UC **não** acompanham as do RF (o RF-4xx é atendimento; o UC-3xx também, mas o UC-2xx é o aluno).

| Série | Pacote | UC |
|---|---|---|
| UC-1xx | Acesso | 4 |
| UC-2xx | Atendimento ao aluno | 9 |
| UC-3xx | Atendimento pelos setores | 10 |
| UC-4xx | Base de conhecimento | 4 |
| UC-5xx | Administração | 10 |
| UC-6xx | Rotinas automáticas | 7 |

Alternativas: continuar de UC-01 a UC-44 (o ID novo se confunde com o antigo, e nenhuma busca prova a troca); manter os 22 e só reescrevê-los (o proposal já escolheu dividir por operação, e os UC de acesso, de fluxo e de rotina não existem hoje).

### D2. Catálogo de 44 casos de uso

O proposal listava 43 operações; o catálogo acrescenta o **UC-502**, porque desativar o usuário tem efeito próprio (os chamados não fechados perdem o responsável, F13) e é o RF-704. Os demais RF sem UC viram fluxos: o RF-308 é o fluxo alternativo do UC-203, o RF-415 é a exceção "outro responsável" dos UC-303, 305 e 309, e a redefinição da verificação em duas etapas pelo gestor é um fluxo do UC-501.

| UC | Nome | Ator principal | Atores secundários | RF |
|---|---|---|---|---|
| UC-101 | Entrar no sistema | Usuário | | 101 |
| UC-102 | Criar ou refazer a senha por link | Usuário | SMTP | 102 |
| UC-103 | Ativar e desativar a verificação em duas etapas | Usuário | | 103 |
| UC-104 | Trocar a senha | Usuário | | 104 |
| UC-201 | Conversar com o assistente | Aluno | Provedor de IA | 201 a 205, 207 a 209 |
| UC-202 | Anexar arquivo à conversa | Aluno | | 206 |
| UC-203 | Falar com atendente | Aluno | | 301, 304 a 308, 501, 502 |
| UC-204 | Escolher o assunto | Aluno | | 302 |
| UC-205 | Escolher a matrícula | Aluno | | 303 |
| UC-206 | Acompanhar a solicitação | Aluno | | 417, 804 |
| UC-207 | Responder ao setor | Aluno | Web Push | 402, 405 a 407 |
| UC-208 | Confirmar ou rejeitar a resolução | Aluno | | 408 |
| UC-209 | Cancelar a solicitação | Aluno | | 409 |
| UC-301 | Consultar a fila do setor | Atendente, Líder | | 403, 804 |
| UC-302 | Assumir o chamado | Atendente, Líder | | 404 |
| UC-303 | Responder ou registrar nota | Atendente, Líder | SMTP, Web Push | 405 a 407, 414 a 416 |
| UC-304 | Aguardar o aluno | Atendente, Líder | | 401 |
| UC-305 | Resolver o chamado | Atendente, Líder | SMTP, Web Push | 408, 415, 416 |
| UC-306 | Encaminhar o chamado | Atendente | | 410 |
| UC-307 | Subir de etapa | Atendente, Líder | | 411 |
| UC-308 | Reclassificar o chamado | Atendente | | 412 |
| UC-309 | Marcar como duplicado | Atendente | SMTP, Web Push | 413, 415, 416 |
| UC-310 | Criar artigo a partir do chamado | Atendente, Líder | | 607 |
| UC-401 | Cadastrar e editar artigo | Gestor | | 601, 603 |
| UC-402 | Ativar e arquivar artigo | Gestor | | 602 |
| UC-403 | Renovar a validade | Gestor | | 605 |
| UC-404 | Cadastrar documento PDF | Gestor | | 604 |
| UC-501 | Cadastrar e editar usuário | Gestor | SMTP | 701, 103 |
| UC-502 | Desativar usuário | Gestor | | 704 |
| UC-503 | Gerenciar tipos de usuário | Gestor | | 702 |
| UC-504 | Importar matrículas | Gestor | | 703 |
| UC-505 | Gerenciar cadastros | Gestor | | 705 |
| UC-506 | Editar o fluxo de atendimento | Gestor | | 502, 503 |
| UC-507 | Testar o fluxo | Gestor | | 504 |
| UC-508 | Publicar o fluxo | Gestor | | 505 |
| UC-509 | Consultar indicadores | Gestor, Atendente, Líder | | 801 a 803 |
| UC-510 | Buscar e exportar chamados | Gestor | | 804, 805 |
| UC-601 | Abandonar conversa inativa | Sistema | | 208 |
| UC-602 | Lembrar o aluno que está sendo aguardado | Sistema | SMTP, Web Push | 416, 418 |
| UC-603 | Resolver chamado sem resposta do aluno | Sistema | | 418 |
| UC-604 | Fechar chamado resolvido sem confirmação | Sistema | | 418 |
| UC-605 | Subir chamado por prazo | Sistema | | 506 |
| UC-606 | Avisar atraso | Sistema | SMTP | 419 |
| UC-607 | Avisar validade do conhecimento | Sistema | SMTP | 605, 606 |

O ator do UC-310 vem de `CriarArtigoDoChamado.cs`: só quem tem `fila.atender` e está no setor do chamado cria o artigo; o gestor sem vínculo com o setor recebe 403, e o aluno solicitante também. Nos demais UC, o ator confere com a função que a rota exige e, nas rotinas, com o `Tipo` da tarefa; se o código mostrar outro ator, vale o código, e o catálogo é corrigido na tarefa daquele UC. Os RF 401 e 417 são transversais (cada UC de atendimento cita as transições F e grava o histórico): a coluna mostra só o UC em que eles são o objetivo, e a cobertura completa é conferida pelo script da tarefa 7.1.

### D3. `extend` para o que é condicional, `include` só para o que sempre acontece

O proposal dizia que "Falar com atendente" *inclui* escolher o assunto e a matrícula. Mas os dois passos só acontecem às vezes: o assunto, quando o assistente fica em dúvida (RF-302, BR-D4); a matrícula, quando o aluno tem mais de uma ativa (RF-303). Em UML isso é `extend`. As relações do diagrama:

- UC-202 estende o UC-201 (o aluno só anexa se quiser).
- UC-204 e UC-205 estendem o UC-203.
- UC-304 estende o UC-303 (aguardar o aluno é a resposta da equipe com a marca "aguardando", `Chamado.ResponderComoEquipe`).
- UC-203 estende o UC-201, como hoje (o chamado só abre quando a conversa não resolve).
- UC-507 estende o UC-506 (o gestor pode testar sem publicar).
- Nenhum `include`: nenhuma operação do catálogo é passo obrigatório de outra.

A mudança de "inclui" para "estende" é pequena, mas o proposal é ajustado na mesma passagem para os dois textos não se contradizerem.

### D4. A pré-condição cita a função exigida

A introdução do capítulo diz hoje que o perfil do ator não é pré-condição. Com o acesso por funções (Quadro 2.9), isso deixa de valer: o que o UC exige é uma função, e é ela que a rota confere. A introdução é reescrita, e cada UC de pessoa começa a pré-condição pela função, na forma "O usuário tem a função `fila.atender` e está vinculado ao setor do chamado". O acesso ao sistema (estar logado, RNF-05) continua fora da pré-condição. UC do aluno cita `assistente.usar`; o do gestor cita a função de `cadastros.gerenciar`, `conhecimento.gerenciar`, `usuarios.gerenciar`, `matriculas.importar` ou `tipos.gerenciar`; UC-509 e UC-510 citam `indicadores.ver` e `chamados.ver_todos`; o UC-310 cita `fila.atender` e o vínculo com o setor do chamado.

### D5. Formato do quadro de especificação

O quadro mantém as 11 linhas de hoje (Identificador, Nome, Objetivo, Ator principal, Ator secundário, Pré-condições, Fluxo principal, Fluxos alternativos, Fluxos de exceção, Pós-condições e a última), com duas mudanças:

- A última linha passa a se chamar **Requisitos e regras relacionados** e lista RF, RNF, BR e transições F. Assim o check dos IDs também confere as regras.
- Os fluxos de exceção seguem a numeração E1, E2… e citam o passo. Todo UC de atendimento tem a exceção "o chamado mudou" (conflito de versão, RNF-20); todo UC com provedor de IA ou envio de e-mail diz o que acontece quando ele falha (RNF-22 e filas com tentativas).

Os UC de rotina (UC-6xx) usam as mesmas linhas, com "Sistema" como ator e a pré-condição escrita como a consulta que o agendador faz (por exemplo, "chamado em Aguardando aluno há mais de 3 dias"); o prazo é o do Quadro 2.11.

### D6. Status do UC é o menor status dos seus RF

O texto que diz "todos como Proposto" é reescrito. Como os 63 RF estão "Desenvolvido" (Quadro 2.2), os 44 UC saem "Desenvolvido", e no diagrama todos ficam com a cor verde da legenda. A legenda continua no topo, porque a regra vale para o que vier depois. Se alguém voltar um RF a "Em desenvolvimento", o UC que o cita desce junto.

### D7. O que não vira caso de uso

- **Envio de e-mail e de push** (`EnviarEmails`, `EnviarPushes`): são filas que as outras tarefas e as ações do atendente alimentam. Aparecem como ator secundário (SMTP, Web Push) nos UC que disparam o aviso, com a exceção "falha de envio, nova tentativa" (até 5 tentativas).
- **Indexação dos trechos** (`IndexarTrechos`): passo interno dos UC-401 e UC-404, com a exceção "falha de indexação", cujo comportamento a tarefa do UC confere em `IndexarTrechos.cs` (até 5 tentativas).
- **Apagar lançamentos LTI** (`ApagarLancamentos`): além do MVP.
- **Aparência, Moodle, IA e MCP**: as quatro funções "além do MVP" do Quadro 2.9.

### D8. O mapa dos 22 UC atuais para os novos fica no Quadro 2.12

O Quadro 2.12 passa a ser o catálogo do D2, com a coluna **UC antigo**, entre os comentários `<!-- ids-antigos: início -->` e `<!-- ids-antigos: fim -->` que o check já ignora. O destino principal de cada UC antigo:

| Antigo | Novo | Antigo | Novo | Antigo | Novo |
|---|---|---|---|---|---|
| UC-01 | UC-201 | UC-09 | UC-308 | UC-17 | UC-505 |
| UC-02 | UC-203 | UC-10 | UC-401 | UC-18 | UC-505 |
| UC-03 | UC-206 | UC-11 | UC-401 | UC-19 | UC-506 |
| UC-04 | UC-209 | UC-12 | UC-402 | UC-20 | UC-509 |
| UC-05 | UC-208 | UC-13 | UC-402 | UC-21 | UC-601 |
| UC-06 | UC-303 | UC-14 | UC-501 | UC-22 | UC-604 |
| UC-07 | UC-305 | UC-15 | UC-504 | | |
| UC-08 | UC-306 | UC-16 | UC-502 | | |

Destinos secundários, só no quadro: UC-03 → UC-207 (a resposta do aluno); UC-06 → UC-302 e UC-304; UC-19 → UC-507 e UC-508 (a "regra de roteamento" virou fluxo, com teste e publicação). Os UC-101 a 104, 202, 204, 205, 301, 310, 403, 404, 503, 510, 602 a 603 e 605 a 607 não têm UC antigo (a coluna mostra "—"). O mapa antigo, da versão 1 para a 2, sai do texto e continua no histórico do git.

A troca nas citações fora do capítulo 02 é uma só passagem, feita à mão. A lista abaixo estava incompleta: a linha 101 do `docs/05` (parágrafo dos dados por UC) cita mais UC antigos e também foi trocada, com os destinos do Quadro 2.12 (assumir → UC-302; responder e nota interna → UC-207 e UC-303; resolver → UC-305; confirmar e rejeitar → UC-208; cancelar → UC-209; encaminhar → UC-306; reclassificar → UC-308; fechar automaticamente → UC-604; Conversa → UC-201, UC-203 e UC-601; Artigo → UC-401 e UC-402; RegraRoteamento → UC-203; anexos → UC-207 e UC-303; usuária inativada → UC-502). Os demais: `docs/05` (UC-01 → UC-201; UC-02 → UC-203; UC-06 → UC-303; UC-07 → UC-305), `fluxo-principal.puml` (UC-22 → UC-604), `sequencia-atendimento.puml` (UC-07 → UC-305) e `sequencia-conversa.puml` (UC-02 duas vezes → UC-203). O nome do UC que aparece junto do ID acompanha a troca (em `docs/05`: "Abrir chamado" vira "Falar com atendente", "Atender chamado" vira "Responder ou registrar nota" e "Resolver chamado" vira "Resolver o chamado", inclusive nas legendas e nos textos alternativos das Figuras 5.3 a 5.5). O resto do texto desses arquivos fica como está; a reescrita é das changes 4 a 6.

### D9. Diagrama: dois arquivos, atores de hoje, pacotes de hoje

- Atores: Usuário (genérico), Aluno, Atendente, Líder de semestre, Gestor, Sistema (agendador), Provedor de IA, SMTP e Web Push. Os quatro tipos de usuário especializam o Usuário, com a nota do RNF-16 (o tipo só é conhecido depois do login).
- Pacotes: os seis do D1. O Líder liga só aos UC que o Quadro 2.10 libera para ele (301 a 305, 307 e 310); o UC-509 e o UC-510 não são dele (o código responde 403). Um arquivo só deu um PNG de 920 por 3663 pixels, ilegível; o diagrama foi dividido em `casos-de-uso-aluno.puml` (Acesso e Atendimento ao aluno, Figura 2.4) e `casos-de-uso-equipe.puml` (setores, conhecimento, administração e rotinas, Figura 2.5), e o `casos-de-uso.puml` antigo foi removido.
- Cor: a legenda de status do D6, com todos os UC verdes.
- O `.puml` e o PNG são alterados na mesma tarefa, porque o check roda ao fim de cada turno.

### D10. Etapa (d) do check passa a conferir os UC

A etapa (d) de `.claude/scripts/check-docs.mjs` ganha o UC:

1. `DEFINITION` aceita `UC-\d{3}`, e um UC é definido pela linha `| Identificador | UC-xxx |` do quadro de especificação;
2. a busca de citações passa a achar `UC-\d+` em `.md` e `.puml`, e falha, fora do trecho `ids-antigos`, com `UC de dois dígitos (numeração antiga)` ou `sem definição em docs/02-...`.

A etapa só é ligada depois da troca dos IDs, para o check do turno não falhar no meio do trabalho.

## Risks / Trade-offs

- [44 casos de uso e 9 atores numa figura só podem ficar ilegíveis] → A tarefa 6.1 abre o PNG e confere se dá para ler todos os nomes. Se não der, o diagrama se divide em dois arquivos (acesso e aluno; equipe, conhecimento, administração e rotinas) e a Figura 2.4 vira 2.4 e 2.5. Essa é a pergunta em aberto abaixo.
- [O capítulo 02 passa de 877 para cerca de 1.250 linhas: hoje 22 UC ocupam 372, e 44 UC ocupam cerca de 750] → Cada UC é curto (as linhas do D5), e os UC de rotina são os mais curtos.
- [Um UC cita um RF com sentido mais amplo que o passo] → A tarefa 7.1 confere a cobertura por script, e o diff é lido UC por UC.
- [A introdução do capítulo dizia que a função não é pré-condição, e quem leu a versão anterior estranha a mudança] → O D4 registra a razão, e a introdução reescrita diz a regra nova em uma frase.
- [O código avança durante a change] → A conferência é feita em `39b9d70`. Se um commit novo mudar uma rota ou uma tarefa citada, a tarefa daquele UC anota a divergência.

## Migration Plan

1. Reescrever o catálogo e os quadros de especificação do capítulo 02 (tarefas 1 a 5).
2. Reescrever o diagrama e gerar o PNG (tarefa 6).
3. Trocar os IDs fora do capítulo 02 e ligar o UC no check (tarefas 7 e 8).

Para desfazer, reverta o commit da change: nada é publicado fora do repositório, e o push depende do "ok" do dono.

## Open Questions

- **Dividir o diagrama de casos de uso em dois?** Resolvida na tarefa 6.1: sim, em dois arquivos (ver D9).

## Ajustes feitos na aplicação (o código venceu o plano)

Os atores e as pré-condições seguem o código em `39b9d70`. Onde diferem do D2, vale esta lista; as notas completas de cada pacote estão em `evidencias.md`.

- **Atores secundários.** UC-304 e UC-603: SMTP e Web Push. UC-201, 202, 401, 402 e 404: Provedor de IA (no UC-202, porque os anexos viajam na chamada do UC-201). UC-207 sem Web Push e UC-501 sem SMTP: nenhum dos dois envia aviso.
- **Atores principais.** UC-509 e UC-510: Gestor e Atendente. O Líder recebe 403 nos dois.
- **Triagem.** O fallback do UC-203 não usa uma regra "Triagem": cai no fluxo geral de "Não classificado" e, se ele não resolve, no setor da última etapa do caminho padrão. "Triagem" é só um setor cadastrado na criação da instituição.
- **Anexos recusados:** 413 (mais de 10 MB) e 415 (tipo), com o texto do servidor.
- **RNF-20** só consta onde há gravação concorrente sobre o chamado: UC-207 a 209, 302 a 309, 502 e as rotinas 602 a 606. Os fluxos (UC-506 a 508) têm só o 409 genérico.
- **Primeiro acesso (UC-102).** O e-mail do link sai direto, sem a fila; os demais avisos passam pela fila, com espera de 2, 4, 8 e 16 minutos e até 5 tentativas.
- **Possíveis lacunas do produto, anotadas e não corrigidas aqui:** o aviso de atraso ao responsável sai uma só vez por chamado (UC-606); o aviso de validade e os e-mails vão na mesma gravação, e 5 falhas do SMTP perdem o aviso do marco (UC-607); a falha de indexação (UC-401, 402 e 404) só avisa no log, sem nova tentativa manual; "CPF repetido" não é erro na importação (UC-504).
