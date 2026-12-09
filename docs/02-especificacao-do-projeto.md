# Especificação do projeto

Este capítulo especifica o que o produto mínimo viável do Esclari deve fazer. Ele parte do documento de requisitos e da especificação de regras de negócio do projeto, aplica as correções pedidas pelo professor em aula e foi conferido, em 09/12/2026, com o código do produto (repositório Bitforgee/Esclari, commit 39b9d70). Os requisitos funcionais usam identificadores de três dígitos, em séries por grupo. Os requisitos não funcionais, as regras de negócio e as transições do chamado mantêm a numeração e foram reescritos. Cada caso de uso tem uma especificação própria.

## Perfis de usuário

O Quadro 2.1 descreve as pessoas, a rotina automática e os sistemas externos que aparecem nos casos de uso. Cada usuário tem um único tipo, e o tipo define as funções que ele tem, entre as 13 do Quadro 2.9. O sistema só conhece o tipo e as funções depois do login: até lá, a pessoa é apenas um usuário (RNF-16). O papel de uma pessoa em um chamado (aluno, atendente, líder ou leitura) não é o tipo dela: o sistema o calcula para cada chamado, como mostra o Quadro 2.10 (BR-A9). A instituição pode criar outros tipos além dos listados (RF-702).

Quadro 2.1 — Perfis de usuário e atores externos

| Perfil ou ator | Tipo | Quem é | O que faz no sistema |
|---|---|---|---|
| Usuário | Ator genérico | Pessoa com conta no Esclari, cadastrada pelo gestor (RNF-12), antes de o sistema conhecer o tipo dela | Entra com a instituição, o CPF e a senha (RF-101); depois do login, age conforme o tipo e as funções dele (RNF-16) |
| Aluno | Tipo de usuário | Estudante com ao menos uma matrícula ativa na instituição | Conversa com o assistente, pede atendimento, abre e acompanha chamados, responde, cancela, confirma ou rejeita resoluções (RF-201 a RF-208, RF-301 a RF-308) |
| Atendente | Tipo de usuário | Funcionário de um setor, como a secretaria, a CAE ou a coordenação de curso | Vê e atende a fila dos setores em que está vinculado: assume, responde, anota, resolve, encaminha, sobe, reclassifica, marca como duplicado e usa respostas prontas (RF-401 a RF-415) |
| Líder de semestre | Tipo de usuário | Aluno que atende os chamados da liderança da própria turma (um curso e um semestre) | Atende, como primeira etapa do fluxo, o chamado da turma, sem ver a transcrição da conversa nem o número da matrícula do aluno; não encaminha, não reclassifica e não exporta (BR-A10) |
| Gestor | Tipo de usuário | Responsável pela configuração da instituição no sistema | Cadastra usuários, tipos, matrículas, setores, categorias e fluxos, mantém a base de conhecimento, lê todos os chamados e consulta os indicadores (RF-501 a RF-505, RF-601 a RF-607, RF-701 a RF-705, RF-801 a RF-805) |
| Sistema (agendador) | Rotina automática | Tarefas do próprio sistema, que rodam a cada 60 segundos | Abandona conversas inativas, lembra, resolve e fecha chamados por prazo, sobe chamados de etapa, avisa atrasos e vencimentos e envia e-mails e avisos push (RF-208, RF-418, RF-419, RF-506, RF-606) |
| Provedor de IA | Sistema externo | Serviço externo de inteligência artificial, escolhido por instituição entre OpenAI e Google | Interpreta a pergunta do aluno e redige a resposta somente a partir das fontes que o sistema envia (RF-202, RNF-03, RNF-18, RNF-22) |
| SMTP | Sistema externo | Servidor de envio de e-mail | Entrega o e-mail de primeiro acesso, as respostas da equipe, a resolução, o lembrete e os avisos de validade (RF-102, RF-416, RF-606) |
| Web Push | Sistema externo | Serviço de notificação do navegador do aluno | Entrega ao aparelho do aluno o aviso de cada resposta pública da equipe, de duplicado, de resolução e de lembrete (RF-416) |

Fonte: elaborado pelos autores (2026).

## Requisitos funcionais

O Quadro 2.2 lista os 63 requisitos funcionais do produto mínimo viável, em oito grupos, um por centena: acesso (RF-101 a RF-104), assistente (RF-201 a RF-209), abertura do chamado (RF-301 a RF-308), atendimento (RF-401 a RF-419), fluxos de atendimento (RF-501 a RF-506), base de conhecimento (RF-601 a RF-607), administração (RF-701 a RF-705) e indicadores e consulta (RF-801 a RF-805). A centena indica o grupo, e um número removido não é reutilizado. As regras de acesso, de visibilidade e de autenticação estão na seção Requisitos não funcionais (RNF-05 e RNF-12 a RNF-17).

A coluna Origem mostra de quais regras de negócio, requisitos não funcionais e transições do chamado cada requisito vem. As regras estão na seção Regras de negócio: os códigos BR (por exemplo, BR-B1) e as transições de estado do chamado, de F1 a F13.

A coluna Prioridade segue o método MoSCoW:

- **Must**: obrigatório no produto mínimo viável; sem ele, o fluxo principal não funciona.
- **Should**: importante, mas o piloto funciona sem ele.
- **Could**: desejável; entra se sobrar tempo.
- **Won't**: combinado que não entra nesta versão.

A coluna Status mostra em que ponto está cada requisito:

- **Proposto**: escrito e aceito, mas ainda não escolhido para uma entrega.
- **Priorizado**: escolhido para a próxima entrega.
- **Em desenvolvimento**: em implementação, ou implementado sem um teste automatizado que o exercite.
- **Desenvolvido**: implementado na aplicação, com *back-end*, e com ao menos um teste automatizado que o exercita.

Os 63 requisitos estão como Desenvolvido: cada um tem implementação e ao menos um teste automatizado no repositório do código, no commit 39b9d70. Os testes foram lidos para confirmar que verificam o requisito, mas não foram executados para este capítulo. A evidência de cada requisito, com o arquivo que o implementa e o teste que o exercita, foi registrada junto da revisão deste capítulo e fica no histórico do repositório.

Até que os capítulos [Projeto de interface](04-projeto-de-interface.md), [Arquitetura da solução](05-arquitetura-da-solucao.md), [Programação de funcionalidades](07-programacao-de-funcionalidades.md), [Plano de testes de software](08-plano-de-testes-de-software.md) e [Plano de testes de usabilidade](10-plano-de-testes-de-usabilidade.md) sejam reescritos, eles citam os identificadores novos com o texto da versão anterior. Quando houver divergência, valem as seções deste capítulo até Funções, permissões e prazos. As seções Diagrama de casos de uso e Especificações dos casos de uso também mantêm o texto da versão anterior (três perfis, o Administrador e o status Proposto) até a reescrita dos casos de uso.

Quadro 2.2 — Requisitos funcionais

