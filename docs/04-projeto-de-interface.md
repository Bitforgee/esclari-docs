# Projeto de interface

Este capítulo mostra como as pessoas percorrem o Esclari e apresenta as telas do produto. Os requisitos citados usam a numeração do capítulo de especificação do projeto, e os casos de uso, a do Quadro 2.12.

As telas são capturas do sistema em execução, feitas em 09/12/2026 na instituição fictícia `demo`, com contas, matrículas e chamados inventados: nenhuma captura mostra dado real. O código do produto fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari), e as capturas foram conferidas contra o commit `41ec0bc` da ramificação `main`. A `demo` usa a marca padrão do Esclari, sem cor de instituição. O texto das respostas do assistente vem de artigos fictícios e do provedor de IA configurado no ambiente local. Cada captura traz, no capítulo, o perfil, o caso de uso e os requisitos que ela ilustra (Quadro 4.1). O padrão visual das telas (cores, fontes, temas e componentes) está no capítulo 6.

## Fluxo principal

O fluxo principal vai da entrada do aluno até os indicadores do gestor. Os nove passos abaixo trazem, entre parênteses, os casos de uso, os requisitos e as transições de estado do chamado (F1 a F13, do Quadro 2.6).

1. **O aluno escolhe a instituição e entra** (UC-101, UC-102, RF-101, RF-102). Ele digita o nome ou a sigla da instituição, escolhe-a na lista e informa o CPF e a senha. Quem ainda não tem senha pede um link de uso único ao e-mail cadastrado e cria a senha por ele; não existe autocadastro (RNF-12). O sistema só conhece o tipo e as funções da pessoa depois do login (RNF-16) e abre a tela inicial correspondente.
2. **O aluno conversa com o assistente** (UC-201; RF-201, RF-202, RF-204, RF-207, RF-208). Antes da primeira mensagem, a tela avisa que as mensagens são analisadas por um provedor externo de inteligência artificial (RNF-03). O assistente responde só com as fontes vigentes da instituição e pergunta "Isso resolveu?". Com Sim, a conversa termina como resolvida pelo autoatendimento. Com Não, a conversa continua aberta e o assistente oferece explicar melhor ou falar com um atendente. Quando não há base para responder, ou o provedor falha, o assistente mostra um texto fixo de "não encontrei" e destaca "Falar com atendente".
3. **O aluno pede para falar com um atendente** (UC-203, UC-204, UC-205; RF-301 a RF-303). O botão "Falar com atendente" fica disponível a qualquer momento. O diálogo de confirmação pede o assunto, quando há dúvida entre assuntos, e a matrícula, quando o aluno tem mais de uma ativa. Se a primeira etapa do fluxo da categoria é a liderança do semestre, o diálogo avisa o que a liderança da turma enxerga. O chamado só é criado depois da confirmação.
4. **O aluno recebe o protocolo** (UC-203; RF-305 a RF-307; F1). O chamado nasce Aberto, com o contexto da conversa já preenchido e o número no formato `ESC-NNNNNN`. A tela diz para qual setor ele foi e em quanto tempo a equipe responde.
5. **O chamado entra no fluxo da categoria** (UC-203; RF-501, RF-502). Vence o primeiro caminho cujas condições (curso, semestre, turno e modalidade) casam com a matrícula do aluno. Sem fluxo publicado para a categoria, ou quando nenhuma etapa resolve um destino, vale o fluxo geral de "Não classificado".
6. **A equipe atende e resolve** (UC-301 a UC-307, UC-605; RF-401, RF-403 a RF-405, RF-410, RF-411, RF-506; F2 a F5, F9, F10). O atendente vê o chamado na fila do setor, assume, responde ao aluno e registra notas internas, que o aluno nunca vê. Pode marcar a resposta como "aguardando o aluno" (F3), encaminhar o chamado a outro setor (F9) ou subir para a etapa seguinte do fluxo (F10). Quando a equipe não responde no prazo da etapa, o sistema sobe o chamado sozinho. O atendente resolve o chamado com um texto de resolução (F5).
7. **O aluno confirma ou rejeita a resolução** (UC-208; RF-408; F6, F7). A confirmação fecha o chamado. A rejeição, dentro do prazo e com motivo, devolve o chamado à equipe (F6).
8. **O chamado fecha** (UC-603, UC-604; RF-402, RF-418; F7, F12). O chamado fecha quando o aluno confirma ou, sem confirmação, 7 dias (por padrão) depois da resolução. Se o aluno não responde por 7 dias (por padrão) a um chamado que aguarda a resposta dele, o sistema o resolve (F12). O chamado Fechado é final e não aceita novas mensagens. Cada passo fica no histórico, que só recebe acréscimos (RF-417).
9. **Os indicadores medem o resultado** (UC-509; RF-801 a RF-803). O gestor, e o atendente que tem a função, consulta quanto o assistente resolve, quanto chega e se a equipe responde no prazo.