| ID | Requisito | Prioridade | Status | Origem |
|---|---|---|---|---|
| RF-101 | O sistema deve permitir que o usuário entre com a instituição, o CPF e a senha, e recusar o acesso com a mesma mensagem quando o CPF, a senha ou a conta não conferem. | Must | Desenvolvido | BR-A1, BR-A7, RNF-14 |
| RF-102 | O sistema deve enviar ao e-mail cadastrado um link de uso único, válido por 60 minutos, para o usuário criar ou refazer a senha, e responder sempre do mesmo jeito, haja ou não cadastro com aquele CPF. | Must | Desenvolvido | BR-A1, RNF-12 |
| RF-103 | O sistema deve permitir que o usuário ative e desative a verificação em duas etapas (código de aplicativo autenticador), com 10 códigos de recuperação, e que o gestor a redefina. | Should | Desenvolvido | RNF-15 |
| RF-104 | O sistema deve permitir que o usuário troque a senha informando a atual e a nova (de 8 a 128 caracteres), com o código da verificação em duas etapas quando ela estiver ativa, e encerrar as outras sessões dele. | Should | Desenvolvido | RNF-15, RNF-17 |
| RF-201 | O sistema deve permitir que o aluno com matrícula ativa converse com o assistente em texto livre, de 1 a 1000 caracteres por mensagem e até 10 mensagens do aluno por conversa; cada conversa pertence a um único aluno. | Must | Desenvolvido | BR-A4, BR-B1 |
| RF-202 | O assistente deve responder somente com base nas fontes vigentes (artigos ativos e documentos PDF ativos, dentro da validade) encontradas por busca, e só mostrar o texto ao aluno depois que o servidor conferir que os trechos citados existem, literalmente, nessas fontes. | Must | Desenvolvido | BR-B2, BR-C7 |
| RF-203 | O assistente deve poder fazer uma pergunta de esclarecimento ao aluno, com até 200 caracteres, terminada em "?", sem link e no máximo duas vezes seguidas. | Should | Desenvolvido | BR-B12 |
| RF-204 | Quando não houver base para responder, ou quando a conferência ou o provedor de IA falharem, o assistente deve mostrar um texto fixo dizendo que não encontrou a informação e destacar "Falar com atendente". | Must | Desenvolvido | BR-B4, RNF-22 |
| RF-205 | O assistente deve recusar, com um texto fixo, o assunto que não é da vida acadêmica do aluno na instituição, inclusive pedidos de código. | Should | Desenvolvido | BR-B10 |
| RF-206 | O sistema deve permitir que o aluno anexe à mensagem até 3 arquivos por conversa, em PDF, JPG ou PNG, de até 10 MB cada, com o tipo conferido pelo conteúdo do arquivo. | Should | Desenvolvido | BR-B11, RNF-11 |
| RF-207 | Depois de uma resposta, o assistente deve perguntar "Isso resolveu?", com as opções Sim e Não; a resposta Não mantém a conversa aberta e oferece explicar melhor ou falar com um atendente. | Must | Desenvolvido | BR-B3, BR-B5, BR-B6 |
| RF-208 | O sistema deve encerrar cada conversa com exatamente um desfecho: resolvida pelo autoatendimento, transferida, encerrada pelo aluno ou abandonada (30 minutos sem mensagem do aluno, por padrão). | Must | Desenvolvido | BR-B7, BR-J2 |
| RF-209 | O sistema deve guardar, com cada resposta exibida, o texto, a categoria sugerida e as fontes citadas com os trechos e a versão, para que edições posteriores não alterem o histórico; só a equipe vê as fontes. | Must | Desenvolvido | BR-B8, RNF-06 |
| RF-301 | O sistema deve permitir que o aluno peça "Falar com atendente" a qualquer momento e só criar o chamado depois que ele confirmar. | Must | Desenvolvido | BR-D1 |
| RF-302 | Quando o assistente ficar em dúvida entre assuntos, o sistema deve pedir que o aluno escolha o assunto entre a sugestão, até duas alternativas e "Não classificado". | Should | Desenvolvido | BR-D4 |
| RF-303 | O sistema deve pedir que o aluno escolha a matrícula quando ele tiver mais de uma ativa; o curso e o semestre do chamado vêm da matrícula escolhida. | Must | Desenvolvido | BR-A3, BR-D7 |
| RF-304 | O sistema deve definir a categoria do chamado na ordem ALUNO, IA, ARTIGO e PADRAO, gravar de onde ela veio e manter a categoria original para os indicadores. | Must | Desenvolvido | BR-D4, BR-E5 |
| RF-305 | O sistema deve preencher o chamado sem o aluno digitar de novo: solicitante, matrícula, semestre, título (primeira mensagem do aluno, até 120 caracteres), resumo da IA (até 500 caracteres), categoria, setor e etapa do fluxo; a transcrição e as fontes são lidas da conversa. | Must | Desenvolvido | BR-D2, BR-D3 |
| RF-306 | O sistema deve numerar os chamados no formato ESC-NNNNNN, em sequência por instituição e sem buracos, e mostrar o número ao aluno e na lista dele. | Must | Desenvolvido | BR-D5, BR-D6 |
| RF-307 | O sistema deve permitir no máximo um chamado por conversa; repetir o pedido devolve o mesmo chamado. | Must | Desenvolvido | BR-B9, BR-D8 |
| RF-308 | O sistema deve permitir que o aluno peça atendimento direto, sem conversa com o assistente, com uma descrição de 1 a 2000 caracteres; o chamado vai para "Não classificado" e nunca passa pela liderança de semestre. | Should | Desenvolvido | BR-D9 |
| RF-401 | O sistema deve controlar os estados Aberto, Em atendimento, Aguardando aluno, Resolvido e Fechado, aceitando somente as transições do Quadro 2.6 e recusando qualquer outra. | Must | Desenvolvido | BR-F1, BR-F4, F1, F2, F3, F4, F5, F6, F7, F8, F9, F10, F11, F12, F13 |
| RF-402 | O sistema deve tratar o estado Fechado como final, sem aceitar novas mensagens. | Must | Desenvolvido | BR-F2 |
| RF-403 | O sistema deve manter cada chamado em exatamente um setor e mostrar a fila de cada setor, do chamado mais antigo para o mais novo. | Must | Desenvolvido | BR-A5, BR-E1 |
| RF-404 | O sistema deve permitir que um atendente do setor assuma um chamado, inclusive o que está com outro atendente, e registrar a troca. | Must | Desenvolvido | BR-F3 |
| RF-405 | O sistema deve permitir que o aluno envie respostas públicas no seu chamado em qualquer estado diferente de Fechado e que a equipe envie respostas públicas e notas internas, que o aluno nunca vê; só o responsável (ou quem tem a função de intervir) responde, e quem responde um chamado sem responsável passa a ser o responsável. | Must | Desenvolvido | BR-G1, BR-G2, BR-G7 |
| RF-406 | O sistema deve impedir a edição e a exclusão de mensagens já enviadas. | Must | Desenvolvido | BR-G3 |
| RF-407 | O sistema deve aceitar anexos nas respostas públicas do aluno e da equipe, dentro dos tipos e do tamanho permitidos (RNF-11). | Should | Desenvolvido | BR-G5 |
| RF-408 | O sistema deve permitir que a equipe resolva o chamado com um texto de 1 a 4000 caracteres e que o aluno confirme ou rejeite a resolução, a rejeição só dentro do prazo e com motivo. | Must | Desenvolvido | BR-G9, BR-J4, F5, F6, F7 |
| RF-409 | O sistema deve permitir que o aluno cancele o chamado enquanto ele não estiver resolvido, com justificativa opcional. | Must | Desenvolvido | BR-F4, F8 |
| RF-410 | O sistema deve permitir que o atendente encaminhe o chamado para um setor comum diferente do atual, com o motivo como nota interna; o chamado volta a Aberto no setor de destino, sem responsável, e a contagem de encaminhamentos aumenta em 1. | Must | Desenvolvido | BR-G4, F9 |
| RF-411 | O sistema deve permitir que a equipe suba o chamado para a etapa seguinte do fluxo, com motivo, sem contar como encaminhamento. | Should | Desenvolvido | BR-E11, F10 |
| RF-412 | O sistema deve permitir que o atendente reclassifique o chamado, mudando só a categoria, e manter a categoria original para os indicadores. | Should | Desenvolvido | BR-E5 |
| RF-413 | O sistema deve permitir que o atendente marque o chamado como duplicado de outro chamado do mesmo aluno, fechando-o com o motivo "duplicado". | Should | Desenvolvido | BR-G8, BR-I2, F11 |
| RF-414 | O sistema deve permitir que a equipe use as respostas prontas do setor ao escrever uma resposta. | Should | Desenvolvido | BR-G12 |
| RF-415 | O sistema deve permitir que quem tem a função de intervir responda, resolva e marque como duplicado um chamado que está com outro responsável. | Should | Desenvolvido | BR-G7 |
| RF-416 | O sistema deve avisar o aluno, por e-mail e Web Push, a cada resposta pública da equipe, na marcação de duplicado, na resolução e no lembrete, e nunca por nota interna; as demais mudanças aparecem no aplicativo em tempo real. | Must | Desenvolvido | BR-G6, RNF-09 |
| RF-417 | O sistema deve registrar no histórico do chamado, com autor, data e hora, cada criação, transição, atribuição, encaminhamento, subida, reclassificação, resposta, nota e anexo; o histórico só recebe acréscimos. | Must | Desenvolvido | BR-H1, BR-H2 |
| RF-418 | O sistema deve lembrar o aluno, resolver automaticamente e fechar por falta de resposta, nos prazos do Quadro 2.11, por um agendador que roda a cada 60 segundos. | Should | Desenvolvido | BR-J1, BR-J3, BR-J4, BR-J8, F7, F12 |
| RF-419 | O sistema deve calcular o atraso de cada chamado em atendimento (primeira resposta e resolução, com pausa em Aguardando aluno) e avisar a equipe, sem nunca resolver nem fechar sozinho por atraso. | Should | Desenvolvido | BR-G10, BR-G11, BR-J6 |
| RF-501 | O sistema deve rotear o chamado pelo fluxo da categoria: vence o primeiro caminho cujas condições (curso, semestre, turno e modalidade) casam com a matrícula, e o último caminho é o padrão. | Must | Desenvolvido | BR-E6, BR-E7 |
| RF-502 | O sistema deve usar o fluxo geral de "Não classificado" quando a categoria não tiver fluxo publicado ou quando nenhuma etapa resolver um destino. | Must | Desenvolvido | BR-E10 |
| RF-503 | O sistema deve permitir que o gestor edite o rascunho do fluxo de uma categoria: até 10 caminhos, de 1 a 5 etapas cada, com destino setor, coordenação do curso ou liderança de semestre. | Must | Desenvolvido | BR-E7, BR-E8, BR-E9 |
| RF-504 | O sistema deve permitir que o gestor teste o fluxo, simulando o destino para um curso, semestre, turno e modalidade, antes de publicá-lo. | Should | Desenvolvido | BR-E9 |
| RF-505 | O sistema deve publicar o fluxo como uma versão imutável; os chamados abertos mantêm a versão e o caminho em que entraram. | Must | Desenvolvido | BR-E9 |
| RF-506 | O sistema deve subir o chamado para a etapa seguinte quando o prazo da etapa vencer sem resposta pública da equipe. | Should | Desenvolvido | BR-E12, BR-J7, F10 |
| RF-601 | O sistema deve permitir que quem tem a função correspondente mantenha artigos com título, perguntas relacionadas, uma categoria, resposta e links opcionais. | Must | Desenvolvido | BR-C1, BR-C3, BR-C4, BR-C11 |
| RF-602 | O sistema deve permitir ativar e arquivar artigos; só os ativos e vigentes são usados pelo assistente, e um artigo arquivado pode voltar a ativo. | Must | Desenvolvido | BR-C2 |
| RF-603 | O sistema deve criar uma nova versão a cada edição de artigo, mantendo as versões anteriores e, nas conversas, a versão que foi citada. | Must | Desenvolvido | BR-C5 |
| RF-604 | O sistema deve permitir que quem tem a função correspondente mantenha documentos PDF de até 20 MB e com texto, que ficam ativos ou arquivados. | Should | Desenvolvido | BR-C6 |
| RF-605 | O sistema deve controlar a validade do conhecimento (12 meses por padrão), permitir renová-la sem criar versão e deixar de usar no assistente o item vencido. | Should | Desenvolvido | BR-C7, BR-C8, BR-J5 |
| RF-606 | O sistema deve avisar por e-mail quem gerencia o conhecimento quando um item ativo estiver a 30 dias, a 7 dias e vencido. | Should | Desenvolvido | BR-C9 |
| RF-607 | O sistema deve permitir criar um artigo em rascunho a partir de um chamado resolvido ou fechado, um por chamado, recusando texto com CPF. | Should | Desenvolvido | BR-C10 |
| RF-701 | O sistema deve permitir que o gestor cadastre usuários, um a um, com CPF, nome, e-mail, tipo e setores, sem autocadastro. | Must | Desenvolvido | BR-A1, BR-A2, BR-A3 |
| RF-702 | O sistema deve permitir que o gestor crie, edite e apague tipos de usuário e escolha as funções de cada um, entre as 13 do Quadro 2.9. | Must | Desenvolvido | BR-A2, BR-A8 |
| RF-703 | O sistema deve permitir que o gestor importe as matrículas dos alunos por arquivo CSV de 7 ou 9 colunas; se houver qualquer erro, nada é gravado. | Must | Desenvolvido | BR-A3, BR-A11 |
| RF-704 | O sistema deve permitir que o gestor desative um usuário, mantendo o histórico dele intacto; os chamados que não estão fechados perdem o responsável. | Must | Desenvolvido | BR-A7, F13 |
| RF-705 | O sistema deve permitir que o gestor mantenha setores, categorias, cursos e respostas prontas. | Must | Desenvolvido | BR-E1, BR-G12 |
| RF-801 | O sistema deve mostrar no painel, por período, os 14 indicadores do Quadro 2.7. | Must | Desenvolvido | BR-I1, BR-I2, BR-I3 |
| RF-802 | O sistema deve mostrar os prazos do atendimento: mediana e P90 da primeira resposta e da resolução, percentual dentro da meta e chamados em atraso agora. | Should | Desenvolvido | BR-G10, BR-I3 |
| RF-803 | O sistema deve mostrar, por origem da categoria, quanto dos chamados abriu com a categoria certa. | Should | Desenvolvido | BR-D4, BR-I3 |
| RF-804 | O sistema deve permitir buscar chamados por número, título e filtros, dentro do que o usuário pode ver. | Should | Desenvolvido | BR-A5, BR-A6 |
| RF-805 | O sistema deve permitir exportar a lista de chamados em CSV, sem dados pessoais do aluno, para quem tem acesso a todos os chamados. | Should | Desenvolvido | BR-A6, RNF-04 |

Fonte: elaborado pelos autores com base na especificação de regras de negócio do projeto e no código do produto (2026).

Os requisitos funcionais foram renumerados nesta versão, e os requisitos não funcionais, as regras de negócio e as transições do chamado foram reescritos. O Quadro 2.3 mostra, para cada identificador da versão anterior, o identificador novo e o que mudou. O protótipo em `src/prototipo/`, as pesquisas e os relatórios guardam a numeração da época em que foram escritos e não foram alterados.

Quadro 2.3 — Correspondência entre os identificadores antigos e novos

<!-- ids-antigos: início -->
| ID antigo | ID novo | Situação | Observação |
|---|---|---|---|
| RF-01 | RF-201 | renumerado |  |
| RF-02 | RF-202 | reescrito e renumerado | A resposta se apoia nas fontes vigentes e passa por conferência literal. |
| RF-03 | RF-207 | renumerado |  |
| RF-04 | RF-204 e RF-301 | dividido | Avisar que não há base virou o RF-204; a oferta de falar com o atendente virou o RF-301. |
| RF-05 | RF-208 | reescrito e renumerado | Os desfechos agora são resolvida, transferida, encerrada pelo aluno e abandonada. |
| RF-06 | RF-209 | renumerado |  |
| RF-07 | RF-307 | renumerado |  |
| RF-08 | RF-301 | renumerado |  |
| RF-09 | RF-305 e RF-304 | dividido | O preenchimento do chamado é o RF-305; a definição da categoria e da origem é o RF-304. |
| RF-10 | RF-306 | renumerado |  |
| RF-11 | RF-403 | renumerado |  |
| RF-12 | RF-501 | reescrito e renumerado | O roteamento deixou de ser uma regra de categoria para setor e passou a ser um fluxo de caminhos e etapas. |
| RF-13 | RF-502 | reescrito e renumerado | O setor de triagem deixou de ser uma regra de configuração; o fluxo geral de "Não classificado" assume o seu papel. |
| RF-14 | RF-412 | renumerado |  |
| RF-15 | RF-401, RF-408, RF-409 e RF-418 | dividido | O controle dos estados é o RF-401; resolver, confirmar e rejeitar são o RF-408; cancelar é o RF-409; os prazos automáticos são o RF-418. |
| RF-16 | RF-402 | renumerado |  |
| RF-17 | RF-404 | renumerado |  |
| RF-18 | RF-405 | renumerado |  |
| RF-19 | RF-406 | renumerado |  |
| RF-20 | RF-410 | renumerado |  |
| RF-21 | RF-407 | renumerado |  |
| RF-22 | RF-416 | reescrito e renumerado | Além do e-mail, o aluno recebe aviso push e vê as mudanças em tempo real. |
| RF-23 | RF-417 | renumerado |  |
| RF-24 | RF-601 | renumerado |  |
| RF-25 | RF-602 e RF-605 | dividido | Ativar e arquivar artigos é o RF-602; a validade do conhecimento é o RF-605. |
| RF-26 | RF-603 | renumerado |  |
| RF-27 | RF-801 | renumerado |  |
| RF-28 | RF-701 | renumerado | O cadastro individual é o RF-701; a importação de matrículas por CSV é o RF-703. |
| RF-29 | RF-702 | reescrito e renumerado | Em vez de perfis, o gestor atribui um tipo de usuário, que reúne funções. |
| RF-30 | RF-704 | renumerado | Os chamados que não estão fechados perdem o responsável (F13). |
| RNF-07, RNF-10, RNF-12 | os mesmos | mantido | Mesmo número e mesmo sentido; só o texto foi atualizado. |
| RNF-01, RNF-02, RNF-03, RNF-04, RNF-05, RNF-06, RNF-08, RNF-09, RNF-11, RNF-13, RNF-14, RNF-15, RNF-16 | os mesmos | reescrito | Mesmo número, texto novo. O RNF-08 passou a dizer que o Moodle está fora do MVP, o RNF-09 passou a incluir o aviso push e o tempo real, o RNF-16 passou a dizer que cada usuário tem um único tipo e o RNF-03 separa os anexos da conversa dos anexos do chamado. |
| BR-A4, BR-A5, BR-B5, BR-B9, BR-C4, BR-E1, BR-F1, BR-F2, BR-G2, BR-G3, BR-G5, BR-H2, BR-I1 | os mesmos | mantido | Mesmo número e mesmo sentido. |
| BR-A1, BR-A2, BR-A3, BR-A6, BR-A7, BR-B1, BR-B2, BR-B3, BR-B4, BR-B6, BR-B7, BR-B8, BR-C1, BR-C2, BR-C3, BR-C5, BR-D1, BR-D2, BR-D3, BR-D4, BR-D5, BR-D6, BR-E5, BR-F3, BR-G1, BR-G4, BR-G6, BR-H1 | os mesmos | reescrito | Mesmo número, texto novo. |
| BR-A8 | BR-A8 | escrito pela primeira vez | O RNF-16 já citava a regra, mas ela não tinha linha no quadro de regras. |
| BR-E2 | BR-E6, BR-E7 e BR-E8 | removido | A regra de roteamento categoria → setor foi substituída pelos fluxos, com caminhos e etapas. |
| BR-E3 | BR-E10 | removido | Sem fluxo publicado, vale o fluxo geral de "Não classificado". |
| BR-E4 | BR-E10 | removido | Não há mais configuração obrigatória de um setor de triagem. |
| F1, F2, F3, F4, F5, F6, F7, F8, F9 | os mesmos | reescrito | Mesmo número, com origem, destino e regras corrigidos pelo código (Quadro 2.6). |
<!-- ids-antigos: fim -->

Fonte: elaborado pelos autores (2026).

São novos nesta versão os requisitos funcionais RF-101 a RF-104, RF-203, RF-205, RF-206, RF-302, RF-303, RF-308, RF-411, RF-413 a RF-415, RF-419, RF-503 a RF-506, RF-604, RF-606, RF-607, RF-703, RF-705 e RF-802 a RF-805; os requisitos não funcionais RNF-17 a RNF-22; as regras de negócio BR-A8 a BR-A11, BR-B10 a BR-B12, BR-C6 a BR-C11, BR-D7 a BR-D9, BR-E6 a BR-E12, BR-F4, BR-G7 a BR-G12, BR-I2, BR-I3 e BR-J1 a BR-J8; e as transições F10 a F13.

## Requisitos não funcionais

O Quadro 2.4 traz os requisitos não funcionais. A fonte de cada um é o manual da disciplina, uma lei, uma decisão do grupo ou uma regra de negócio. Os requisitos RNF-01 a RNF-16 mantêm os identificadores da versão anterior, com o texto atualizado pelo que o código faz. Os requisitos RNF-17 a RNF-22 são novos: a sessão, o mascaramento antes do envio à IA, os limites por minuto, a concorrência, o isolamento por instituição e a falha do provedor de IA. Todo limite tem número e unidade. A faixa de largura do RNF-02 é uma proposta do grupo e ainda precisa ser validada com a coordenação.

Quadro 2.4 — Requisitos não funcionais