A Figura 4.1 mostra o mesmo fluxo como um diagrama de atividades, com uma raia para cada papel: Aluno, Esclari (o sistema), Equipe (atendentes e líderes de semestre) e Gestor. O diagrama de casos de uso mostra quem faz cada operação, mas não a ordem entre elas; as raias mostram essa ordem e quem age em cada passo. Os losangos são as decisões, e cada saída traz a condição entre colchetes. A rejeição da resolução (F6) é o laço que devolve o chamado à equipe. O prazo da etapa e o prazo de 7 dias aparecem na nota ao lado do fechamento, porque o PlantUML não desenha o evento de tempo da UML.

Figura 4.1 — Diagrama de atividades do fluxo principal

![Diagrama de atividades do fluxo principal com as raias Aluno, Esclari, Equipe e Gestor, do primeiro acesso à consulta dos indicadores](diagramas/fluxo-principal.png)

Fonte: elaborado pelos autores (2026).

## Telas do produto

O Quadro 4.1 liga cada figura à tela, ao perfil que a usa, aos casos de uso e aos requisitos. O perfil é o tipo de usuário que enxerga a tela; o menu mostra a cada tipo só o que as funções dele liberam (Figura 4.21). Rotas e endpoints de cada tela ficam no Quadro 7.1.

Quadro 4.1 — Telas do produto, perfis, casos de uso e requisitos

| Figura | Tela | Perfil | UC | Requisitos |
| --- | --- | --- | --- | --- |
| 4.2 | Escolha da instituição | Usuário | UC-101 | RF-101 |
| 4.3 | Entrada com CPF e senha | Usuário | UC-101 | RF-101 |
| 4.4 | Primeiro acesso e senha esquecida | Usuário | UC-102 | RF-102 |
| 4.5 | Tutorial de primeiro acesso | Todos os tipos | — | — |
| 4.6 | Assistente, início da conversa | Aluno | UC-201 | RF-201, RNF-03 |
| 4.7 | Resposta e "Isso resolveu?" | Aluno | UC-201 | RF-202, RF-207, RF-209 |
| 4.8 | Conversa depois do "Não" | Aluno | UC-201, UC-203 | RF-207, RF-301 |
| 4.9 | Sem base para responder | Aluno | UC-201 | RF-204 |
| 4.10 | Diálogo "Falar com um atendente?" | Aluno | UC-203 a UC-205 | RF-301 a RF-303 |
| 4.11 | Chamado aberto, com o protocolo | Aluno | UC-203 | RF-305, RF-306 |
| 4.12 | Minhas solicitações | Aluno | UC-206 | RF-306, RF-417, RF-804 |
| 4.13 | Detalhe do chamado, visto pelo aluno | Aluno | UC-206 a UC-208 | RF-402, RF-405, RF-407, RF-408, RF-417 |
| 4.14 a 4.16 | Assistente, solicitações e chamado no celular | Aluno | UC-201, UC-206 | RNF-02 |
| 4.17 | Fila do setor | Atendente e líder | UC-301, UC-510 | RF-403, RF-804, RF-419 |
| 4.18 | Detalhe do chamado, visto pela equipe | Atendente e líder | UC-302 a UC-309 | RF-404, RF-405, RF-408, RF-410 a RF-413 |
| 4.19, 4.20 | Fila e chamado no celular | Atendente e líder | UC-301, UC-303 | RNF-02 |
| 4.21 | Menus do atendente e do gestor | Atendente e gestor | UC-101 | RF-702, RNF-16 |
| 4.22 | Indicadores | Gestor e atendente | UC-509 | RF-801 a RF-803 |
| 4.23 | Chamados de todos os setores | Gestor | UC-510 | RF-804, RF-805 |
| 4.24 | Artigos | Gestor | UC-401 a UC-403 | RF-601 a RF-603, RF-605 |
| 4.25 | Documentos | Gestor | UC-404 | RF-604 |
| 4.26 | Usuários | Gestor | UC-501, UC-502 | RF-701, RF-704 |
| 4.27 | Tipos de usuário | Gestor | UC-503 | RF-702 |
| 4.28 | Matrículas | Gestor | UC-504 | RF-703 |
| 4.29 | Cadastros | Gestor | UC-505 | RF-705 |
| 4.30 | Editor de fluxos | Gestor | UC-506, UC-508 | RF-503, RF-505 |
| 4.31, 4.32 | Teste de um fluxo | Gestor | UC-507 | RF-504 |
| 4.33 | Menu "Gerir" no celular | Gestor | — | RNF-02 |