| ID | Categoria | Requisito | Fonte |
|---|---|---|---|
| RNF-01 | Plataforma | O sistema deve ser uma aplicação web progressiva (PWA) instalável, com manifesto e *service worker*: *front-end* SPA em React 19 (Vite, TypeScript, Tailwind e componentes shadcn/Radix), *back-end* em ASP.NET Core Web API (C#, .NET 10) com API REST, banco PostgreSQL 18 com a extensão pgvector, arquivos em armazenamento compatível com S3 (MinIO) e envio de e-mail por SMTP. | Manual do PEI, seção 2.1.4 (UNIVAG, 2026); AD-001, AD-021, AD-023 |
| RNF-02 | Compatibilidade | A interface deve funcionar sem rolagem horizontal em telas de 360 px a 1920 px de largura, nas 2 últimas versões do Chrome, do Edge, do Firefox e do Safari; abaixo de 768 px, a navegação passa a uma barra inferior de 3 a 5 destinos. | Tema do PEI IV; AD-052; faixa proposta pelo grupo; os testes do código vão de 360 px a 1440 px, e o limite de 1920 px ainda não é testado |
| RNF-03 | Privacidade | O sistema deve exibir ao aluno, antes da primeira mensagem, um aviso visível de que as mensagens são analisadas por um provedor externo de inteligência artificial, com servidores fora do Brasil. As mensagens e os anexos da conversa vão a esse provedor; os anexos do chamado não são lidos pelo assistente. | LGPD (BRASIL, 2018); AD-031 |
| RNF-04 | Proteção de dados | O tratamento de dados pessoais deve seguir a LGPD e coletar apenas o necessário. O CPF não vai ao provedor de IA nem ao CSV de chamados (que também não traz nome, e-mail nem matrícula, com até 10.000 linhas); a liderança de semestre não vê a transcrição nem a matrícula; texto com CPF é recusado no artigo criado a partir de um chamado. | LGPD (BRASIL, 2018); Manual do PEI, seção 3.3 (UNIVAG, 2026); BR-A10 |
| RNF-05 | Segurança | Toda requisição à API deve exigir usuário autenticado; ficam de fora apenas as rotas de entrada (login, primeiro acesso, definição de senha, código, saída), a consulta pública da instituição (nome e imagens), a entrada pelo Moodle e a entrada do operador da plataforma. O acesso por MCP exige token pessoal. | BR-A1; decisão do grupo |
| RNF-06 | Rastreabilidade | A aplicação não deve oferecer nenhum meio de alterar ou apagar mensagens, eventos, versões e anexos: o banco recusa alteração e exclusão nas 7 tabelas de histórico, e o armazenamento de arquivos mantém versões. O prazo de retenção vai seguir a exigência do MEC, que ainda está pendente. | Exigência do MEC relatada pela coordenação |
| RNF-07 | Idioma | A interface e as mensagens do sistema devem estar em português do Brasil, com datas no formato local e no fuso de cada instituição. | Público-alvo: alunos do Univag |
| RNF-08 | Integração | O produto mínimo viável não deve depender de integração com o sistema acadêmico, o Portal do Aluno nem o Moodle. O código já traz a entrada pelo Moodle (LTI 1.3) só para alunos, mas ela está fora do recorte do MVP. | Escopo do produto; AD-048 |
| RNF-09 | Notificação | O sistema deve avisar o aluno por e-mail (SMTP, com fila e até 5 tentativas) e por Web Push (VAPID), e atualizar as telas de chamado em tempo real (SignalR, com consulta de reserva a cada 15 s sem conexão e a cada 60 s com conexão). | Escopo do produto; AD-022; pergunta em aberto no capítulo de contexto (padrão assumido: entram no MVP) |
| RNF-10 | Entrega | O código-fonte deve ficar em um repositório público no GitHub, e a documentação deve seguir as normas da ABNT. | Manual do PEI, Apêndices D e F (UNIVAG, 2026) |
| RNF-11 | Anexos | Os anexos devem ser arquivos PDF, JPG ou PNG, com o tipo conferido pelos primeiros bytes do arquivo e com até 10 MB (10 MiB) cada; a conversa aceita até 3 anexos no total. O PDF da base de conhecimento tem limite próprio de 20 MB. | AD-031 |
| RNF-12 | Segurança | O sistema não deve ter autocadastro: só entra quem foi cadastrado antes pela instituição; o link de primeiro acesso só é gerado para um CPF cadastrado e ativo, e a resposta é a mesma nos dois casos (RF-102). | BR-A1 |
| RNF-13 | Segurança | Cada usuário deve ver apenas o que lhe cabe, e o servidor deve verificar as regras em toda requisição, e não só a interface: o aluno, as suas conversas e os seus chamados, sem as notas internas, o resumo nem as fontes; a equipe, os chamados dos setores em que está vinculada, e ela perde o acesso quando o chamado sai deles; a liderança de semestre, o chamado sem a transcrição nem a matrícula; quem vê todos os chamados, só em leitura. O papel é calculado para cada chamado. | BR-A4, BR-A5, BR-A6, BR-A9, BR-A10, BR-G2 |
| RNF-14 | Segurança | O usuário desativado não deve conseguir entrar, e a sessão já aberta cai na requisição seguinte; o histórico dele continua intacto e atribuído a ele. | BR-A7 |
| RNF-15 | Segurança | A sessão deve usar cookie HttpOnly, seguro e SameSite Strict. A senha tem de 8 a 128 caracteres e é guardada só como *hash* (PBKDF2 do `PasswordHasher` do ASP.NET Core Identity, que é o único recurso do Identity usado). A verificação em duas etapas é opcional (TOTP de 6 dígitos, passo de 30 s, janela de ±1 passo, código usado não repete) e vem com 10 códigos de recuperação. | AD-081; orientação do professor (aulas de 16/09 e 22/09) |
| RNF-16 | Segurança | Cada usuário deve ter um único tipo, que define as funções dele (13 códigos). O sistema só conhece o tipo e as funções depois do login, e nenhum endpoint anterior ao login devolve perfil. | BR-A8; AD-076, AD-080 |
| RNF-17 | Segurança | A sessão deve cair após 1 hora sem uso e, mesmo com uso, 8 horas depois do login; trocar a senha encerra as outras sessões. | AD-081 |
| RNF-18 | Privacidade | Antes de enviar o texto ao provedor de IA, o sistema deve trocar cada e-mail por "[e-mail removido]" e cada sequência de 8 ou mais dígitos por "[número removido]"; o pedido nunca leva nome, CPF, matrícula nem curso. Os anexos vão sem esse mascaramento, o que depende do aceite da instituição. | AD-031 |
| RNF-19 | Segurança | O sistema deve limitar as requisições por minuto, respondendo 429: 5 por IP nas rotas de acesso; 10 mensagens por usuário no assistente; 30 ações por usuário no chamado; 5 exportações por usuário; 60 por IP na consulta pública da instituição e 60 por token no MCP. | Decisão do grupo (proteção contra uso abusivo) |
| RNF-20 | Concorrência | Quando duas pessoas alterarem o mesmo chamado ao mesmo tempo, o sistema deve aceitar uma e recusar a outra com o aviso para recarregar, usando a versão do registro no banco (`xmin`). | Decisão do grupo (duas pessoas no mesmo chamado) |
| RNF-21 | Isolamento | Todos os dados devem ficar isolados por instituição: toda consulta é filtrada pela instituição da sessão, a gravação recusa registro de outra instituição e os arquivos ficam em pastas prefixadas pela instituição. | AD-008 |
| RNF-22 | Disponibilidade do provedor | Quando o provedor de IA falhar (erro, tempo esgotado em 20 s, resposta inválida ou falha na busca vetorial), o assistente deve responder com o texto fixo de "não encontrei" e oferecer o atendente; não há troca automática de provedor. | AD-089 |

Fonte: elaborado pelos autores (2026).

O grupo ainda não definiu metas de desempenho e de disponibilidade. Quando forem definidas, elas entram no Quadro 2.4 com número e unidade. Metas de desempenho e de disponibilidade: [a preencher pelo grupo].

## Regras de negócio

As regras de negócio vêm da especificação de regras de negócio do projeto e do que o código do produto faz. Elas valem para qualquer configuração do piloto, como as categorias, os setores, os fluxos e os artigos, que ainda vão sair do levantamento com a coordenação. O Quadro 2.5 resume as regras por grupo. Os códigos são os mesmos da coluna Origem do Quadro 2.2. Os grupos A a I mantêm os códigos da versão anterior, com as regras novas no fim de cada grupo, e o grupo J reúne os prazos. As regras de roteamento por categoria e de setor de triagem da versão anterior foram removidas e substituídas pelas regras de fluxo, de BR-E6 em diante (Quadro 2.3).

Quadro 2.5 — Regras de negócio por grupo

| Grupo | ID | Regra |
|---|---|---|
| A. Identidade e acesso | BR-A1 | Só acessa o sistema quem foi cadastrado antes; não há autocadastro. O gestor cadastra os usuários um a um, e as matrículas dos alunos entram por importação. |
| A. Identidade e acesso | BR-A2 | O tipo do usuário define as funções que ele tem, entre 13 códigos fixos (Quadro 2.9). Aluno, Atendente e Gestor são os tipos de partida de toda instituição; ela pode criar outros, como o Líder de semestre, até 30 tipos no total. |
| A. Identidade e acesso | BR-A3 | O aluno só usa o assistente com ao menos uma matrícula ativa; quem atende só vê a fila se estiver vinculado a ao menos um setor. |
| A. Identidade e acesso | BR-A4 | O aluno vê apenas as suas conversas e os seus chamados. |
| A. Identidade e acesso | BR-A5 | O atendente vê apenas os chamados que estão em um dos seus setores; quando o chamado é encaminhado para fora deles, ele perde o acesso. |
| A. Identidade e acesso | BR-A6 | Quem tem a função de ver todos os chamados (o gestor, por padrão) lê qualquer chamado, qualquer setor e o painel, mas só lê: não executa ações no chamado em que não é parte. |
| A. Identidade e acesso | BR-A7 | O usuário desativado não acessa o sistema; os registros dele continuam intactos e atribuídos a ele, e os chamados que ele atendia, se não estiverem fechados, perdem o responsável. |
| A. Identidade e acesso | BR-A8 | Cada usuário tem um único tipo, e as funções dele só são conhecidas depois do login; até lá ele é apenas um usuário, e nenhuma tela anterior ao login mostra perfil. |
| A. Identidade e acesso | BR-A9 | O papel no chamado é calculado para cada chamado, na ordem: ALUNO (é o solicitante), ATENDENTE ou LIDER (tem a função de atender e está no setor do chamado; LIDER quando o setor é de liderança de semestre) e LEITURA (vê todos os chamados, sem ser parte). Quem não tem nenhum dos quatro recebe "não encontrado". |
| A. Identidade e acesso | BR-A10 | A liderança de semestre vê o chamado do setor dela sem a transcrição da conversa nem o número da matrícula do aluno, não exporta chamados, não consulta indicadores e não baixa os anexos da conversa. |
| A. Identidade e acesso | BR-A11 | A importação de matrículas é tudo ou nada: se qualquer linha do arquivo tiver erro, nenhuma é gravada. |
| B. Conversa com o assistente | BR-B1 | A conversa pertence a exatamente um aluno e começa com uma mensagem em texto livre de 1 a 1000 caracteres; o aluno envia no máximo 10 mensagens por conversa. |
| B. Conversa com o assistente | BR-B2 | O assistente responde somente com base nas fontes vigentes: o servidor busca os 5 trechos mais próximos da pergunta em artigos ativos e documentos ativos dentro da validade, e a IA só redige a partir deles. O aluno nunca vê as fontes. |
| B. Conversa com o assistente | BR-B3 | Depois de uma resposta, o assistente pergunta "Isso resolveu?", com exatamente duas opções: Sim e Não. A pergunta não aparece depois de uma pergunta de esclarecimento, de "não encontrei" ou de "fora do escopo". |
| B. Conversa com o assistente | BR-B4 | O texto da IA só é mostrado depois de o servidor conferir, nesta ordem: fonte citada existente, texto de até 700 caracteres, trechos literais de 20 a 400 caracteres contidos na fonte (sem diferenciar caixa nem espaços), links só das fontes citadas e todo número do texto presente nas fontes. Qualquer falha vira o texto fixo "não encontrei" com a opção de falar com atendente. |
| B. Conversa com o assistente | BR-B5 | A resposta Sim encerra a conversa como resolvida pelo autoatendimento. |
| B. Conversa com o assistente | BR-B6 | A resposta Não não grava nada e não encerra a conversa: a tela pergunta se o aluno quer explicar melhor ou falar com um atendente. |
| B. Conversa com o assistente | BR-B7 | Toda conversa termina com exatamente um desfecho: resolvida pelo autoatendimento, transferida (virou chamado), encerrada pelo aluno ou abandonada. Com desfecho, a conversa não aceita mensagem, avaliação nem nova transferência. |
| B. Conversa com o assistente | BR-B8 | A conversa guarda uma cópia de cada resposta exibida, com o texto, o que o modelo devolveu, as fontes citadas, os trechos e a versão da fonte; as mensagens e as citações só recebem acréscimos. |
| B. Conversa com o assistente | BR-B9 | Uma conversa gera no máximo um chamado; um problema novo exige uma conversa nova. |
| B. Conversa com o assistente | BR-B10 | O assistente só trata de assuntos acadêmicos e administrativos da instituição; pedido fora disso, ou que traga código ou SQL, recebe o texto fixo de "fora do escopo". |
| B. Conversa com o assistente | BR-B11 | O aluno pode anexar até 3 arquivos por conversa, no total, em PDF, JPG ou PNG de até 10 MB; os anexos vão ao provedor de IA como dado e nunca como fonte de resposta. |
| B. Conversa com o assistente | BR-B12 | A pergunta de esclarecimento tem até 200 caracteres, termina em "?", não tem link e não pode ser a terceira seguida. |
| C. Base de conhecimento | BR-C1 | O artigo tem título de até 200 caracteres, perguntas relacionadas, categoria, resposta e links opcionais; cada edição guarda uma versão com esses campos. |
| C. Base de conhecimento | BR-C2 | A situação do artigo é rascunho, ativo ou arquivado; só o artigo ativo e vigente é usado pelo assistente. O artigo arquivado pode voltar a ativo, e o rascunho pode ser arquivado. |
| C. Base de conhecimento | BR-C3 | Só quem tem a função de gerenciar o conhecimento cria, edita, ativa e arquiva artigos e documentos. |
| C. Base de conhecimento | BR-C4 | Todo artigo pertence a exatamente uma categoria. |
| C. Base de conhecimento | BR-C5 | Editar um artigo cria uma nova versão, em qualquer situação, e as versões anteriores são mantidas; as conversas mantêm a versão que citaram, e a equipe vê o aviso de que o artigo foi atualizado depois. |
| C. Base de conhecimento | BR-C6 | O documento é um PDF de até 20 MB e com texto, dividido em trechos de 1500 caracteres; fica ativo ou arquivado, e o arquivado não volta a ativo. |
| C. Base de conhecimento | BR-C7 | Todo artigo e documento tem validade, de 12 meses por padrão. A situação é calculada na leitura e nunca gravada: vigente, vence em breve (até 30 dias) ou vencido. O item vencido continua ativo, mas o assistente não o usa. |
| C. Base de conhecimento | BR-C8 | Renovar só estende a validade, sem criar versão, e é recusado em artigo ou documento arquivado. Uma nova versão também refaz a validade. |
| C. Base de conhecimento | BR-C9 | O sistema avisa por e-mail quem gerencia o conhecimento, um e-mail por pessoa, quando um item ativo chega a 30 dias, a 7 dias e ao vencimento; grava só o marco mais grave. |
| C. Base de conhecimento | BR-C10 | O artigo criado a partir de um chamado nasce em rascunho, de chamado resolvido ou fechado, por quem atende; só há um por chamado, a categoria é a atual do chamado e texto com CPF é recusado. |
| C. Base de conhecimento | BR-C11 | Link para arquivo hospedado fora (Drive, Dropbox, OneDrive e semelhantes, ou extensão de arquivo) é recusado: o arquivo deve ser anexado como PDF. |
| D. Conversa vira chamado | BR-D1 | O chamado só é criado depois que o aluno confirma, em um diálogo, o pedido de falar com um atendente ou o atendimento direto. |
| D. Conversa vira chamado | BR-D2 | O chamado guarda a conversa, o solicitante, a matrícula, o semestre (congelado na abertura), o título, o resumo da IA, a categoria e o setor. A transcrição e as fontes são lidas da conversa; o aluno não vê o resumo nem as fontes. |
| D. Conversa vira chamado | BR-D3 | O título é a primeira mensagem do aluno, cortada em 120 caracteres; o resumo da IA é o último resumo não vazio, cortado em 500 caracteres. |
| D. Conversa vira chamado | BR-D4 | A categoria do chamado vem, nesta ordem, do aluno (ALUNO, quando ele escolhe o assunto), da sugestão da IA (IA), do último artigo citado (ARTIGO) ou da categoria padrão "Não classificado" (PADRAO). A origem fica gravada, e a categoria original é mantida para os indicadores. |
| D. Conversa vira chamado | BR-D5 | O número do chamado tem o formato ESC-NNNNNN, é sequencial por instituição, gerado na mesma transação da abertura e nunca reutilizado; o mesmo número pode existir em instituições diferentes. |
| D. Conversa vira chamado | BR-D6 | Na criação, o aluno vê o número do chamado e a meta de primeira resposta, e o chamado aparece na lista dele. |
| D. Conversa vira chamado | BR-D7 | O chamado exige matrícula ativa. Se o aluno tiver mais de uma, ele escolhe uma; se tiver uma só, ela é usada. |
| D. Conversa vira chamado | BR-D8 | Pedir o atendimento de novo para a mesma conversa devolve o mesmo chamado; o atendimento direto repetido com o mesmo texto em até 120 segundos também. |
| D. Conversa vira chamado | BR-D9 | O atendimento direto cria uma conversa de uma mensagem (a descrição, de 1 a 2000 caracteres) já transferida, sem chamar a IA, com a categoria "Não classificado", e nunca passa pela liderança de semestre. |
| E. Classificação, fluxos e subida | BR-E1 | Todo chamado está em exatamente um setor o tempo todo. |
| E. Classificação, fluxos e subida | BR-E5 | O atendente pode reclassificar o chamado, isto é, mudar a categoria. Reclassificar não muda o setor; só o encaminhamento ou a subida mudam. A categoria original é mantida para os indicadores, e o chamado sai do fluxo. |
| E. Classificação, fluxos e subida | BR-E6 | Cada categoria tem um fluxo, com versões publicadas imutáveis e um único rascunho; vale a maior versão publicada, e o chamado guarda a versão, o caminho e a etapa em que entrou. |
| E. Classificação, fluxos e subida | BR-E7 | O fluxo tem até 10 caminhos. O primeiro cujas condições casam com a matrícula vence; o último é o padrão e não tem condição. As condições são curso, semestre (1 a 12), turno e modalidade, com E entre atributos e OU dentro de cada um; matrícula sem turno não casa condição de turno. |
| E. Classificação, fluxos e subida | BR-E8 | Cada caminho tem de 1 a 5 etapas; o destino de cada uma é um setor, a coordenação do curso da matrícula ou a liderança do semestre. A liderança só pode ser a primeira etapa, nunca a última, e só vale quando há conversa; etapa que não resolve um destino é pulada. |
| E. Classificação, fluxos e subida | BR-E9 | O gestor edita o rascunho, pode simular o destino para um curso, semestre, turno e modalidade e publica uma nova versão; chamados já abertos não mudam de versão. |
| E. Classificação, fluxos e subida | BR-E10 | Sem fluxo publicado para a categoria, ou sem etapa que resolva um destino, vale o fluxo geral de "Não classificado". |
| E. Classificação, fluxos e subida | BR-E11 | A subida manual leva o chamado, com motivo, para a etapa seguinte que resolva um destino: ele volta a Aberto, sem responsável, e a subida não conta como encaminhamento. A etapa de liderança nunca é destino de uma subida. |
| E. Classificação, fluxos e subida | BR-E12 | A subida por prazo só vale para chamado em Aberto ou Em atendimento, em etapa com prazo (de 1 a 720 horas), sem resposta pública da equipe desde a entrada na etapa; chamado em Aguardando aluno não sobe. |
| F. Ciclo de vida do chamado | BR-F1 | Qualquer transição de estado fora do Quadro 2.6 é recusada. |
| F. Ciclo de vida do chamado | BR-F2 | Fechado é estado final; o chamado fechado não aceita novas mensagens. |
| F. Ciclo de vida do chamado | BR-F3 | Um atendente do setor pode assumir um chamado que está com outro; em Em atendimento e Aguardando aluno, assumir só troca o responsável, e a troca fica registrada. |
| F. Ciclo de vida do chamado | BR-F4 | Cancelado e duplicado não são estados: são motivos de fechamento, junto com confirmado e fechado automaticamente. Não há motivo próprio para o chamado resolvido por falta de resposta. |
| G. Atendimento do chamado | BR-G1 | O aluno pode enviar respostas públicas no seu chamado em qualquer estado diferente de Fechado; em Resolvido, a resposta dele é tratada como rejeição da resolução, com o mesmo prazo. |
| G. Atendimento do chamado | BR-G2 | A equipe pode enviar respostas públicas e notas internas; o aluno nunca vê as notas internas. |
| G. Atendimento do chamado | BR-G3 | Mensagens não podem ser editadas nem excluídas depois de enviadas. |
| G. Atendimento do chamado | BR-G4 | Encaminhar exige um setor comum de destino, ativo e diferente do atual, e um motivo, guardado como nota interna. O chamado volta a Aberto no setor de destino, sem responsável, sai do fluxo e a contagem de encaminhamentos aumenta em 1. Liderança de semestre não encaminha. |
| G. Atendimento do chamado | BR-G5 | O aluno e a equipe podem anexar arquivos às respostas públicas (nunca às notas internas), em PDF, JPG ou PNG de até 10 MB. |
| G. Atendimento do chamado | BR-G6 | O aluno recebe e-mail e Web Push a cada resposta pública da equipe, na marcação de duplicado, na resolução (manual ou automática) e no lembrete; nota interna nunca avisa. As outras mudanças só aparecem no aplicativo, em tempo real. |
| G. Atendimento do chamado | BR-G7 | Só o responsável responde, resolve ou marca como duplicado; quem tem a função de intervir também pode. Sem responsável, o atendente que responde passa a ser o responsável. Os demais recebem recusa. Anotar não exige ser o responsável. |
| G. Atendimento do chamado | BR-G8 | Marcar como duplicado exige o número de outro chamado do mesmo aluno; o chamado fecha com o motivo "duplicado", o aluno recebe a mensagem "Este pedido continua em ..." e o chamado sai dos indicadores. |
| G. Atendimento do chamado | BR-G9 | A resolução vale para chamado Aberto, Em atendimento ou Aguardando aluno, e exige um texto de 1 a 4000 caracteres, visível ao aluno. |
| G. Atendimento do chamado | BR-G10 | O atraso só existe para chamado Aberto ou Em atendimento. A primeira resposta atrasa quando não há resposta pública da equipe até a meta (24 horas por padrão); a resolução atrasa depois da meta (120 horas por padrão), somado o tempo em Aguardando aluno. |
| G. Atendimento do chamado | BR-G11 | O aviso de atraso vai primeiro ao responsável (ou aos atendentes do setor) e se repete a cada 24 horas só para quem vê todos os chamados; o atraso nunca fecha nem resolve o chamado. |
| G. Atendimento do chamado | BR-G12 | Cada setor tem respostas prontas, de uso da equipe do setor; elas não dependem do estado do chamado. |
| H. Histórico e auditoria | BR-H1 | Toda criação, transição, atribuição, encaminhamento, subida, reclassificação, resposta, nota, anexo e lembrete é registrado com autor, data e hora; os atos do sistema ficam sem autor. |
| H. Histórico e auditoria | BR-H2 | O histórico do chamado só recebe acréscimos e pode ser visto por quem vê o chamado; o aluno não vê as notas internas nem os eventos. |
| I. Indicadores | BR-I1 | Duas medidas não são feitas pelo sistema: se o aluno deixou de procurar outros canais e se as mensagens diretas à coordenação diminuíram. Elas são medidas no piloto, com a linha de base e uma pesquisa com os alunos. |
| I. Indicadores | BR-I2 | Os chamados fechados como duplicados ficam fora de todos os indicadores. |
| I. Indicadores | BR-I3 | Os indicadores usam o fuso da instituição e o período de 00:00 do primeiro dia a 00:00 do dia seguinte ao último. O tempo de resolução desconta o tempo em Aguardando aluno. Os indicadores de conversa ficam em branco quando o painel é filtrado por setor. |
| J. Prazos | BR-J1 | O agendador roda a cada 60 segundos e executa as tarefas item a item, de forma segura contra duas execuções ao mesmo tempo; o envio de e-mail tem até 5 tentativas. |
| J. Prazos | BR-J2 | A conversa sem desfecho e sem mensagem do aluno há 30 minutos (por padrão) é marcada como abandonada. |
| J. Prazos | BR-J3 | O chamado em Aguardando aluno gera um lembrete ao aluno após 3 dias e passa a Resolvido, com o texto "Encerrado por falta de resposta", após 7 dias; o aluno ainda pode rejeitar essa resolução. |
| J. Prazos | BR-J4 | O chamado Resolvido fecha sozinho, com o motivo "fechado automaticamente", 7 dias após a resolução; o mesmo prazo é o limite para o aluno rejeitar a resolução. |
| J. Prazos | BR-J5 | A validade de um artigo ou documento novo, de uma nova versão ou de uma renovação é de 12 meses, a contar de hoje, por padrão. |
| J. Prazos | BR-J6 | As metas de primeira resposta (24 horas) e de resolução (120 horas) valem para o atraso, para a previsão mostrada ao aluno e para os indicadores de prazo. |
| J. Prazos | BR-J7 | Cada etapa de um fluxo pode ter um prazo próprio de 1 a 720 horas, que não faz parte dos prazos configuráveis por instituição. |
| J. Prazos | BR-J8 | Os 7 prazos do Quadro 2.11 têm um valor padrão e o operador da plataforma pode sobrescrevê-los para cada instituição, dentro de faixas que o sistema valida: a resolução não é menor que a primeira resposta, e o lembrete vem antes da resolução automática. |

Fonte: elaborado pelos autores com base na especificação de regras de negócio do projeto e no código do produto (2026).

O chamado passa pelos estados Aberto, Em atendimento, Aguardando aluno, Resolvido e Fechado. O Quadro 2.6 lista as únicas transições aceitas (RF-401). Cancelado e duplicado não são estados: são motivos do fechamento, junto com confirmado e fechado automaticamente (BR-F4). Os prazos citados vêm do Quadro 2.11.

Quadro 2.6 — Transições de estado do chamado

| Transição | De | Para | Gatilho | Quem executa | Regras |
|---|---|---|---|---|---|
| F1 | Nenhum (criação) | Aberto | O aluno transfere a conversa ou pede atendimento direto | Aluno | Sem responsável; número ESC-NNNNNN; setor e etapa vêm do fluxo da categoria |
| F2 | Aberto | Em atendimento | Assumir, ou primeira resposta pública sem a marca "aguardando" | Atendente ou líder do setor | Quem assume ou responde passa a ser o responsável. Em Em atendimento e Aguardando aluno, assumir só troca o responsável |
| F3 | Aberto ou Em atendimento | Aguardando aluno | Resposta pública marcada como "aguardando o aluno" | Atendente ou líder | Avisa o aluno; pausa a meta de resolução. Resposta sem a marca, em Aguardando aluno, devolve a Em atendimento |
| F4 | Aguardando aluno | Em atendimento | O aluno responde | Aluno | Automática; o responsável não muda |
| F5 | Aberto, Em atendimento ou Aguardando aluno | Resolvido | Resolver | Responsável, ou quem tem a função de intervir | Texto de resolução obrigatório (1 a 4000 caracteres), visível ao aluno; avisa o aluno |
| F6 | Resolvido | Em atendimento (ou Aberto) | O aluno rejeita a resolução, ou escreve na resolução | Aluno | Só dentro do prazo de confirmação; motivo obrigatório; reaberturas + 1. Sem responsável ativo, volta a Aberto no mesmo setor |
| F7 | Resolvido | Fechado | O aluno confirma, ou o prazo de confirmação vence | Aluno ou sistema | Motivo: confirmado ou fechado automaticamente (7 dias por padrão) |
| F8 | Aberto, Em atendimento ou Aguardando aluno | Fechado | O aluno cancela | Aluno | Motivo: cancelado; justificativa opcional; não vale em Resolvido |
| F9 | Aberto, Em atendimento ou Aguardando aluno | Aberto, em outro setor | Encaminhar | Atendente do setor atual | Motivo obrigatório (nota interna); sem responsável; encaminhamentos + 1; sai do fluxo. Conforme o RF-410 |
| F10 | Aberto, Em atendimento ou Aguardando aluno (manual); Aberto ou Em atendimento (por prazo) | Aberto, na etapa seguinte do fluxo | Subir, ou o prazo da etapa vence | Atendente ou líder; ou o sistema | Motivo obrigatório na subida manual; sem responsável; não conta como encaminhamento |
| F11 | Aberto, Em atendimento ou Aguardando aluno | Fechado | Marcar como duplicado | Atendente do setor | Motivo: duplicado; exige o número de outro chamado do mesmo aluno; avisa o aluno; sai dos indicadores |
| F12 | Aguardando aluno | Resolvido | O aluno não responde por 7 dias (por padrão) | Sistema | Mensagem "Encerrado por falta de resposta"; avisa o aluno, que ainda pode rejeitar (F6) |
| F13 | Em atendimento ou Aguardando aluno (os abertos e resolvidos só perdem o responsável) | Aberto | O gestor desativa o responsável | Gestor | Sem responsável; em Resolvido o estado não muda |

Fonte: elaborado pelos autores com base na especificação de regras de negócio do projeto e no código do produto (2026).

A Figura 2.1 desenha as transições do Quadro 2.6 como um diagrama de estados. Cada seta traz o código da transição, o gatilho, a condição entre colchetes e o efeito depois da barra. Os estados Aberto, Em atendimento e Aguardando aluno ficam dentro do estado composto Em andamento, porque a resolução (F5), o cancelamento (F8), o encaminhamento (F9), a subida (F10) e a marcação de duplicado (F11) valem para os três. Por isso, cada uma dessas transições aparece uma vez só, saindo de Em andamento, com a condição [em andamento] no rótulo. O F3 e o F13, que não valem para os três, têm uma seta para cada estado de origem, e o F6 tem duas setas, porque o destino depende de haver um responsável ativo. O fechamento mostra o motivo depois da barra, e uma nota ao lado do estado Fechado lista os quatro motivos.

Figura 2.1 — Diagrama de estados do chamado

![Diagrama de estados do chamado com as transições F1 a F13](diagramas/estados-chamado.png)

Fonte: elaborado pelos autores com base na especificação de regras de negócio do projeto e no código do produto (2026).

A conversa com o assistente tem um ciclo próprio, mostrado na Figura 2.2. Ela nasce aberta, com a primeira mensagem do aluno, e termina com exatamente um dos quatro desfechos (BR-B7): resolvida pelo autoatendimento, quando o aluno responde Sim a "Isso resolveu?"; transferida, quando a conversa vira chamado; encerrada pelo aluno; ou abandonada, depois de 30 minutos sem mensagem do aluno, por padrão. A resposta Não não muda o estado: a conversa continua aberta (BR-B6). Os quatro desfechos são finais. O atendimento direto cria a conversa já transferida.

Figura 2.2 — Diagrama de estados da conversa

![Diagrama de estados da conversa com os quatro desfechos](diagramas/estados-conversa.png)

Fonte: elaborado pelos autores com base no código do produto (2026).

O artigo da base de conhecimento tem a situação rascunho, ativa ou arquivada, mostrada na Figura 2.3 (BR-C2). O artigo novo nasce em rascunho, passa a ativo ao ser ativado e pode ser arquivado, inclusive direto do rascunho. Só o artigo arquivado volta a ativo; ninguém volta a rascunho. A validade não é uma situação: é calculada a cada leitura, como vigente, vence em breve (até 30 dias) ou vencida, e o artigo vencido continua ativo, mas o assistente deixa de usá-lo (BR-C7). O documento PDF só tem as situações ativo e arquivado, e o arquivado não volta a ativo (BR-C6).

Figura 2.3 — Diagrama de estados do artigo

![Diagrama de estados do artigo com a volta de arquivado a ativo](diagramas/estados-artigo.png)

Fonte: elaborado pelos autores com base no código do produto (2026).

Os indicadores do painel (RF-801 a RF-803) seguem as definições do Quadro 2.7. Os tempos são medidos em tempo corrido, sem descontar o horário fora do expediente. O período usa o fuso da instituição, do início do primeiro dia ao fim do último (BR-I3). O tempo de resolução desconta o tempo em Aguardando aluno, e os chamados fechados como duplicados ficam fora de todos os indicadores (BR-I2). Com o painel filtrado por setor, os indicadores de conversa ficam em branco. As duas medidas da regra BR-I1 ficam fora do sistema e são comparadas com a linha de base no piloto. O quadro traz os 14 indicadores do painel, dois complementos do painel (a série do período e os desfechos das conversas), os detalhes de prazo e a categoria certa na abertura. A coluna Requisito diz onde cada definição é pedida.

Quadro 2.7 — Definição dos indicadores

| Indicador | Definição | Requisito |
|---|---|---|
| Alunos ativos | Alunos diferentes com pelo menos uma conversa criada no período | RF-801 |
| Conversas | Conversas criadas no período, com ou sem desfecho | RF-801 |
| Taxa de autoatendimento | Conversas resolvidas pelo autoatendimento divididas pelas conversas com desfecho | RF-801 |
| Taxa de escalonamento | Conversas transferidas divididas pelas conversas com desfecho | RF-801 |
| Taxa de abandono | Conversas abandonadas divididas pelas conversas com desfecho | RF-801 |
| Taxa de perguntas sem artigo | Conversas com ao menos uma resposta "não encontrei" divididas por todas as conversas do período | RF-801 |
| Chamados abertos | Chamados em qualquer estado diferente de Fechado no momento da consulta (a tela mostra "Chamados abertos agora") | RF-801 |
| Chamados resolvidos | Chamados que chegaram a Resolvido pelo menos uma vez no período, contados uma só vez | RF-801 |
| Tempo até a primeira resposta | Da criação do chamado até a primeira resposta pública da equipe, em horas, sobre os chamados criados no período; a nota interna não conta. A API devolve a média e a tela mostra mediana e P90 | RF-801 |
| Tempo de resolução | Da criação do chamado até a última transição para Resolvido, descontado o tempo em Aguardando aluno, sobre os chamados criados no período | RF-801 |
| Roteamento correto | Chamados resolvidos no período sem encaminhamento divididos pelos chamados resolvidos no período; a subida do fluxo não conta como encaminhamento | RF-801 |
| Taxa de reabertura | Chamados resolvidos no período com pelo menos uma reabertura divididos pelos chamados resolvidos no período | RF-801 |
| Principais categorias | Até 5 categorias por número de conversas (categorias citadas) e até 5 por número de chamados criados (categoria original) | RF-801 |
| Indicador principal | Conversas resolvidas pelo autoatendimento somadas aos chamados criados no período que fecharam como confirmados ou fechados automaticamente, sem reabertura, divididos pelas conversas com desfecho | RF-801 |
| Série do período | Um ponto por dia, até 62 dias; acima disso, um por semana, começando na segunda-feira, com conversas, chamados abertos e resolvidos | RF-801 (complemento do painel) |
| Desfechos das conversas | Contagem de conversas por desfecho e das que ainda não têm desfecho | RF-801 (complemento do painel) |
| Mediana e P90 | Mediana e percentil 90 (o valor de posição ⌈0,9 × n⌉) da primeira resposta e da resolução, em horas | RF-802 |
| Percentual no prazo | Primeira resposta: respostas dentro da meta (24 horas por padrão) divididas pelos chamados criados no período que já têm resposta. Resolução: tempos dentro da meta (120 horas por padrão, sem o tempo em Aguardando aluno) divididos pelos chamados resolvidos no período. Com menos de 10 casos, o valor fica em branco | RF-802 |
| Atraso agora | Chamados em Aberto ou Em atendimento que hoje estouraram a meta, e há quantos dias o mais antigo estourou | RF-802 |
| Categoria certa na abertura | Chamados criados no período cuja categoria não mudou depois da abertura, divididos pelos chamados criados, no total e por origem da categoria (IA, ALUNO, ARTIGO, PADRAO), com as categorias mais corrigidas | RF-803 |

Fonte: elaborado pelos autores com base na especificação de regras de negócio do projeto e no código do produto (2026).

## Restrições

As restrições são condições impostas ao projeto de fora do produto: pela disciplina, pelo calendário, pelo escopo combinado ou por decisões de terceiros que ainda estão pendentes. O Quadro 2.8 lista as que estão documentadas.

Quadro 2.8 — Restrições do projeto

| Restrição | Fonte |
|---|---|
| A aplicação deve ser uma SPA e/ou um aplicativo híbrido, com *front-end* em Angular, React ou Vue e *back-end* com *web services* REST. O manual cita PHP, Java ou Node.js para o *back-end*; o grupo escolheu o ASP.NET Core (RNF-01), apoiado na seção 2.1.4 do manual, que aceita outras tecnologias, e ainda vai confirmar essa escolha com o professor orientador. | Manual do PEI, seção 2.1.4 e Apêndices D.1 a D.3 (UNIVAG, 2026) |
| O produto mínimo viável não depende de integração com o Portal do Aluno, o sistema acadêmico nem o sistema financeiro, e a entrada pelo Moodle (LTI 1.3), que o código já traz, está fora do MVP (RNF-08). | Escopo do produto |
| O código-fonte fica em um repositório público no GitHub, e o documento final segue a estrutura do Apêndice D.5 e as normas da ABNT (RNF-10). | Manual do PEI, Apêndices D e F (UNIVAG, 2026) |
| O trabalho segue o calendário da disciplina: Relatório Periódico 3 em 16/10; apresentação das funcionalidades implementadas de 27/10 a 30/10; documentação no AVA em 30/10; primeira versão do projeto no AVA em 13/11; aplicação disponível para a banca em 20/11; projeto documentado e código-fonte no GitHub até 27/11. | Calendário do PEI IV (UNIVAG, 2026); a data do RP3 vem da tarefa publicada no AVA |
| O piloto é pequeno: uma instituição (o Univag), uma coordenação (a dos cursos de tecnologia), os alunos de Análise e Desenvolvimento de Sistemas, até três setores e de 10 a 30 artigos na base de conhecimento. | Escopo do produto |
| **Pendente:** a liderança de semestre depende da aceitação da coordenação. O padrão assumido é que ela entra no MVP, com o fluxo decidindo se o chamado passa por ela (BR-E8); uma resposta diferente vira mudança própria. | Pergunta em aberto do capítulo de contexto; AD-041 e AD-042 do código |
| **Pendente:** o envio das mensagens e dos anexos da conversa a um provedor externo de inteligência artificial (OpenAI ou Google, por instituição) depende do aceite da UNIVAG, à luz da LGPD (art. 33, transferência internacional de dados). Os anexos seguem sem mascaramento (RNF-18). | LGPD (BRASIL, 2018); AD-031, AD-089 |
| **Pendente:** o prazo de retenção dos registros exigido pelo MEC não foi informado; enquanto isso, nada é apagado (RNF-06). | Exigência do MEC relatada pela coordenação |

Fonte: elaborado pelos autores com base no Manual do PEI (UNIVAG, 2026) e no código do produto.

## Funções, permissões e prazos

O sistema decide o que cada pessoa pode fazer por funções, e não por perfis fixos. O Quadro 2.9 lista as 13 funções, que são um catálogo fechado, e mostra com quais delas cada tipo de usuário começa. O gestor pode editar as funções do Atendente e criar outros tipos (RF-702), mas o Aluno e o Gestor não mudam: o Aluno tem só `assistente.usar`, e o Gestor recebe todas as outras, inclusive as que vierem a ser criadas. A coluna Observação marca três funções como "além do MVP": elas já existem no código, mas nenhum requisito funcional deste capítulo as descreve.

Quadro 2.9 — Funções e tipos de usuário

| Função | O que libera | Gestor | Atendente | Líder de semestre | Aluno | Observação |
|---|---|---|---|---|---|---|
| `assistente.usar` | Conversar com o assistente, pedir atendimento direto e acompanhar as próprias solicitações; exige matrícula ativa | não | não | sim | sim |  |
| `fila.atender` | Ver e atender os chamados dos setores em que a pessoa está vinculada; exige ao menos um setor | sim | sim | sim | não | Só vale com ao menos um setor vinculado, também para o Gestor |
| `chamados.ver_todos` | Ler os chamados de qualquer setor, exportar a lista e receber o aviso de atraso | sim | não | não | não |  |
| `indicadores.ver` | Abrir os indicadores dos setores a que a pessoa tem acesso | sim | sim | sim | não | A liderança que só atua em setor de turma recebe recusa |
| `conhecimento.gerenciar` | Criar e editar artigos e documentos e receber o aviso de validade | sim | não | não | não |  |
| `cadastros.gerenciar` | Manter setores, categorias, cursos, respostas prontas e fluxos de atendimento | sim | não | não | não |  |
| `usuarios.gerenciar` | Criar, editar e desativar usuários e escolher o tipo de cada um | sim | não | não | não |  |
| `matriculas.importar` | Enviar o CSV de matrículas | sim | não | não | não |  |
| `tipos.gerenciar` | Criar, editar e apagar tipos de usuário e escolher as funções de cada um | sim | não | não | não |  |
| `aparencia.gerenciar` | Mudar o nome, as cores e as imagens da instituição | sim | não | não | não | Além do MVP |
| `integracoes.gerenciar` | Configurar o Moodle e a IA e criar ou revogar tokens de acesso ao MCP | sim | não | não | não | Além do MVP |
| `mcp.usar` | Consultar a instituição por um token MCP, com os mesmos dados que a pessoa vê no sistema | sim | sim | sim | não | Além do MVP |
| `chamados.intervir` | Responder, resolver e marcar como duplicado chamado que está com outro responsável | sim | não | não | não |  |

Fonte: elaborado pelos autores com base no código do produto (2026).

O papel de uma pessoa em um chamado é calculado a cada consulta, nesta ordem (BR-A9): o aluno, quando ela é a solicitante; o atendente, ou o líder quando o setor é de liderança de semestre, quando ela tem a função `fila.atender` e está vinculada ao setor do chamado; a leitura, quando ela tem `chamados.ver_todos` e não é parte do chamado. Quem não tem nenhum dos quatro papéis recebe "não encontrado". O Quadro 2.10 mostra as ações de cada papel por estado. A função `chamados.intervir` faz de quem a tem um responsável em qualquer chamado: libera responder, resolver e marcar como duplicado quando o chamado está com outra pessoa (BR-G7).

Quadro 2.10 — Ações por papel e estado do chamado

Estados: A = Aberto, E = Em atendimento, G = Aguardando aluno, R = Resolvido, F = Fechado. O traço (—) indica que o papel não tem a ação; em um estado fora da lista, a ação é recusada.

| Ação | Aluno | Atendente | Líder | Leitura | Observação |
|---|---|---|---|---|---|
| Ver o chamado e baixar anexos | A E G R F | A E G R F | A E G R F | A E G R F | O aluno não vê notas, eventos, resumo nem fontes; a liderança não vê a transcrição, a matrícula nem os anexos da conversa |
| Responder publicamente (com anexo) | A E G R | A E G | A E G | — | Em R a resposta do aluno vale como rejeição (F6); a equipe só responde se for o responsável ou tiver a função de intervir |
| Escrever nota interna | — | A E G R | A E G R | — | Não exige ser o responsável; sem anexo |
| Assumir | — | A E G | A E G | — | Some quando a pessoa já é o responsável |
| Resolver | — | A E G | A E G | — | Com outro responsável, exige a função de intervir |
| Confirmar a resolução | R | — | — | — | Só o solicitante |
| Rejeitar a resolução | R | — | — | — | Só o solicitante e só dentro do prazo |
| Cancelar | A E G | — | — | — | Só o solicitante |
| Encaminhar | — | A E G | — | — | Destino: setor comum, diferente do atual |
| Reclassificar | — | A E G R | — | — | Só a categoria; categoria ativa |
| Marcar como duplicado | — | A E G | — | — | Com outro responsável, exige a função de intervir |
| Subir de etapa | — | A E G | A E G | — | Só se houver etapa seguinte que resolva um destino |
| Usar resposta pronta | — | sim | sim | — | Do setor em que a pessoa está vinculada; não depende do estado |

Fonte: elaborado pelos autores com base no código do produto (2026).

Os prazos do sistema são sete. O Quadro 2.11 mostra o valor padrão de cada um e a faixa aceita. O operador da plataforma pode alterar os sete valores de cada instituição. A validade do conhecimento só muda para o que nasce depois da alteração, porque cada artigo e documento guarda a sua data de validade; os outros seis valem a partir da execução seguinte do agendador, inclusive para conversas e chamados que já estão em andamento. O sistema também exige que a meta de resolução não seja menor que a de primeira resposta e que o lembrete venha antes da resolução automática (BR-J8). O prazo de cada etapa de um fluxo, de 1 a 720 horas, é próprio do fluxo e não está neste quadro (BR-J7).

Quadro 2.11 — Prazos do sistema

| Prazo | Valor padrão | Faixa | O que controla | Requisito |
|---|---|---|---|---|
| Abandono da conversa | 30 minutos | 5 a 1440 minutos | Tempo sem mensagem do aluno até a conversa ser abandonada | RF-208 |
| Confirmação da resolução | 7 dias | 1 a 60 dias | Prazo para o aluno confirmar ou rejeitar a resolução; ao fim dele o chamado fecha sozinho | RF-408 e RF-418 |
| Lembrete em Aguardando aluno | 3 dias | 1 a 90 dias | Tempo até o aviso ao aluno que não respondeu | RF-418 |
| Resolução em Aguardando aluno | 7 dias | 1 a 90 dias | Tempo até o chamado sem resposta do aluno passar a Resolvido | RF-418 |
| Validade do conhecimento | 12 meses | 1 a 60 meses | Validade de um artigo ou documento novo, de uma nova versão ou de uma renovação | RF-605 |
| Meta de primeira resposta | 24 horas | 1 a 8760 horas | Prazo para a primeira resposta pública da equipe; base do atraso e dos indicadores | RF-419 e RF-802 |
| Meta de resolução | 120 horas | 1 a 8760 horas | Prazo para resolver o chamado, sem contar o tempo em Aguardando aluno | RF-419 e RF-802 |

Fonte: elaborado pelos autores com base no código do produto (2026).

## Diagrama de casos de uso

A Figura 2.4 mostra os 22 casos de uso do produto mínimo viável e os atores ligados a eles por linhas simples. Os atores são o Usuário, os três perfis de usuário (Aluno, Atendente e Administrador), dois sistemas externos (Provedor de IA e Serviço de e-mail) e o Agendador, que encerra conversas e fecha chamados quando um prazo vence. Os casos de uso estão agrupados em cinco pacotes: Atendimento ao aluno, Atendimento pelos setores, Base de conhecimento, Administração e Rotinas automáticas. O caso de uso Abrir chamado estende Conversar com o assistente, porque só acontece quando a conversa não resolve a dúvida. O Usuário é a pessoa que entra no Esclari; Aluno, Atendente e Administrador são especializações dele, ligadas por setas de generalização, porque o perfil só é identificado depois do login (RNF-16). Uma nota no diagrama registra essa regra.

A cor de cada caso de uso mostra o status, conforme a legenda no topo do diagrama: branco para Proposto, amarelo para Priorizado, azul para Em desenvolvimento, verde para Desenvolvido e vermelho para Cancelado. Todos os casos de uso estão como Proposto. Muitos deles já aparecem no protótipo visual, mas o protótipo não tem *back-end*, então nenhum está marcado como Desenvolvido.

Em relação à versão anterior, o caso de uso Autenticar-se foi retirado, porque a entrada no sistema não é um objetivo do usuário: ela é feita pelo ASP.NET Core Identity e está especificada como requisito não funcional (RNF-15, com RNF-05, RNF-12 e RNF-14). Os antigos casos de uso Gerenciar base de conhecimento, Gerenciar usuários e Configurar setores, categorias e roteamento viraram um caso de uso por operação. Os casos de uso que reuniam mais de uma operação, como Acompanhar chamado, Atender chamado e Encerrar conversas e chamados por prazo, também foram divididos.

Figura 2.4 — Diagrama de casos de uso

![Diagrama de casos de uso](diagramas/casos-de-uso.png)

Fonte: elaborado pelos autores (2026).

O Quadro 2.12 lista os casos de uso novos, com os atores e o caso de uso da versão anterior de onde cada um saiu. O antigo UC-01 Autenticar-se não tem correspondente.

Quadro 2.12 — Casos de uso e correspondência com a versão anterior

| UC novo | Nome | Ator principal | Ator secundário | UC antigo |
|---|---|---|---|---|
| UC-01 | Conversar com o assistente | Aluno | Provedor de IA | UC-02 |
| UC-02 | Abrir chamado (estende o UC-01) | Aluno | Nenhum | UC-03 |
| UC-03 | Acompanhar chamado | Aluno | Nenhum | UC-04 (consulta e resposta) |
| UC-04 | Cancelar chamado | Aluno | Nenhum | UC-04 (fluxo alternativo 3a) |
| UC-05 | Avaliar resolução | Aluno | Nenhum | UC-04 (passo 5 e fluxo alternativo 5a) |
| UC-06 | Atender chamado | Atendente | Serviço de e-mail | UC-05 (passos 1 a 4) |
| UC-07 | Resolver chamado | Atendente | Serviço de e-mail | UC-05 (passo 5) |
| UC-08 | Encaminhar chamado | Atendente | Nenhum | UC-06 |
| UC-09 | Reclassificar chamado | Atendente | Nenhum | UC-07 |
| UC-10 | Cadastrar artigo | Administrador | Nenhum | UC-08 |
| UC-11 | Editar artigo | Administrador | Nenhum | UC-08 (passo 4) |
| UC-12 | Publicar artigo | Administrador | Nenhum | UC-08 (passo 3) |
| UC-13 | Arquivar artigo | Administrador | Nenhum | UC-08 (fluxo alternativo 3a) |
| UC-14 | Cadastrar usuário | Administrador | Nenhum | UC-09 |
| UC-15 | Importar usuários | Administrador | Nenhum | UC-09 |
| UC-16 | Inativar usuário | Administrador | Nenhum | UC-09 (fluxo alternativo 3a) |
| UC-17 | Cadastrar setor | Administrador | Nenhum | UC-10 (passo 1) |
| UC-18 | Cadastrar categoria | Administrador | Nenhum | UC-10 (passo 2) |
| UC-19 | Definir regra de roteamento | Administrador | Nenhum | UC-10 (passos 3 e 4) |
| UC-20 | Consultar indicadores | Administrador | Nenhum | UC-11 |
| UC-21 | Encerrar conversa inativa | Agendador | Nenhum | UC-12 (passo 2) |
| UC-22 | Fechar chamado sem confirmação | Agendador | Nenhum | UC-12 (passo 3) |

Fonte: elaborado pelos autores (2026).

## Especificações dos casos de uso

Os Quadros 2.13 a 2.34 trazem a especificação de cada caso de uso, na ordem do Quadro 2.12. Em todas elas, as pré-condições descrevem o estado dos dados que permite o caso de uso. O acesso do ator ao sistema e as permissões do seu perfil não aparecem como pré-condição, porque são garantidos pelos requisitos de segurança (RNF-05, RNF-13 e RNF-15). Os fluxos alternativos são escolhas do ator. Os fluxos de exceção são erros ou condições que o ator não escolheu. As pós-condições descrevem o estado dos dados depois da execução.

Quadro 2.13 — Especificação do caso de uso UC-01

| Identificador | UC-01 |
|---|---|
| Nome | Conversar com o assistente |
| Objetivo | Permitir que o aluno resolva a dúvida na hora, com a resposta de um artigo publicado pela instituição, sem precisar saber qual setor procurar. |
| Ator principal | Aluno |
| Ator secundário | Provedor de IA |
| Pré-condições | Nenhuma. |
| Fluxo principal | 1. Antes da primeira mensagem, o sistema exibe o aviso de que as mensagens são processadas por um provedor externo de IA (RNF-03).<br>2. O aluno descreve a dúvida em texto livre.<br>3. O sistema busca artigos publicados relacionados e envia a pergunta e esses artigos ao provedor de IA.<br>4. O sistema mostra a resposta baseada no artigo, guarda uma cópia dela com o artigo e a versão, e pergunta "Isso resolveu?", com as opções Sim e Não.<br>5. O aluno responde Sim.<br>6. O sistema encerra a conversa como resolvida pelo autoatendimento. |
| Fluxos alternativos | A1 (passo 5): O aluno responde Não. O sistema oferece abrir um chamado. Se o aluno aceitar, segue o UC-02; se recusar, a conversa termina como recusada.<br>A2 (passo 5): O aluno deixa a conversa sem responder. Depois da janela de inatividade de 30 minutos (premissa Q6), a conversa termina como abandonada (UC-21). |
| Fluxos de exceção | E1 (passo 3): Nenhum artigo publicado corresponde à pergunta. O sistema informa que não encontrou resposta, não mostra artigo sem relação com a pergunta e oferece abrir um chamado (UC-02). |
| Pós-condições | A conversa pertence ao aluno, tem exatamente um desfecho (resolvida pelo autoatendimento, escalada, recusada ou abandonada) e guarda uma cópia de cada resposta exibida. |
| RFs relacionados | RF-201, RF-202, RF-207, RF-204, RF-208, RF-209 |

Fonte: elaborado pelos autores (2026).

Quadro 2.14 — Especificação do caso de uso UC-02

| Identificador | UC-02 |
|---|---|
| Nome | Abrir chamado |
| Objetivo | Garantir que a dúvida que o assistente não resolveu vire um pedido registrado e chegue ao setor responsável, sem que o aluno precise explicar tudo de novo. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | Existe uma conversa do aluno sem desfecho, em que ele respondeu Não ou em que nenhum artigo correspondeu à pergunta, e essa conversa ainda não gerou chamado. |
| Fluxo principal | 1. O sistema oferece registrar o pedido como chamado.<br>2. O aluno acrescenta uma descrição, se quiser.<br>3. O aluno confirma.<br>4. O sistema cria o chamado no estado Aberto, sem responsável, com solicitante, curso e semestre, transcrição da conversa, artigos exibidos, título, categoria e número ESC-NNNNNN.<br>5. O sistema aplica a regra de roteamento da categoria e coloca o chamado na fila do setor de destino.<br>6. O sistema mostra o número ao aluno, inclui o chamado na lista dele e encerra a conversa como escalada. |
| Fluxos alternativos | A1 (passo 3): O aluno não confirma. Nenhum chamado é criado, e a conversa termina como recusada. |
| Fluxos de exceção | E1 (passo 5): A categoria não tem regra de roteamento, o chamado ficou como Não classificado ou o curso do aluno não tem coordenação configurada. O sistema coloca o chamado no setor de triagem. |
| Pós-condições | Existe um chamado Aberto, sem responsável, em exatamente um setor, com a criação registrada no histórico; a conversa terminou como escalada. No fluxo A1, não existe chamado, e a conversa terminou como recusada. |
| RFs relacionados | RF-208, RF-307, RF-301, RF-305, RF-306, RF-403, RF-501, RF-401, RF-417 |

Fonte: elaborado pelos autores (2026).

Quadro 2.15 — Especificação do caso de uso UC-03

| Identificador | UC-03 |
|---|---|
| Nome | Acompanhar chamado |
| Objetivo | Permitir que o aluno saiba em que estado está o seu pedido e responda ao setor no mesmo lugar, sem procurar outro canal. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O aluno tem pelo menos um chamado. |
| Fluxo principal | 1. O aluno abre a lista dos seus chamados.<br>2. O sistema mostra o número e o estado de cada chamado.<br>3. O aluno escolhe um chamado, e o sistema mostra as respostas públicas, sem as notas internas.<br>4. O aluno envia uma resposta pública, com anexo opcional.<br>5. O sistema registra a resposta no histórico; se o chamado estava em Aguardando aluno, o sistema o devolve para Em atendimento. |
| Fluxos alternativos | A1 (passo 4): O aluno só consulta o chamado, sem responder. O caso de uso termina sem alteração.<br>A2 (passo 4): O aluno decide cancelar o chamado. Segue o UC-04.<br>A3 (passo 4): O chamado está Resolvido, e o aluno decide avaliar a resolução. Segue o UC-05. |
| Fluxos de exceção | E1 (passo 4): O chamado está Fechado. O sistema não aceita a resposta.<br>E2 (passo 4): O anexo está fora dos tipos ou do tamanho permitidos (RNF-11). O sistema recusa o anexo. |
| Pós-condições | A resposta do aluno e o anexo, se houver, estão no histórico do chamado com autor, data e hora; o chamado que estava em Aguardando aluno está em Em atendimento. No fluxo A1, nenhum dado é alterado. |
| RFs relacionados | RF-401, RF-402, RF-405, RF-406, RF-407, RF-416, RF-417 |

Fonte: elaborado pelos autores (2026).

Quadro 2.16 — Especificação do caso de uso UC-04

| Identificador | UC-04 |
|---|---|
| Nome | Cancelar chamado |
| Objetivo | Permitir que o aluno encerre um pedido de que não precisa mais, para que o setor não gaste tempo com ele. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O aluno tem um chamado no estado Aberto, Em atendimento ou Aguardando aluno. |
| Fluxo principal | 1. O aluno pede o cancelamento do chamado.<br>2. O aluno informa uma justificativa, se quiser.<br>3. O sistema fecha o chamado com o motivo de fechamento "cancelado" e registra a ação no histórico. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | Nenhum. |
| Pós-condições | O chamado está Fechado, com o motivo de fechamento "cancelado", e não aceita novas mensagens; o cancelamento está no histórico com autor, data e hora. |
| RFs relacionados | RF-401, RF-402, RF-417 |

Fonte: elaborado pelos autores (2026).

Quadro 2.17 — Especificação do caso de uso UC-05

| Identificador | UC-05 |
|---|---|
| Nome | Avaliar resolução |
| Objetivo | Permitir que o aluno diga se o pedido foi mesmo resolvido, para que o chamado só seja fechado quando ele concorda e volte ao atendimento quando ele não concorda. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O aluno tem um chamado no estado Resolvido. |
| Fluxo principal | 1. O aluno lê o texto da resolução no chamado.<br>2. O aluno confirma a resolução.<br>3. O sistema fecha o chamado com o motivo de fechamento "confirmado" e registra a ação no histórico. |
| Fluxos alternativos | A1 (passo 2): O aluno rejeita a resolução e informa o motivo. O sistema devolve o chamado para Em atendimento, soma 1 à contagem de reaberturas e registra a ação no histórico.<br>A2 (passo 2): O aluno não avalia a resolução. Quando o prazo de confirmação de 7 dias corridos vence (premissa Q7), o chamado é fechado automaticamente (UC-22). |
| Fluxos de exceção | E1 (passo A1): O aluno rejeita a resolução sem informar o motivo. O sistema recusa a rejeição.<br>E2 (passo A1): O prazo de confirmação já venceu. O sistema não aceita a rejeição. |
| Pós-condições | O chamado está Fechado, com o motivo de fechamento "confirmado"; no fluxo A1, está Em atendimento, com a contagem de reaberturas somada em 1. A avaliação está no histórico com autor, data e hora. |
| RFs relacionados | RF-401, RF-402, RF-417 |

Fonte: elaborado pelos autores (2026).

Quadro 2.18 — Especificação do caso de uso UC-06

| Identificador | UC-06 |
|---|---|
| Nome | Atender chamado |
| Objetivo | Permitir que o atendente responda ao aluno com todo o contexto da conversa, sem pedir que ele repita o pedido. |
| Ator principal | Atendente |
| Ator secundário | Serviço de e-mail |
| Pré-condições | Existe um chamado Aberto, Em atendimento ou Aguardando aluno em um dos setores do atendente. |
| Fluxo principal | 1. O atendente abre a fila dos seus setores.<br>2. O atendente escolhe um chamado e o assume, ou envia a primeira resposta pública, e passa a ser o responsável; se o chamado estava Aberto, vai para Em atendimento (F2).<br>3. O atendente lê a transcrição da conversa, o curso e o semestre do aluno e os artigos exibidos.<br>4. O atendente envia uma resposta pública, com anexo opcional.<br>5. O sistema registra a resposta no histórico e envia um e-mail ao aluno pelo serviço de e-mail. |
| Fluxos alternativos | A1 (passo 2): O chamado está atribuído a outro atendente do mesmo setor, e o atendente decide assumi-lo. O sistema troca o responsável e registra a troca no histórico (premissa Q8).<br>A2 (passo 4): O atendente registra uma nota interna em vez de uma resposta pública. A nota fica no histórico, o aluno não a vê, e nenhum e-mail é enviado.<br>A3 (passo 4): O atendente marca a resposta pública como "aguardando o aluno". O chamado vai para Aguardando aluno. |
| Fluxos de exceção | E1 (passo 4): O anexo está fora dos tipos ou do tamanho permitidos (RNF-11). O sistema recusa o anexo. |
| Pós-condições | O atendente é o responsável pelo chamado, que está Em atendimento ou Aguardando aluno; cada resposta, nota, anexo e troca de responsável está no histórico com autor, data e hora. |
| RFs relacionados | RF-305, RF-401, RF-404, RF-405, RF-406, RF-407, RF-416, RF-417 |

Fonte: elaborado pelos autores (2026).

Quadro 2.19 — Especificação do caso de uso UC-07

| Identificador | UC-07 |
|---|---|
| Nome | Resolver chamado |
| Objetivo | Registrar a solução do pedido e avisar o aluno, para que ele possa confirmar ou rejeitar a resolução. |
| Ator principal | Atendente |
| Ator secundário | Serviço de e-mail |
| Pré-condições | Existe um chamado Em atendimento cujo responsável é o atendente. |
| Fluxo principal | 1. O atendente informa o texto da resolução.<br>2. O atendente resolve o chamado.<br>3. O sistema muda o chamado para Resolvido, mostra o texto da resolução ao aluno e registra a ação no histórico.<br>4. O sistema envia um e-mail ao aluno pelo serviço de e-mail. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 2): A resolução está sem texto. O sistema recusa a resolução. |
| Pós-condições | O chamado está Resolvido, com o texto da resolução visível ao aluno, e o prazo de confirmação de 7 dias corridos começa a contar (premissa Q7). |
| RFs relacionados | RF-401, RF-416, RF-417 |

Fonte: elaborado pelos autores (2026).

Quadro 2.20 — Especificação do caso de uso UC-08

| Identificador | UC-08 |
|---|---|
| Nome | Encaminhar chamado |
| Objetivo | Levar o chamado ao setor que de fato resolve o pedido, quando ele chegou ao setor errado. |
| Ator principal | Atendente |
| Ator secundário | Nenhum. |
| Pré-condições | Existe um chamado Aberto, Em atendimento ou Aguardando aluno em um dos setores do atendente, e há pelo menos outro setor cadastrado. |
| Fluxo principal | 1. O atendente escolhe o setor de destino.<br>2. O atendente informa o motivo do encaminhamento.<br>3. O sistema registra o motivo como nota interna, move o chamado para Aberto no setor de destino, tira o responsável e soma 1 à contagem de encaminhamentos.<br>4. O sistema registra o encaminhamento no histórico. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 1): O setor de destino é igual ao setor atual. O sistema recusa o encaminhamento.<br>E2 (passo 2): O motivo está vazio. O sistema recusa o encaminhamento. |
| Pós-condições | O chamado está Aberto, sem responsável, em exatamente um setor, o de destino; a contagem de encaminhamentos aumentou em 1; os atendentes do setor anterior perdem o acesso a ele (RNF-13). |
| RFs relacionados | RF-403, RF-401, RF-410, RF-417 |