Fonte: elaborado pelos autores (2026), com base nos capítulos 2 e 7.

Não aparecem neste capítulo as telas de Aparência e de Integrações, que são além do MVP, o console da plataforma, a verificação em duas etapas e o diálogo da liderança de semestre, que exige uma turma com líder cadastrado. O tutorial e o menu "Conta" também não têm requisito no capítulo 2.

### Acesso

A Figura 4.2 mostra a escolha da instituição. A pessoa digita o nome ou a sigla, a partir de 3 letras, e a lista mostra as instituições que casam; a captura mostra só a `demo`. A escolha leva à tela de entrada da instituição.

Figura 4.2 — Escolha da instituição

![Tela inicial do Esclari com o campo Sua instituição preenchido com demo e a instituição Demo na lista](figuras/sistema/escolher-instituicao.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.3 mostra a entrada. O CPF tem máscara, e a senha tem um botão para mostrar e esconder o que foi digitado. A tela traz o nome da instituição e os atalhos "Primeiro acesso ou esqueci minha senha" e "Trocar de instituição". A mensagem de erro é a mesma para CPF, senha ou conta inválidos (RF-101).

Figura 4.3 — Entrada com CPF e senha

![Tela de entrada da instituição Demo com os campos CPF e Senha, o botão Entrar e os atalhos de primeiro acesso e de troca de instituição](figuras/sistema/entrar.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.4 mostra o primeiro acesso. A pessoa informa o CPF, e o sistema envia um link de uso único, válido por 60 minutos, ao e-mail cadastrado. A resposta é a mesma, haja ou não cadastro com aquele CPF (RF-102).

Figura 4.4 — Primeiro acesso

![Tela de primeiro acesso com o campo CPF e o botão Enviar link](figuras/sistema/primeiro-acesso.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.5 mostra o tutorial de primeiro acesso, que abre sozinho na primeira entrada de cada pessoa. O balão traz o passo atual, uma barra de progresso, os botões "Próximo" e "Pular tutorial" e o fechamento. O tutorial também pode ser reaberto pelo menu do usuário. O capítulo 6 descreve o tutorial por inteiro.

Figura 4.5 — Tutorial de primeiro acesso

![Tela do assistente escurecida, com o balão Bem-vindo ao Esclari no passo 1 de 7](figuras/sistema/tutorial-boas-vindas.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

### Telas do aluno

A Figura 4.6 mostra o início da conversa. O aviso sobre o provedor externo de IA fica no alto, antes da primeira mensagem (RNF-03). A tela oferece duas perguntas sugeridas, o campo de mensagem, o botão de anexo e, sempre à mão, "Falar com atendente".

Figura 4.6 — Assistente, início da conversa

![Tela do assistente com o aviso sobre o provedor de IA, duas perguntas sugeridas, o campo de mensagem e o botão Falar com atendente](figuras/sistema/assistente-inicio.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.7 mostra a resposta do assistente à pergunta "Como emito a segunda via do boleto?". Abaixo do texto, uma nota diz que a resposta foi gerada por IA com base nas orientações da instituição. Em seguida vem a pergunta "Isso resolveu?", com Sim e Não (RF-207). O aluno não vê o artigo usado: só a equipe vê as fontes (RF-209).

Figura 4.7 — Resposta do assistente e pergunta "Isso resolveu?"

![Conversa com a resposta do assistente sobre a segunda via do boleto e os botões Sim e Não abaixo da pergunta Isso resolveu](figuras/sistema/assistente-resposta.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.8 mostra a conversa depois do Não. A conversa continua aberta, e o assistente pergunta se o aluno quer explicar melhor ou falar com um atendente. "Falar com atendente" ganha destaque, e "Encerrar conversa" fica ao lado.

Figura 4.8 — Conversa depois do Não

![Conversa com a pergunta Quer explicar melhor ou falar com um atendente e os botões Falar com atendente e Encerrar conversa](figuras/sistema/assistente-apos-nao.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.9 mostra a pergunta que as orientações da instituição não cobrem. O assistente responde com o texto fixo "Não encontrei isso nas orientações da instituição. Posso transferir você para um atendente." e destaca "Falar com atendente" (RF-204). A mesma tela aparece quando o provedor de IA falha (RNF-22).

Figura 4.9 — Pergunta sem base para responder

![Conversa em que o assistente diz que não encontrou a informação e o botão Falar com atendente aparece em destaque](figuras/sistema/assistente-sem-resposta.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.10 mostra o diálogo "Falar com um atendente?". Ele explica que a conversa vai a um atendente da instituição, que responde pelo próprio aplicativo. Quando o assistente fica em dúvida entre assuntos, o diálogo pede que o aluno escolha um: as opções são a sugestão do assistente, as alternativas e "Outro assunto", que corresponde à categoria "Não classificado" (RF-302). Na captura, o assistente ficou em dúvida entre "Documentos e declarações" e "Financeiro", e o botão "Falar com atendente" continua desabilitado até que o aluno escolha o assunto. Como o aluno tem mais de uma matrícula ativa, o diálogo pede também que ele escolha uma; o curso e o semestre do chamado vêm dela (RF-303). O chamado só é criado quando o aluno confirma (RF-301).

Figura 4.10 — Diálogo para falar com um atendente

![Diálogo Falar com um atendente com a escolha do assunto (Documentos e declarações, Financeiro ou Outro assunto), a escolha da matrícula e os botões Voltar à conversa e Falar com atendente, este ainda desabilitado](figuras/sistema/falar-com-atendente.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.11 mostra a conversa depois da confirmação. Um cartão traz o protocolo `ESC-NNNNNN`, o setor para onde o chamado foi, em quanto tempo a equipe responde (a meta de primeira resposta, de 24 horas por padrão, BR-D6 e Quadro 2.11) e o aviso de que a resposta chega em "Solicitações" e no e-mail do aluno (RF-305, RF-306, RF-416). O botão "Ver solicitação" abre o chamado.

Figura 4.11 — Chamado aberto a partir da conversa

![Conversa com o cartão Sua solicitação ESC-000008 foi para Secretaria Acadêmica, a meta de resposta de 24 horas e o botão Ver solicitação](figuras/sistema/assistente-chamado-aberto.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.12 mostra a lista "Minhas solicitações". O aluno vê só os próprios chamados, com número, título, estado e a data, e pode buscar por número ou título e filtrar pela situação (RF-804).

Figura 4.12 — Minhas solicitações

![Lista de solicitações do aluno com os chamados ESC-000010 em atendimento e ESC-000008 resolvido, a busca e o filtro de situação](figuras/sistema/minhas-solicitacoes.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.13 mostra o detalhe de um chamado Resolvido. A conversa com o assistente fica recolhida, e o histórico traz as mensagens públicas da equipe e do aluno; as notas internas não aparecem (RF-405). O aluno escolhe "Confirmar resolução" ou explica o motivo e "Rejeitar resolução" (RF-408), ou escreve uma resposta, que reabre a solicitação. Os anexos aceitam PDF, JPG e PNG de até 10 MB cada (RF-407).

Figura 4.13 — Detalhe do chamado visto pelo aluno

![Detalhe do chamado ESC-000008 resolvido, com o histórico de mensagens, o botão Confirmar resolução, o campo de motivo da rejeição e o campo de resposta](figuras/sistema/chamado-aluno.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

No celular, o menu lateral é substituído por uma barra inferior com os destinos do aluno. As Figuras 4.14, 4.15 e 4.16 mostram o assistente, a lista de solicitações e o detalhe de um chamado em uma tela de 360 px, a largura mínima do RNF-02: o conteúdo ocupa a largura toda, sem rolagem horizontal, e a lista vira cartões.

Figura 4.14 — Assistente no celular

![Assistente em tela de celular com a resposta, os botões Sim e Não, Falar com atendente e a barra inferior com Assistente, Solicitações e Conta](figuras/sistema/assistente-celular.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

Figura 4.15 — Minhas solicitações no celular

![Lista de solicitações em tela de celular, com a barra inferior e a aba Solicitações em destaque](figuras/sistema/solicitacoes-celular.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

Figura 4.16 — Detalhe do chamado no celular

![Detalhe do chamado ESC-000008 em tela de celular, com o estado, a conversa recolhida e as mensagens do atendimento](figuras/sistema/chamado-aluno-celular.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

### Telas da equipe

A Figura 4.17 mostra a fila do setor. O atendente vê os chamados dos setores em que está vinculado, do mais antigo para o mais novo (RF-403), com busca por número, título ou aluno, o filtro "Só atrasados", os filtros avançados e o botão "Exportar CSV", que na captura aparece para o atendente e gera um arquivo sem as colunas de nome, CPF, e-mail e matrícula do aluno. O selo "Atrasado: 1ª resposta" marca o chamado que passou do prazo (RF-419).

Figura 4.17 — Fila do setor

![Fila de chamados com busca, filtros e uma tabela com número, título, categoria, responsável, data e estado, com selos de atraso](figuras/sistema/fila.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.18 mostra o detalhe de um chamado para a equipe. À esquerda ficam os dados do aluno, o resumo gerado por IA, a conversa com o assistente, recolhida, e o histórico, em que a nota interna aparece em destaque e só a equipe a vê. À direita, o painel "Ações" reúne "Encaminhar", "Subir", "Resolver", "Reclassificar" e "Duplicado" (RF-410 a RF-413). O campo "Responder" tem as caixas "Nota interna" e "Aguardando aluno" e aceita anexos. O topo mostra o caminho e a etapa do fluxo em que o chamado está.

Figura 4.18 — Detalhe do chamado visto pela equipe

![Detalhe do chamado ESC-000008 em atendimento, com os dados do aluno, o resumo da IA, o histórico com uma nota interna, o painel de ações e o campo de resposta](figuras/sistema/chamado-equipe.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A equipe também usa o sistema no celular. A Figura 4.19 mostra a fila em cartões, com a barra inferior do atendente. A Figura 4.20 mostra o detalhe do chamado, com a barra fixa no rodapé. Com o chamado Resolvido, como na captura, a barra traz só o botão "Mais", que abre a folha "Mais ações"; com o chamado Aberto, ela traz também a ação principal, "Assumir".

Figura 4.19 — Fila do setor no celular

![Fila de chamados em tela de celular, com a busca, os filtros, os chamados em cartões e a barra inferior com Fila, Indicadores e Conta](figuras/sistema/fila-celular.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

Figura 4.20 — Detalhe do chamado pela equipe no celular

![Detalhe do chamado ESC-000008 em tela de celular, com os dados do aluno, o resumo da IA, o histórico e o botão Mais](figuras/sistema/chamado-equipe-celular.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.21 compara os menus de dois tipos de usuário: à esquerda, o do atendente, com "Fila" e "Indicadores"; à direita, o do gestor, que também enxerga "Chamados", a base de conhecimento (Artigos e Documentos) e a administração (Usuários, Tipos de usuário, Matrículas, Cadastros, Aparência e Integrações). O menu é filtrado pelas funções do tipo (RNF-16), mas a regra vale no servidor, e não só na interface (RNF-13).

Figura 4.21 — Menus do atendente e do gestor

![Duas barras laterais lado a lado: a do atendente, com Fila e Indicadores, e a do gestor, com os grupos Atendimento, Conhecimento e Administração](figuras/sistema/menu-atendente-e-gestor.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

### Telas do gestor

A Figura 4.22 mostra os indicadores, por período e por setor. As abas "Visão geral", "Assistente", "Equipe" e "Conhecimento" agrupam os indicadores do Quadro 2.7. A visão geral traz o indicador principal, as conversas, os chamados abertos, os em atraso e os resolvidos, e gráficos de chamados por dia, de desfechos das conversas, de prazos da equipe, de idade dos chamados, de chamados por dia e hora e de categorias. Os gráficos têm o botão "Ver como tabela", que mostra os mesmos números em tabela. Os números da captura vêm dos chamados de teste da `demo`; o aviso "Amostra pequena" é do próprio sistema (RF-801 a RF-803).

Figura 4.22 — Indicadores

![Painel de indicadores com as abas, o filtro de período e setor, cartões de totais e seis gráficos](figuras/sistema/indicadores.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.23 mostra "Chamados", a lista de todos os setores. Ela é a fila com a coluna "Setor" a mais, para quem tem a função de ver os chamados de todos os setores (RF-804, RF-805).

Figura 4.23 — Chamados de todos os setores

![Lista de chamados de todos os setores, com a coluna Setor ao lado de Categoria e Responsável](figuras/sistema/chamados-gestor.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.24 mostra os artigos. Eles são orientações internas que o assistente usa como fonte; o aluno nunca vê o artigo, só a resposta. Cada artigo tem título, categoria, versão, validade e situação. A validade vem de 12 meses por padrão e pode ser renovada sem criar versão (RF-605); cada edição cria uma nova versão (RF-603), e só os artigos ativos alimentam o assistente (RF-602). Os dois artigos da captura são fictícios.

Figura 4.24 — Artigos da base de conhecimento

![Lista de artigos com dois artigos ativos, a categoria, a versão, a validade e os filtros de situação e validade](figuras/sistema/artigos.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.25 mostra os documentos. Os PDFs de regulamentos e calendários também alimentam o assistente (RF-604). A `demo` não tem documento enviado, e a tela mostra o estado vazio com o botão "Novo documento".

Figura 4.25 — Documentos da base de conhecimento

![Tela de documentos vazia, com a mensagem Nenhum documento e o botão Novo documento](figuras/sistema/documentos.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.26 mostra os usuários. O gestor cadastra uma pessoa por vez, com CPF, nome, e-mail, tipo e setores (RF-701), e pode desativá-la sem perder o histórico (RF-704). A busca aceita nome, CPF ou e-mail. A captura busca por `000.000.0`, a série de CPF inventados das contas criadas para as capturas, e por isso a lista traz só essas três contas fictícias. As demais contas da `demo`, inclusive a do gestor, ficaram de fora de propósito, porque o CPF delas não segue a série fictícia.

Figura 4.26 — Usuários

![Lista de usuários filtrada pela busca 000.000.0, com um atendente e dois alunos fictícios e as colunas Nome, CPF, E-mail, Tipo e Situação](figuras/sistema/usuarios.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.27 mostra os tipos de usuário. Cada tipo reúne funções, entre as 13 do Quadro 2.9, e os três tipos de sistema (Aluno, Atendente e Gestor) vêm prontos; a instituição pode criar outros (RF-702).

Figura 4.27 — Tipos de usuário

![Lista dos tipos Aluno, Atendente e Gestor com o número de usuários e as funções de cada um](figuras/sistema/tipos.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.28 mostra a importação de matrículas, em três passos: baixar o modelo CSV, preencher uma linha por aluno e enviar o arquivo. Se alguma linha tiver erro, nada é importado (RF-703).

Figura 4.28 — Importação de matrículas

![Tela de importação com os passos Baixe o modelo, Preencha uma linha por aluno e Envie o arquivo, e o botão Importar](figuras/sistema/matriculas.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.29 mostra os cadastros, em abas: setores, categorias, cursos, fluxos e respostas prontas, cada uma com o total de itens (RF-705). O setor "Triagem" é só o nome do setor de partida que o produto cria com a instituição, para receber o fluxo geral de "Não classificado" (RF-502, capítulo 5).

Figura 4.29 — Cadastros

![Tela de cadastros com as abas Setores, Categorias, Cursos, Fluxos e Respostas prontas e a lista de quatro setores](figuras/sistema/cadastros.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

A Figura 4.30 mostra o editor de fluxos da categoria Financeiro. O fluxo é uma lista de caminhos: cada chamado entra no primeiro caminho que combina com a matrícula do aluno, de cima para baixo, e o último caminho é o padrão (RF-501). Cada caminho mostra a condição, o setor e o prazo de cada etapa. O gestor edita um rascunho e publica uma versão imutável; os chamados abertos mantêm a versão em que entraram (RF-503, RF-505).

Figura 4.30 — Editor de fluxos

![Editor do fluxo Financeiro com dois caminhos, o primeiro para o curso e o turno informados e o segundo como padrão, e os botões Testar, Salvar rascunho e Publicar](figuras/sistema/editor-de-fluxos.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

O botão "Testar" simula o destino antes de publicar (RF-504). A Figura 4.31 mostra o diálogo "Testar um aluno", em que o gestor escolhe o curso e o semestre do aluno e, se quiser, o turno e a modalidade. A Figura 4.32 mostra o resultado: o caminho 1 recebe o chamado ("Este aluno entra aqui"), o caminho 2 aparece como "Não chega aqui", e a faixa no alto traz o aluno simulado e a saída do teste.

Figura 4.31 — Diálogo para testar um fluxo

![Diálogo Testar um aluno com o curso Análise e Desenvolvimento de Sistemas, o 3º semestre e o turno noturno escolhidos](figuras/sistema/testar-o-fluxo-dialogo.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

Figura 4.32 — Resultado do teste de um fluxo

![Editor do fluxo Financeiro com a faixa Testando e o caminho 1 marcado como Este aluno entra aqui, com o chamado abrindo na Secretaria Acadêmica](figuras/sistema/testar-o-fluxo.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

No celular, o gestor tem a mesma barra inferior, com até cinco destinos. Os que não cabem ficam agrupados em "Gerir", como mostra a Figura 4.33, e "Conta" é sempre o último.

Figura 4.33 — Menu "Gerir" no celular

![Tela Gerir em celular, com os grupos Conhecimento e Administração e a barra inferior com Fila, Chamados, Indicadores, Gerir e Conta](figuras/sistema/gerir-celular.png)

Fonte: captura do sistema (instituição demo), 09/12/2026.

## Protótipo (histórico)

Antes do produto, o grupo fez um protótipo visual navegável, só com front-end e dados fictícios guardados no navegador, para demonstrar o fluxo de ponta a ponta e validá-lo com o cliente. O protótipo está publicado no GitHub Pages, no endereço <https://bitforgee.github.io/prototipo-v1-one/>, e o código está neste repositório, em [`src/prototipo/`](../src/prototipo/), copiado da versão publicada (commit `e10c6d3` do repositório `Bitforgee/prototipo-v1-one`). Ele fica como registro da etapa de prototipação e não é o produto: o assistente dele não usa inteligência artificial, e as permissões são simuladas no navegador. As telas deste capítulo são as do produto.

## Validação com o cliente

O professor orientou, na aula de 06/10/2026, que cada grupo se sente com as pessoas do cliente e apresente o que fez, em vez de apenas enviar. Segundo ele, a proposta deve ser validada antes de avançar para o desenvolvimento.

O roadmap do projeto prevê testes de usabilidade com tarefas reais, como "descubra como emitir seu atestado", sem explicar a interface ao usuário. Esses testes ainda não foram feitos.

Até a data deste documento, os arquivos do projeto não registram a apresentação do protótipo nem do produto à coordenação. A validação com o cliente continua pendente.

- Data da apresentação à coordenação: [a preencher pelo grupo]
- Participantes: [a preencher pelo grupo]
- Comentários e pedidos de ajuste da coordenação: [a preencher pelo grupo]
- Ajustes feitos depois da validação: [a preencher pelo grupo]