Fonte: elaborado pelos autores (2026).

Quadro 2.21 — Especificação do caso de uso UC-09

| Identificador | UC-09 |
|---|---|
| Nome | Reclassificar chamado |
| Objetivo | Corrigir a categoria do chamado quando a categoria automática não descreve bem o pedido, sem perder a categoria original usada nos indicadores. |
| Ator principal | Atendente |
| Ator secundário | Nenhum. |
| Pré-condições | Existe um chamado em um dos setores do atendente, e há outra categoria cadastrada. |
| Fluxo principal | 1. O atendente escolhe uma nova categoria.<br>2. O sistema altera a categoria atual, mantém a categoria original para os indicadores e registra a ação no histórico, sem mudar o chamado de setor. |
| Fluxos alternativos | A1 (passo 1): O atendente percebe que o chamado também precisa mudar de setor. Ele usa o UC-08, porque reclassificar não muda o setor. |
| Fluxos de exceção | Nenhum. |
| Pós-condições | A categoria atual mudou, a categoria original continua guardada, e o setor do chamado é o mesmo. |
| RFs relacionados | RF-412, RF-417 |

Fonte: elaborado pelos autores (2026).

Quadro 2.22 — Especificação do caso de uso UC-10

| Identificador | UC-10 |
|---|---|
| Nome | Cadastrar artigo |
| Objetivo | Colocar na base de conhecimento a resposta para uma dúvida frequente, para que o assistente possa usá-la depois de publicada. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Existe pelo menos uma categoria cadastrada. |
| Fluxo principal | 1. O administrador informa o título, uma ou mais perguntas relacionadas, a categoria, a resposta e, se quiser, *links*.<br>2. O sistema salva o artigo como rascunho, com a data e o autor da última atualização. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 1): O artigo está sem categoria ou sem pergunta relacionada. O sistema recusa o cadastro. |
| Pós-condições | O artigo existe como rascunho e ainda não é usado pelo assistente. |
| RFs relacionados | RF-601, RF-602 |

Fonte: elaborado pelos autores (2026).

Quadro 2.23 — Especificação do caso de uso UC-11

| Identificador | UC-11 |
|---|---|
| Nome | Editar artigo |
| Objetivo | Manter a resposta de um artigo correta e atual, sem mudar o que já foi mostrado aos alunos. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Existe um artigo cadastrado. |
| Fluxo principal | 1. O administrador altera os dados do artigo.<br>2. O sistema salva a alteração e atualiza a data e o autor da última atualização.<br>3. Quando o artigo está publicado, o sistema cria uma nova versão e preserva a anterior. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 1): O artigo fica sem categoria ou sem pergunta relacionada. O sistema recusa a alteração. |
| Pós-condições | O artigo tem os dados novos; se estava publicado, existe uma nova versão, e as conversas anteriores continuam com a versão que exibiram. |
| RFs relacionados | RF-209, RF-601, RF-602, RF-603 |

Fonte: elaborado pelos autores (2026).

Quadro 2.24 — Especificação do caso de uso UC-12

| Identificador | UC-12 |
|---|---|
| Nome | Publicar artigo |
| Objetivo | Liberar o artigo para que o assistente o use nas respostas aos alunos. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Existe um artigo em rascunho. |
| Fluxo principal | 1. O administrador publica o artigo.<br>2. O sistema muda a situação do artigo para publicado. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | Nenhum. |
| Pós-condições | O artigo está publicado e passa a ser usado pelo assistente. |
| RFs relacionados | RF-202, RF-602 |

Fonte: elaborado pelos autores (2026).

Quadro 2.25 — Especificação do caso de uso UC-13

| Identificador | UC-13 |
|---|---|
| Nome | Arquivar artigo |
| Objetivo | Tirar de uso um artigo que não vale mais, para que o assistente deixe de usá-lo sem apagar o que já foi mostrado aos alunos. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Existe um artigo publicado. |
| Fluxo principal | 1. O administrador arquiva o artigo.<br>2. O sistema muda a situação do artigo para arquivado. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | Nenhum. |
| Pós-condições | O artigo está arquivado e não é mais usado pelo assistente; as conversas que já o exibiram mantêm a cópia da resposta. |
| RFs relacionados | RF-202, RF-209, RF-602 |

Fonte: elaborado pelos autores (2026).

Quadro 2.26 — Especificação do caso de uso UC-14

| Identificador | UC-14 |
|---|---|
| Nome | Cadastrar usuário |
| Objetivo | Dar acesso ao Esclari a uma pessoa da instituição, com os perfis e os vínculos de que ela precisa, já que não há autocadastro (RNF-12). |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Quando o novo usuário for atendente, existe pelo menos um setor cadastrado. |
| Fluxo principal | 1. O administrador informa o nome e o e-mail da pessoa.<br>2. O administrador atribui um ou mais perfis entre aluno, atendente e administrador.<br>3. O administrador informa o curso e o semestre, se o usuário for aluno, e os setores, se for atendente.<br>4. O sistema cadastra o usuário. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 3): O aluno está sem curso, ou o atendente está sem setor. O sistema recusa o cadastro. |
| Pós-condições | O usuário está cadastrado, com os perfis e os vínculos definidos, e pode acessar o Esclari. |
| RFs relacionados | RF-701, RF-702 |

Fonte: elaborado pelos autores (2026).

Quadro 2.27 — Especificação do caso de uso UC-15

| Identificador | UC-15 |
|---|---|
| Nome | Importar usuários |
| Objetivo | Cadastrar de uma vez os usuários da lista entregue pela instituição, com os alunos já vinculados a curso e semestre, sem digitar um a um. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | A instituição entregou a lista de alunos, com curso e semestre (premissas Q5 e Q19). |
| Fluxo principal | 1. O administrador envia a lista de usuários (formato do arquivo: [a preencher pelo grupo]).<br>2. O sistema lê, para cada usuário, o nome, o e-mail, os perfis, o curso e o semestre do aluno e os setores do atendente.<br>3. O sistema cadastra os usuários da lista. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 2): Na lista há aluno sem curso ou atendente sem setor. O sistema recusa o cadastro desse usuário (tratamento das demais linhas da lista: [a preencher pelo grupo]). |
| Pós-condições | Os usuários da lista estão cadastrados, com os perfis e os vínculos informados. |
| RFs relacionados | RF-701, RF-702 |

Fonte: elaborado pelos autores (2026).

Quadro 2.28 — Especificação do caso de uso UC-16

| Identificador | UC-16 |
|---|---|
| Nome | Inativar usuário |
| Objetivo | Impedir o acesso de quem não deve mais usar o Esclari, sem perder o histórico ligado a essa pessoa. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Existe um cadastro de usuário que ainda não foi inativado. |
| Fluxo principal | 1. O administrador inativa o usuário.<br>2. O sistema bloqueia o acesso do usuário e mantém o histórico dele intacto e atribuído a ele. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | Nenhum. |
| Pós-condições | O usuário está inativado e não acessa o sistema (RNF-14); as conversas, os chamados e as mensagens dele continuam no histórico, atribuídos a ele. |
| RFs relacionados | RF-704 |

Fonte: elaborado pelos autores (2026).

Quadro 2.29 — Especificação do caso de uso UC-17

| Identificador | UC-17 |
|---|---|
| Nome | Cadastrar setor |
| Objetivo | Criar a fila de chamados de uma unidade da instituição, como uma coordenação de curso ou a CAE, e definir qual setor recebe os chamados que nenhuma regra de roteamento cobre. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Nenhuma. |
| Fluxo principal | 1. O administrador informa o nome do setor.<br>2. O administrador indica se o setor é o setor de triagem.<br>3. O sistema salva o setor. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 3): Nenhum setor fica marcado como setor de triagem, ou mais de um fica. O sistema recusa a configuração. |
| Pós-condições | O setor existe, com fila própria, e a configuração tem exatamente um setor de triagem. |
| RFs relacionados | RF-501, RF-502 |

Fonte: elaborado pelos autores (2026).

Quadro 2.30 — Especificação do caso de uso UC-18

| Identificador | UC-18 |
|---|---|
| Nome | Cadastrar categoria |
| Objetivo | Definir os tipos de pedido que organizam os artigos e os chamados e que servem de base para o roteamento e os indicadores. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Nenhuma. |
| Fluxo principal | 1. O administrador informa o nome da categoria.<br>2. O sistema salva a categoria. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | Nenhum. |
| Pós-condições | A categoria existe e pode ser usada em artigos, chamados e regras de roteamento; enquanto ela não tiver regra, os chamados dessa categoria vão para o setor de triagem. |
| RFs relacionados | RF-501, RF-601 |

Fonte: elaborado pelos autores (2026).

Quadro 2.31 — Especificação do caso de uso UC-19

| Identificador | UC-19 |
|---|---|
| Nome | Definir regra de roteamento |
| Objetivo | Fazer cada chamado chegar direto ao setor que resolve aquele tipo de pedido, sem passar pela triagem. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Existem a categoria e o setor de destino cadastrados. |
| Fluxo principal | 1. O administrador escolhe uma categoria.<br>2. O administrador define o destino: um setor fixo ou a coordenação do curso do aluno.<br>3. Quando o destino é a coordenação do curso, o administrador associa cada curso ao setor da sua coordenação.<br>4. O sistema salva a regra, que vale para os chamados criados a partir daí. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | Nenhum. |
| Pós-condições | A categoria tem uma regra de roteamento, e os novos chamados dessa categoria vão para o setor definido; os chamados de curso sem coordenação configurada continuam indo para o setor de triagem. |
| RFs relacionados | RF-501 |

Fonte: elaborado pelos autores (2026).

Quadro 2.32 — Especificação do caso de uso UC-20

| Identificador | UC-20 |
|---|---|
| Nome | Consultar indicadores |
| Objetivo | Mostrar à instituição se o Esclari está resolvendo as dúvidas e quanto tempo os setores levam para atender, para decidir o que melhorar na base de conhecimento e no atendimento. |
| Ator principal | Administrador |
| Ator secundário | Nenhum. |
| Pré-condições | Nenhuma. |
| Fluxo principal | 1. O administrador escolhe o período.<br>2. O sistema calcula e mostra os indicadores do Quadro 2.7, em tempo corrido (premissa Q10). |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 2): Não há dados no período. O sistema mostra os indicadores zerados, com a indicação "sem dados". |
| Pós-condições | Nenhum dado é alterado. |
| RFs relacionados | RF-801 |

Fonte: elaborado pelos autores (2026).

Quadro 2.33 — Especificação do caso de uso UC-21

| Identificador | UC-21 |
|---|---|
| Nome | Encerrar conversa inativa |
| Objetivo | Dar desfecho às conversas que o aluno deixou sem resposta, para que as taxas de abandono e de autoatendimento fiquem corretas. |
| Ator principal | Agendador |
| Ator secundário | Nenhum. |
| Pré-condições | Existe conversa sem desfecho e sem resposta do aluno há mais tempo que a janela de inatividade de 30 minutos (premissa Q6). |
| Fluxo principal | 1. O agendador é executado no intervalo definido (intervalo: [a preencher pelo grupo]).<br>2. O sistema encerra como abandonadas as conversas sem resposta além da janela de inatividade. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 2): O aluno respondeu antes da execução. O sistema não altera a conversa. |
| Pós-condições | As conversas inativas têm o desfecho "abandonada". |
| RFs relacionados | RF-208 |

Fonte: elaborado pelos autores (2026).

Quadro 2.34 — Especificação do caso de uso UC-22

| Identificador | UC-22 |
|---|---|
| Nome | Fechar chamado sem confirmação |
| Objetivo | Fechar os chamados resolvidos que o aluno não avaliou no prazo, para que nenhum chamado fique parado em Resolvido. |
| Ator principal | Agendador |
| Ator secundário | Nenhum. |
| Pré-condições | Existe chamado Resolvido há mais tempo que o prazo de confirmação de 7 dias corridos (premissa Q7), sem confirmação nem rejeição do aluno. |
| Fluxo principal | 1. O agendador é executado no intervalo definido (intervalo: [a preencher pelo grupo]).<br>2. O sistema fecha esses chamados com o motivo de fechamento "fechado automaticamente" e registra a ação no histórico. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 2): O aluno confirmou ou rejeitou a resolução antes da execução. O sistema não altera o chamado. |
| Pós-condições | Os chamados estão Fechados, com o motivo de fechamento "fechado automaticamente", e o fechamento está no histórico. |
| RFs relacionados | RF-401, RF-402, RF-417 |

Fonte: elaborado pelos autores (2026).
