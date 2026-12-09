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

Até que os capítulos [Projeto de interface](04-projeto-de-interface.md), [Arquitetura da solução](05-arquitetura-da-solucao.md), [Programação de funcionalidades](07-programacao-de-funcionalidades.md), [Plano de testes de software](08-plano-de-testes-de-software.md) e [Plano de testes de usabilidade](10-plano-de-testes-de-usabilidade.md) sejam reescritos, eles citam os identificadores novos com o texto da versão anterior. Quando houver divergência, valem as seções deste capítulo até Funções, permissões e prazos.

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

A Figura 2.1 desenha as transições do Quadro 2.6 como um diagrama de estados. Cada seta traz o gatilho, a condição entre colchetes e o efeito depois da barra. O código da transição (F2 a F13) vem antes do gatilho: é uma convenção do projeto para ligar a seta ao Quadro 2.6, e não faz parte da notação da UML. A seta que sai do estado inicial é a exceção, porque só pode ter efeito; por isso o F1 fica numa nota ligada a ela. Os prazos são eventos de tempo, escritos como after(...): a confirmação do resolvido (F7) e a resolução automática (F12) valem 7 dias por padrão, e o prazo da etapa (F10) é o do fluxo (BR-J7). Os estados Aberto, Em atendimento e Aguardando aluno ficam dentro do estado composto Em andamento, porque a resolução (F5), o cancelamento (F8), o encaminhamento (F9), a subida (F10) e a marcação de duplicado (F11) valem para os três. Por isso, cada uma dessas transições aparece uma vez só, saindo de Em andamento. O F2, o F3, o F7 e o F10 têm mais de uma seta. O F2 tem uma para cada gatilho (assumir, e a resposta pública sem a marca "aguardando"); as condições do F2 e do F3 se excluem, porque as duas saem de Aberto com a resposta pública, e o F3 tem ainda a seta que devolve Aguardando aluno a Em atendimento quando a resposta pública vem sem a marca, como diz o Quadro 2.6. O F7 e o F10 também têm uma seta para cada gatilho: confirmar e after(7 dias), no F7; subir e after(prazo da etapa), no F10, esta só a partir de Aberto e de Em atendimento. O F6 chega a um ponto de escolha: com responsável ativo, o chamado volta a Em atendimento, e a saída [else] leva a Aberto. O F13, que não vale para os três estados, tem uma seta para cada estado de origem. O motivo do fechamento aparece depois da barra, e uma nota ao lado do estado Fechado lista os quatro motivos. Fechado não tem seta de saída, porque é um estado em que o chamado fica.

Figura 2.1 — Diagrama de estados do chamado

![Diagrama de estados do chamado com as transições F1 a F13](diagramas/estados-chamado.png)

Fonte: elaborado pelos autores com base na especificação de regras de negócio do projeto e no código do produto (2026).

A conversa com o assistente tem um ciclo próprio, mostrado na Figura 2.2. O estado inicial leva a uma escolha: no atendimento direto, a conversa nasce já transferida; nos demais casos, ela nasce aberta, com a primeira mensagem do aluno. Ela termina com exatamente um dos quatro desfechos (BR-B7): resolvida pelo autoatendimento, quando o aluno responde Sim a "Isso resolveu?"; transferida, quando o aluno confirma "Falar com atendente" e a conversa vira chamado; encerrada pelo aluno; ou abandonada, depois de 30 minutos sem mensagem do aluno, por padrão. Esse prazo é um evento de tempo, after(30 minutos), e cada mensagem do aluno o reinicia, o que a seta de Aberta para ela mesma mostra. A resposta Não não muda o estado: a conversa continua aberta (BR-B6). Os quatro desfechos são estados em que a conversa fica, sem seta de saída.

Figura 2.2 — Diagrama de estados da conversa

![Diagrama de estados da conversa com os quatro desfechos](diagramas/estados-conversa.png)

Fonte: elaborado pelos autores com base no código do produto (2026).

O artigo da base de conhecimento tem a situação rascunho, ativa ou arquivada, mostrada na Figura 2.3 (BR-C2). O artigo novo nasce em rascunho, ao ser criado (a seta do estado inicial leva só esse efeito, sem gatilho), passa a ativo ao ser ativado e pode ser arquivado, inclusive direto do rascunho. Só o artigo arquivado volta a ativo; ninguém volta a rascunho. A validade não é uma situação: é calculada a cada leitura, como vigente, vence em breve (até 30 dias) ou vencida, e o artigo vencido continua ativo, mas o assistente deixa de usá-lo (BR-C7). O documento PDF só tem as situações ativo e arquivado, e o arquivado não volta a ativo (BR-C6).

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

O produto mínimo viável tem 44 casos de uso, em seis pacotes, e cada pacote tem o seu diagrama. Em cada um, o sujeito Esclari é o retângulo que contém só os casos de uso do pacote, e os atores ficam fora dele: o acesso está na Figura 2.4 (UC-101 a UC-104), o atendimento ao aluno na 2.5 (UC-201 a UC-209), o atendimento pelos setores na 2.6 (UC-301 a UC-310), a base de conhecimento na 2.7 (UC-401 a UC-404), a administração na 2.8 (UC-501 a UC-510) e as rotinas automáticas na 2.9 (UC-601 a UC-607). Os atores são ligados aos casos de uso por linhas simples. Os diagramas seguem a UML 2.5.1, e os desvios declarados estão no [`README.md`](README.md) desta pasta.

Os atores são o Usuário; os quatro tipos de usuário que o especializam (Aluno, Atendente, Líder de semestre e Gestor); o Sistema, que é o agendador e executa as rotinas; e três sistemas externos (Provedor de IA, SMTP e Web Push). Cada diagrama traz só os atores que usam os casos de uso do pacote e, quando há generalização, o Usuário, que é o ator geral. O Usuário é a pessoa que entra no Esclari. Os tipos são especializações dele, ligadas por setas de generalização, porque o sistema só conhece o tipo depois do login (RNF-16); uma nota registra essa regra nos diagramas em que a generalização aparece. O Líder de semestre liga só aos casos de uso que o Quadro 2.10 libera para ele (UC-301 a UC-305, UC-307 e UC-310); o UC-306, o UC-308, o UC-309 e os de administração e de indicadores não são dele.

Cada pacote reúne os casos de uso de uma série: Acesso (UC-1xx), Atendimento ao aluno (UC-2xx), Atendimento pelos setores (UC-3xx), Base de conhecimento (UC-4xx), Administração (UC-5xx) e Rotinas automáticas (UC-6xx). A centena indica o pacote, e um número removido não é reutilizado. Seis casos de uso têm relação de extensão, porque só acontecem em certas condições. A relação é uma seta tracejada «extend», do caso de uso que estende para o estendido, e uma nota ligada à seta traz a condição e o ponto de extensão, que é o passo do caso de uso estendido em que a extensão pode entrar. Anexar arquivo à conversa (UC-202), quando o aluno anexa arquivos, e Falar com atendente (UC-203), quando o aluno pede um atendente, estendem Conversar com o assistente (UC-201); Escolher o assunto (UC-204), quando o assistente fica em dúvida entre assuntos (RF-302), e Escolher a matrícula (UC-205), quando o aluno tem mais de uma matrícula ativa (RF-303), estendem o UC-203; Aguardar o aluno (UC-304), quando a resposta pública é marcada como "aguardando o aluno", estende Responder ou registrar nota (UC-303); e Testar o fluxo (UC-507), quando o gestor quer ver o destino antes de publicar, estende Editar o fluxo de atendimento (UC-506). As seis relações ficam dentro de um mesmo pacote, então a divisão em diagramas não corta nenhuma. Nenhum caso de uso é passo obrigatório de outro, então não há relação de inclusão.

A cor de cada caso de uso mostra o status, conforme a legenda no topo de cada diagrama. A cor é uma anotação do projeto, fora da UML, que não dá significado a cores. O status de um caso de uso é o menor status dos requisitos funcionais que ele cumpre (Quadro 2.2). Como os 63 requisitos estão como Desenvolvido, os 44 casos de uso também estão, e aparecem em verde. Se um requisito voltar a Em desenvolvimento, o caso de uso que o cita desce junto.

Figura 2.4 — Diagrama de casos de uso: acesso

![Diagrama de casos de uso do acesso, com os casos de uso UC-101 a UC-104](diagramas/casos-de-uso-acesso.png)

Fonte: elaborado pelos autores (2026).

Figura 2.5 — Diagrama de casos de uso: atendimento ao aluno

![Diagrama de casos de uso do atendimento ao aluno, com os casos de uso UC-201 a UC-209 e as quatro relações de extensão](diagramas/casos-de-uso-atendimento-aluno.png)

Fonte: elaborado pelos autores (2026).

Figura 2.6 — Diagrama de casos de uso: atendimento pelos setores

![Diagrama de casos de uso do atendimento pelos setores, com os casos de uso UC-301 a UC-310 e a extensão do UC-304](diagramas/casos-de-uso-atendimento-setores.png)

Fonte: elaborado pelos autores (2026).

Figura 2.7 — Diagrama de casos de uso: base de conhecimento

![Diagrama de casos de uso da base de conhecimento, com os casos de uso UC-401 a UC-404](diagramas/casos-de-uso-conhecimento.png)

Fonte: elaborado pelos autores (2026).

Figura 2.8 — Diagrama de casos de uso: administração

![Diagrama de casos de uso da administração, com os casos de uso UC-501 a UC-510 e a extensão do UC-507](diagramas/casos-de-uso-administracao.png)

Fonte: elaborado pelos autores (2026).

Figura 2.9 — Diagrama de casos de uso: rotinas automáticas

![Diagrama de casos de uso das rotinas automáticas, com os casos de uso UC-601 a UC-607](diagramas/casos-de-uso-rotinas.png)

Fonte: elaborado pelos autores (2026).

O Quadro 2.12 lista os 44 casos de uso, com os atores, os requisitos funcionais que cada um cumpre e o caso de uso da versão anterior de onde ele saiu. Os 22 casos de uso da versão anterior viraram 44 porque cada operação passou a ter o seu, e porque entraram o acesso, as rotinas e as operações que o código já tinha. Os requisitos RF-401 e RF-417 valem para todos os casos de uso de atendimento, porque cada um cita as transições do Quadro 2.6 e grava o histórico; a coluna mostra os dois só no caso de uso em que eles são o objetivo. O mapa da versão 1 para a versão 2, que ficava neste quadro, continua no histórico do repositório.

Quadro 2.12 — Casos de uso e correspondência com a versão anterior

<!-- ids-antigos: início -->
| UC | Nome | Ator principal | Ator secundário | Requisitos | UC antigo |
|---|---|---|---|---|---|
| UC-101 | Entrar no sistema | Usuário | Nenhum | RF-101 | — |
| UC-102 | Criar ou refazer a senha por link | Usuário | SMTP | RF-102 | — |
| UC-103 | Ativar e desativar a verificação em duas etapas | Usuário | Nenhum | RF-103 | — |
| UC-104 | Trocar a senha | Usuário | Nenhum | RF-104 | — |
| UC-201 | Conversar com o assistente | Aluno | Provedor de IA | RF-201 a RF-205, RF-207 a RF-209 | UC-01 |
| UC-202 | Anexar arquivo à conversa (estende o UC-201) | Aluno | Provedor de IA | RF-206 | — |
| UC-203 | Falar com atendente (estende o UC-201) | Aluno | Nenhum | RF-301, RF-304 a RF-308, RF-501, RF-502 | UC-02 |
| UC-204 | Escolher o assunto (estende o UC-203) | Aluno | Nenhum | RF-302 | — |
| UC-205 | Escolher a matrícula (estende o UC-203) | Aluno | Nenhum | RF-303 | — |
| UC-206 | Acompanhar a solicitação | Aluno | Nenhum | RF-417, RF-804 | UC-03 |
| UC-207 | Responder ao setor | Aluno | Nenhum | RF-402, RF-405 a RF-407 | UC-03 (resposta do aluno) |
| UC-208 | Confirmar ou rejeitar a resolução | Aluno | Nenhum | RF-408 | UC-05 |
| UC-209 | Cancelar a solicitação | Aluno | Nenhum | RF-409 | UC-04 |
| UC-301 | Consultar a fila do setor | Atendente e Líder | Nenhum | RF-403, RF-804 | — |
| UC-302 | Assumir o chamado | Atendente e Líder | Nenhum | RF-404 | UC-06 (assumir) |
| UC-303 | Responder ou registrar nota | Atendente e Líder | SMTP e Web Push | RF-405 a RF-407, RF-414 a RF-416 | UC-06 |
| UC-304 | Aguardar o aluno (estende o UC-303) | Atendente e Líder | SMTP e Web Push | RF-401 | UC-06 (resposta com a marca "aguardando") |
| UC-305 | Resolver o chamado | Atendente e Líder | SMTP e Web Push | RF-408, RF-415, RF-416 | UC-07 |
| UC-306 | Encaminhar o chamado | Atendente | Nenhum | RF-410 | UC-08 |
| UC-307 | Subir de etapa | Atendente e Líder | Nenhum | RF-411 | — |
| UC-308 | Reclassificar o chamado | Atendente | Nenhum | RF-412 | UC-09 |
| UC-309 | Marcar como duplicado | Atendente | SMTP e Web Push | RF-413, RF-415, RF-416 | — |
| UC-310 | Criar artigo a partir do chamado | Atendente e Líder | Nenhum | RF-607 | — |
| UC-401 | Cadastrar e editar artigo | Gestor | Provedor de IA | RF-601, RF-603 | UC-10, UC-11 |
| UC-402 | Ativar e arquivar artigo | Gestor | Provedor de IA | RF-602 | UC-12, UC-13 |
| UC-403 | Renovar a validade | Gestor | Nenhum | RF-605 | — |
| UC-404 | Cadastrar documento PDF | Gestor | Provedor de IA | RF-604 | — |
| UC-501 | Cadastrar e editar usuário | Gestor | Nenhum | RF-103, RF-701 | UC-14 |
| UC-502 | Desativar usuário | Gestor | Nenhum | RF-704 | UC-16 |
| UC-503 | Gerenciar tipos de usuário | Gestor | Nenhum | RF-702 | — |
| UC-504 | Importar matrículas | Gestor | Nenhum | RF-703 | UC-15 |
| UC-505 | Gerenciar cadastros | Gestor | Nenhum | RF-705 | UC-17, UC-18 |
| UC-506 | Editar o fluxo de atendimento | Gestor | Nenhum | RF-502, RF-503 | UC-19 |
| UC-507 | Testar o fluxo (estende o UC-506) | Gestor | Nenhum | RF-504 | UC-19 (teste do destino) |
| UC-508 | Publicar o fluxo | Gestor | Nenhum | RF-505 | UC-19 (publicação) |
| UC-509 | Consultar indicadores | Gestor e Atendente | Nenhum | RF-801 a RF-803 | UC-20 |
| UC-510 | Buscar e exportar chamados | Gestor e Atendente | Nenhum | RF-804, RF-805 | — |
| UC-601 | Abandonar conversa inativa | Sistema | Nenhum | RF-208 | UC-21 |
| UC-602 | Lembrar o aluno que está sendo aguardado | Sistema | SMTP e Web Push | RF-416, RF-418 | — |
| UC-603 | Resolver chamado sem resposta do aluno | Sistema | SMTP e Web Push | RF-418 | — |
| UC-604 | Fechar chamado resolvido sem confirmação | Sistema | Nenhum | RF-418 | UC-22 |
| UC-605 | Subir chamado por prazo | Sistema | Nenhum | RF-506 | — |
| UC-606 | Avisar atraso | Sistema | SMTP | RF-419 | — |
| UC-607 | Avisar validade do conhecimento | Sistema | SMTP | RF-605, RF-606 | — |
<!-- ids-antigos: fim -->

Fonte: elaborado pelos autores (2026).

## Especificações dos casos de uso

Os Quadros 2.13 a 2.56 trazem a especificação de cada caso de uso, na ordem do Quadro 2.12. Cada quadro tem as mesmas 11 linhas: identificador, nome, objetivo, atores, pré-condições, fluxos principal, alternativos e de exceção, pós-condições e os requisitos e regras relacionados. A pré-condição de um caso de uso de pessoa começa pela função que o ator precisa ter, entre as 13 do Quadro 2.9, porque é a função, e não o perfil, que o servidor confere em cada requisição (RNF-13). Estar com a sessão aberta (RNF-05) não aparece como pré-condição. Nos casos de uso de rotina, o ator é o Sistema, e a pré-condição é a consulta que o agendador faz, com o prazo do Quadro 2.11. Os fluxos alternativos são escolhas do ator. Os fluxos de exceção são erros ou condições que o ator não escolheu; todo caso de uso de atendimento tem a exceção em que o chamado mudou durante a ação (RNF-20). A última linha lista os requisitos funcionais e não funcionais, as regras de negócio e as transições de estado que o caso de uso usa.

Quadro 2.13 — Especificação do caso de uso UC-101

| Identificador | UC-101 |
|---|---|
| Nome | Entrar no sistema |
| Objetivo | Permitir que a pessoa cadastrada pela instituição entre no Esclari e chegue às telas que o tipo dela libera, sem revelar a quem não tem conta se o CPF existe. |
| Ator principal | Usuário |
| Ator secundário | Nenhum. |
| Pré-condições | A instituição está ativa, e o usuário foi cadastrado, está ativo e já criou a senha (UC-102). O sistema ainda não conhece o tipo dele (RNF-16). |
| Fluxo principal | 1. O usuário escolhe a instituição e informa o CPF e a senha.<br>2. O sistema confere o CPF, a senha e se a conta está ativa, e aceita até 5 tentativas por minuto do mesmo IP (RNF-19).<br>3. O sistema abre a sessão em um cookie HttpOnly, seguro e SameSite Strict, que cai após 1 hora sem uso ou 8 horas depois da entrada (RNF-15, RNF-17).<br>4. O sistema devolve o nome, o tipo, as funções e se a senha precisa ser trocada, e só a partir daí o tipo é conhecido (RNF-16, BR-A8).<br>5. O sistema abre a tela inicial do usuário: Trocar senha, se a senha precisa ser trocada; Indicadores, para quem tem `chamados.ver_todos` e `indicadores.ver`, não tem `assistente.usar` e não atua só na liderança de turma; Assistente, para quem tem `assistente.usar`; Fila, para quem tem `fila.atender`; e, nos demais casos, a primeira tela a que as funções dele dão acesso. |
| Fluxos alternativos | A1 (passo 2): O usuário ativou a verificação em duas etapas. O sistema abre uma etapa de 5 minutos, em um cookie próprio, e pede o código de 6 dígitos do aplicativo ou um código de recuperação, que só vale uma vez. Com o código certo, o fluxo volta ao passo 3 (RNF-15). |
| Fluxos de exceção | E1 (passo 2): O CPF não existe, a senha não confere, o usuário está desativado ou ainda não criou a senha. O sistema responde 401 com a mesma mensagem, "CPF ou senha inválidos.", sem dizer qual item falhou (BR-A1, BR-A7, RNF-14).<br>E2 (passo 2): O CPF não tem 11 dígitos válidos ou a senha veio vazia. O sistema recusa o pedido e diz qual campo corrigir.<br>E3 (passo 2): O IP passou de 5 tentativas por minuto. O sistema responde 429 (RNF-19).<br>E4 (A1): O código está errado, ou a etapa de 5 minutos expirou. O sistema responde 401 ("Código inválido." ou "Sua entrada expirou. Entre de novo.") e o usuário recomeça pela senha. |
| Pós-condições | Há uma sessão aberta para o usuário, e a tela inicial está aberta. Em E1, E2, E3 e E4, nenhuma sessão é aberta. |
| Requisitos e regras relacionados | RF-101, RF-103, RNF-12, RNF-14, RNF-15, RNF-16, RNF-17, RNF-19, BR-A1, BR-A7, BR-A8 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.14 — Especificação do caso de uso UC-102

| Identificador | UC-102 |
|---|---|
| Nome | Criar ou refazer a senha por link |
| Objetivo | Permitir que quem foi cadastrado pela instituição crie a senha no primeiro acesso, ou a refaça, por um link enviado ao e-mail cadastrado, sem que o sistema revele quem tem cadastro. |
| Ator principal | Usuário |
| Ator secundário | SMTP |
| Pré-condições | A instituição está ativa. Quem cadastrou o usuário, o gestor, é quem garante que o CPF tem e-mail (UC-501). Não há autocadastro (RNF-12). |
| Fluxo principal | 1. O usuário escolhe a instituição, abre "Primeiro acesso" e informa o CPF.<br>2. O sistema responde sempre com a mesma mensagem, "Se o CPF estiver cadastrado, enviamos um link para o e-mail registrado na instituição.", haja ou não cadastro ativo com aquele CPF (RF-102).<br>3. Se há cadastro ativo, o sistema gera um link de uso único, válido por 60 minutos, e o envia ao e-mail cadastrado.<br>4. O usuário abre o link, informa a nova senha, de 8 a 128 caracteres, e confirma.<br>5. O sistema guarda a senha só como *hash*, invalida o link e deixa o usuário entrar com ela (UC-101). |
| Fluxos alternativos | A1 (passo 4): O usuário tem a verificação em duas etapas ativa. O sistema pede também o código do aplicativo ou de recuperação antes de gravar a senha (RNF-15).<br>A2 (passo 1): O usuário esqueceu a senha. Ele repete o mesmo caminho e refaz a senha; o link novo vale como o primeiro. |
| Fluxos de exceção | E1 (passo 1): O CPF não tem 11 dígitos válidos. O sistema recusa o pedido e pede um CPF válido.<br>E2 (passo 3): O SMTP falha. O link é enviado na hora, sem fila, então a falha só é registrada no servidor, a resposta ao usuário não muda e ele pode pedir outro link (RNF-12).<br>E3 (passo 4): O link já foi usado, venceu ou não existe. O sistema responde 400, "Link inválido ou vencido.", e o usuário pede outro.<br>E4 (passo 4): A nova senha não tem de 8 a 128 caracteres. O sistema recusa e mantém o link válido.<br>E5 (A1): O código está errado ou não foi informado. O sistema recusa e mantém o link válido.<br>E6 (passo 1 ou 4): Mais de 5 pedidos por minuto do mesmo IP. O sistema responde 429 (RNF-19). |
| Pós-condições | A senha do usuário foi definida, o link ficou usado, e a troca obrigatória de senha, se havia, foi cumprida. Em E1 a E6, nada muda. |
| Requisitos e regras relacionados | RF-102, RNF-12, RNF-15, RNF-19, BR-A1 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.15 — Especificação do caso de uso UC-103

| Identificador | UC-103 |
|---|---|
| Nome | Ativar e desativar a verificação em duas etapas |
| Objetivo | Permitir que o usuário proteja a conta com um segundo fator, o código de um aplicativo autenticador, e que o retire quando não quiser mais. |
| Ator principal | Usuário |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário está com a sessão aberta e conhece a senha atual. Para ativar, a verificação não pode estar ativa; para desativar, ela precisa estar. |
| Fluxo principal | 1. O usuário abre "Verificação em 2 etapas" e pede para ativar.<br>2. O sistema gera um segredo e o mostra como QR code e como chave de texto.<br>3. O usuário lê o segredo no aplicativo autenticador, informa a senha atual e o código de 6 dígitos que o aplicativo mostra.<br>4. O sistema confere a senha e o código (passo de 30 segundos, janela de mais ou menos 1 passo, sem repetir código já usado), guarda o segredo cifrado e ativa a verificação (RNF-15).<br>5. O sistema mostra 10 códigos de recuperação, de uso único, uma só vez. |
| Fluxos alternativos | A1 (passo 1): A verificação já está ativa, e o usuário a desativa. Ele informa a senha atual e um código do aplicativo ou de recuperação; o sistema remove o segredo, apaga os códigos de recuperação e encerra as outras sessões do usuário (RNF-17).<br>A2 (passo 5): O usuário perdeu o aplicativo. Ele usa um código de recuperação para entrar (UC-101) e, se ficar sem nenhum, pede ao gestor que redefina a verificação (UC-501). |
| Fluxos de exceção | E1 (passo 3): A senha atual não confere. O sistema recusa e não ativa nada.<br>E2 (passo 3): O código está errado, ou o horário do celular está fora da janela. O sistema responde "Código inválido. Confira o horário do celular e tente de novo." e não ativa nada.<br>E3 (passo 1): A verificação já estava ativa e o usuário tenta ativar de novo. O sistema responde 409, "A verificação em 2 etapas já está ativa."<br>E4 (A1): A verificação não estava ativa. O sistema responde 409.<br>E5 (passos 3 e A1): Mais de 5 tentativas por minuto do mesmo IP. O sistema responde 429 (RNF-19). |
| Pós-condições | Após ativar, o usuário tem o segredo guardado e 10 códigos de recuperação. Após desativar, não tem segredo nem códigos, e as outras sessões dele caem. Em E1 a E5, nada muda. |
| Requisitos e regras relacionados | RF-103, RNF-15, RNF-17, RNF-19 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.16 — Especificação do caso de uso UC-104

| Identificador | UC-104 |
|---|---|
| Nome | Trocar a senha |
| Objetivo | Permitir que o usuário troque a senha que já tem, e garantir que quem estava com a senha antiga saia das outras sessões. |
| Ator principal | Usuário |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário está com a sessão aberta e conhece a senha atual. Se a senha foi definida pelo sistema como temporária, a troca é obrigatória, e a sessão só consegue usar esta tela (RF-104). |
| Fluxo principal | 1. O usuário abre "Trocar senha" e informa a senha atual e a nova, de 8 a 128 caracteres.<br>2. O sistema confere a senha atual e o tamanho da nova.<br>3. O sistema guarda a nova senha só como *hash*, dispensa a troca obrigatória, se havia, e encerra as outras sessões do usuário (RNF-17).<br>4. A sessão atual continua aberta, com a versão nova. |
| Fluxos alternativos | A1 (passo 1): O usuário tem a verificação em duas etapas ativa. O sistema pede também o código do aplicativo ou de recuperação (RNF-15). |
| Fluxos de exceção | E1 (passo 2): A senha atual não confere. O sistema recusa e não troca nada.<br>E2 (passo 2): A nova senha não tem de 8 a 128 caracteres. O sistema recusa, com essa regra na mensagem.<br>E3 (A1): O código está errado ou não foi informado. O sistema responde "Informe o código do aplicativo." e não troca nada. |
| Pós-condições | A senha nova vale, e qualquer outra sessão aberta com a senha antiga cai na requisição seguinte. Em E1, E2 e E3, nada muda. |
| Requisitos e regras relacionados | RF-104, RNF-15, RNF-17 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.17 — Especificação do caso de uso UC-201

| Identificador | UC-201 |
|---|---|
| Nome | Conversar com o assistente |
| Objetivo | Permitir que o aluno tire dúvidas da vida acadêmica em texto livre e receba uma resposta redigida só com as fontes vigentes da instituição, conferida pelo servidor antes de aparecer, ou o aviso de que não há base para responder. |
| Ator principal | Aluno |
| Ator secundário | Provedor de IA |
| Pré-condições | O usuário tem a função `assistente.usar` e ao menos uma matrícula ativa (BR-A3). |
| Fluxo principal | 1. O aluno abre o Assistente. A tela mostra o aviso de que as mensagens são analisadas por um serviço externo de inteligência artificial, com servidores fora do Brasil (RNF-03).<br>2. O aluno escreve uma mensagem de 1 a 1000 caracteres ou escolhe uma das perguntas sugeridas. A primeira mensagem cria a conversa, que pertence só a esse aluno, e cada conversa aceita até 10 mensagens dele (RF-201, BR-A4, BR-B1).<br>3. O sistema grava a mensagem. Nas últimas 3 mensagens do aluno, troca cada e-mail por "[e-mail removido]" e cada sequência de 8 ou mais dígitos por "[número removido]", e busca os 5 trechos mais próximos, só em artigos e documentos ativos e dentro da validade (RF-202, BR-B2, RNF-18).<br>4. O sistema envia ao provedor de IA esses trechos, as categorias ativas e as últimas 10 mensagens da conversa, sem nome, CPF, matrícula nem curso do aluno, e espera a resposta por até 20 segundos (RNF-18, RNF-22).<br>5. O sistema confere o texto devolvido, nesta ordem: a fonte citada está entre os trechos buscados; o texto tem até 700 caracteres; os trechos copiados têm de 20 a 400 caracteres e estão na fonte citada, sem diferenciar maiúsculas, minúsculas nem espaços; os links são só os das fontes citadas; e todo número do texto aparece nas fontes (RF-202, BR-B4).<br>6. O sistema guarda uma cópia da resposta exibida, com o texto, o tipo devolvido pelo provedor e o tipo final, a categoria sugerida e as alternativas, o resumo, os trechos citados e os trechos buscados. Ao aluno mostra só o texto, com o aviso "Resposta gerada por IA com base nas orientações da instituição."; as fontes são só da equipe (RF-209, BR-B2, BR-B8, RNF-13).<br>7. O sistema pergunta "Isso resolveu?", com as opções Sim e Não (RF-207, BR-B3).<br>8. O aluno responde Sim. O sistema encerra a conversa como resolvida pelo autoatendimento, e ela deixa de aceitar mensagem e avaliação (RF-208, BR-B5, BR-B7). |
| Fluxos alternativos | A1 (passo 2): O aluno anexa arquivos à mensagem (UC-202).<br>A2 (passo 6): O assistente precisa de mais informação e devolve uma pergunta de esclarecimento, de até 200 caracteres, terminada em "?", sem link e no máximo duas vezes seguidas. O sistema não pergunta "Isso resolveu?", e o aluno responde com uma nova mensagem (RF-203, BR-B3, BR-B12).<br>A3 (passo 8): O aluno responde Não. O sistema não grava nada nem encerra a conversa, e a tela pergunta se ele quer explicar melhor ou falar com um atendente (RF-207, BR-B6).<br>A4 (a partir do passo 2): O aluno pede um atendente, por escrito ou pelo botão "Falar com atendente" (UC-203). A conversa termina como transferida, e o chamado só é aberto depois que ele confirma (RF-208, BR-B7, BR-D1).<br>A5 (a partir do passo 2): O aluno escolhe "Encerrar conversa" e confirma. A conversa termina como encerrada pelo aluno (RF-208, BR-B7). |
| Fluxos de exceção | As exceções E1 a E5 são conferidas nesta ordem, antes de qualquer chamada ao provedor de IA.<br>E1 (passo 2): O aluno passou de 10 mensagens por minuto. O sistema responde 429 (RNF-19) e não grava nada.<br>E2 (passo 2): O usuário não tem a função `assistente.usar` ou não tem matrícula ativa. O sistema responde 403, "O assistente é só para alunos com matrícula ativa.", e não cria a conversa.<br>E3 (passos 2 e 8): A conversa não existe ou não é do aluno. O sistema responde 404, "Conversa não encontrada.".<br>E4 (passo 2): A mensagem está vazia ou passa de 1000 caracteres. O sistema responde 400, "A mensagem deve ter de 1 a 1000 caracteres.", e não grava nada.<br>E5 (passos 2 e 8): A conversa já tem desfecho, inclusive ao responder "Isso resolveu?" ou ao encerrar: 409, "Esta conversa já foi encerrada.". O aluno já enviou 10 mensagens: 409, "A conversa chegou ao limite de 10 mensagens. Fale com um atendente ou encerre."; a tela esconde o campo de mensagem e destaca "Falar com atendente". Nada é gravado.<br>E6 (passo 6): O provedor de IA devolve que nenhuma fonte responde. O sistema mostra o texto fixo "Não encontrei isso nas orientações da instituição. Posso transferir você para um atendente." e destaca "Falar com atendente" (RF-204).<br>E7 (passo 5): A conferência falha em algum item, ou a pergunta de esclarecimento é inválida ou seria a terceira seguida. O sistema descarta o texto do provedor, mostra o texto fixo de E6 e guarda o motivo só no registro do servidor (RF-204, BR-B4, BR-B12).<br>E8 (passos 3 e 4): A busca de trechos ou o provedor de IA falha: erro de rede ou HTTP, tempo esgotado em 20 segundos, resposta fora do formato, tipo de resposta desconhecido ou busca vetorial indisponível. O sistema mostra o texto fixo de E6 e oferece o atendente; não troca de provedor nem tenta de novo (RF-204, RNF-22).<br>E9 (passo 5): O pedido não é da vida acadêmica do aluno na instituição, ou o texto devolvido traz código ou SQL. O sistema mostra o texto fixo "Só consigo ajudar com assuntos da sua vida acadêmica na instituição, como matrícula, documentos, prazos e atendimento. Pergunte sobre um desses assuntos." (RF-205, BR-B10). |
| Pós-condições | No fluxo principal, a conversa tem a mensagem do aluno e a cópia da resposta, e termina como resolvida pelo autoatendimento. Toda conversa termina com um único desfecho (BR-B7): resolvida, encerrada pelo aluno (A5), transferida (A4) ou abandonada, quando o aluno fica 30 minutos sem mensagem (UC-601, BR-J2). Em E1 a E5, nada muda. Em E6 a E9, a mensagem do aluno, os anexos, se houve, e a resposta de texto fixo ficam gravados, e a conversa continua aberta. |
| Requisitos e regras relacionados | RF-201, RF-202, RF-203, RF-204, RF-205, RF-207, RF-208, RF-209, RNF-03, RNF-13, RNF-18, RNF-19, RNF-22, BR-A3, BR-A4, BR-B1, BR-B2, BR-B3, BR-B4, BR-B5, BR-B6, BR-B7, BR-B8, BR-B10, BR-B12, BR-D1, BR-J2 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.18 — Especificação do caso de uso UC-202

| Identificador | UC-202 |
|---|---|
| Nome | Anexar arquivo à conversa |
| Objetivo | Permitir que o aluno junte PDF, JPG ou PNG à mensagem para que o assistente entenda o caso, sem que o arquivo vire fonte de resposta. |
| Ator principal | Aluno |
| Ator secundário | Provedor de IA |
| Pré-condições | O usuário tem a função `assistente.usar` e ao menos uma matrícula ativa, e está escrevendo uma mensagem ao assistente (UC-201). A conversa tem menos de 3 anexos. |
| Fluxo principal | 1. O aluno escolhe "Anexar arquivo" e seleciona arquivos em PDF, JPG ou PNG, de até 10 MB cada. A tela mostra cada arquivo escolhido, com a opção de remover, e desabilita o botão quando a conversa chega a 3 anexos (RF-206, BR-B11).<br>2. O aluno escreve a mensagem, de 1 a 1000 caracteres, e envia. Os arquivos vão junto com ela.<br>3. O sistema confere, nesta ordem, que a conversa fica com no máximo 3 anexos no total, contando os já gravados; que cada arquivo tem até 10 MB; e que o tipo, lido nos primeiros bytes do arquivo e não no nome, é PDF, JPG ou PNG (RF-206, RNF-11).<br>4. O sistema guarda cada arquivo em pasta da instituição, com o nome, o tipo, o tamanho e o hash, ligado à mensagem do aluno (RNF-21).<br>5. O sistema envia ao provedor de IA, na mesma chamada do UC-201, os anexos das últimas 10 mensagens, sem mascaramento: a imagem como imagem e o PDF como arquivo ou, conforme o provedor, como texto extraído e cortado em 20.000 caracteres. O anexo é dado do aluno e nunca fonte de resposta (BR-B11, RNF-03, RNF-18).<br>6. O aluno vê o anexo na mensagem e pode abri-lo. A equipe o vê na transcrição do chamado, exceto a liderança de semestre (BR-A10). |
| Fluxos alternativos | A1 (passo 1): O aluno remove um arquivo escolhido antes de enviar, e o envio segue com os que sobraram.<br>A2 (passo 1): O aluno anexa arquivos em mensagens diferentes. O limite de 3 vale para a conversa toda. |
| Fluxos de exceção | E1 (passo 2): O aluno passou de 10 mensagens por minuto, a conversa não existe ou não é dele, a mensagem está vazia ou passa de 1000 caracteres, a conversa já tem desfecho ou o aluno já enviou 10 mensagens. O sistema recusa como no UC-201 (E1, E3, E4 e E5), antes de olhar os arquivos, e não grava a mensagem nem os arquivos (RNF-19).<br>E2 (passo 3): A conversa passaria de 3 anexos. O sistema responde 400, "A conversa aceita até 3 anexos.", e não grava nada.<br>E3 (passo 3): Um arquivo passa de 10 MB. O sistema responde 413, "O arquivo [nome] passa de 10 MB.", e não grava nada.<br>E4 (passo 3): Um arquivo não é PDF, JPG nem PNG pelo conteúdo, mesmo com a extensão certa. O sistema responde 415, "O arquivo [nome] não é PDF, JPG nem PNG.", e não grava nada.<br>E5 (passo 4): O armazenamento de arquivos está indisponível. O sistema responde 503, "Armazenamento de arquivos indisponível.", e não grava a mensagem.<br>E6 (passo 5): O PDF não tem texto legível (quando o provedor o recebe como texto) ou o arquivo não pode ser lido do armazenamento. O assistente responde com o texto fixo de "não encontrei" e oferece o atendente (RF-204, RNF-22).<br>E7 (passo 5): O provedor de IA falha ou passa de 20 segundos. O assistente responde como na E6 (RNF-22). |
| Pós-condições | No fluxo principal, a mensagem e os anexos estão gravados na conversa, com no máximo 3 anexos no total, e o assistente respondeu (UC-201). Em E1 a E5, nada muda. Em E6 e E7, a mensagem e os anexos ficam gravados, a resposta é a de texto fixo e a conversa continua aberta. |
| Requisitos e regras relacionados | RF-204, RF-206, RNF-03, RNF-11, RNF-18, RNF-19, RNF-21, RNF-22, BR-A10, BR-B11 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.19 — Especificação do caso de uso UC-203

| Identificador | UC-203 |
|---|---|
| Nome | Falar com atendente |
| Objetivo | Permitir que o aluno peça atendimento humano a qualquer momento e que, só depois de confirmar, a conversa vire um chamado com número, categoria, matrícula e destino já preenchidos, sem que ele digite o pedido de novo. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `assistente.usar` e ao menos uma matrícula ativa. No fluxo principal, a conversa é dele e ainda não tem desfecho (UC-201). |
| Fluxo principal | 1. O aluno escolhe "Falar com atendente" na conversa (RF-301).<br>2. A tela abre a confirmação "Falar com um atendente?", consulta o destino do pedido e avisa que a conversa vai a um atendente da instituição, que responde pelo próprio aplicativo (BR-D1).<br>3. O aluno confirma. Antes, escolhe o assunto (UC-204) e a matrícula (UC-205), se for o caso. O chamado só é criado depois dessa confirmação (RF-301, BR-D1).<br>4. O sistema confere que a conversa é do aluno e não tem desfecho, e que a matrícula é uma das ativas dele: a única, ou a escolhida (BR-A3, BR-D7).<br>5. O sistema define a categoria nesta ordem: a que o aluno escolheu (ALUNO), a sugerida pelo provedor de IA (IA), a da última fonte citada pelo assistente (ARTIGO) ou a categoria padrão "Não classificado" (PADRAO). Grava de onde ela veio e mantém a categoria original (RF-304, BR-D4).<br>6. O sistema preenche o chamado: solicitante, matrícula, semestre da matrícula no momento da abertura, título (primeira mensagem do aluno, cortada em 120 caracteres) e resumo da IA (o último não vazio, cortado em 500 caracteres). A transcrição e as fontes continuam na conversa (RF-305, BR-D2, BR-D3).<br>7. O sistema roteia pelo fluxo publicado da categoria: vence o primeiro caminho cujas condições (curso, semestre, turno e modalidade) casam com a matrícula, e o último caminho é o padrão. O destino é a primeira etapa que resolve um setor, a coordenação do curso ou a liderança do semestre, e a etapa que não resolve é pulada (RF-501, BR-E6, BR-E7, BR-E8).<br>8. Na mesma transação, o sistema numera o chamado ESC-NNNNNN, em sequência por instituição e sem reaproveitar número, abre o chamado em Aberto, sem responsável, no setor do destino, registra a criação no histórico e marca a conversa como transferida (F1, RF-306, RF-401, RF-417, BR-B7, BR-D5, BR-E1, BR-H1).<br>9. A tela mostra o número, o setor, a meta de primeira resposta (24 horas por padrão) e o aviso de que a resposta chega em "Solicitações" e no e-mail, com o botão "Ver solicitação" (RF-306, BR-D6, BR-J6). |
| Fluxos alternativos | A1 (passo 1): Atendimento direto. Sem ter conversado com o assistente, o aluno escolhe "Falar com atendente" e descreve o pedido, de 1 a 2000 caracteres, na confirmação; o texto que já estava no campo de mensagem vem preenchido. O sistema cria uma conversa de uma mensagem, a descrição, já transferida e sem chamar o provedor de IA. A categoria é a padrão "Não classificado", e o chamado nunca passa pela liderança de semestre. Os passos 4 a 8 seguem, e o passo 9 mostra o número e o setor, sem a meta de primeira resposta (RF-308, BR-D9).<br>A2 (passo 1): O assistente respondeu "Vou transferir você para um atendente." porque o aluno pediu um atendente por escrito. A tela mostra "Confirmar transferência", que abre a confirmação do passo 2. O assistente nunca abre o chamado sozinho (BR-D1).<br>A3 (passo 2): A primeira etapa do fluxo é a liderança do semestre. O aviso diz que ela, formada por estudantes da turma, vê o nome, o curso, o semestre e o resumo da dúvida, mas não a conversa nem os anexos, e o botão passa a "Enviar à liderança" (BR-A10, BR-E8).<br>A4 (passo 3): O aluno escolhe "Voltar à conversa". Nenhum chamado é criado, e a conversa continua aberta (BR-D1). |
| Fluxos de exceção | As exceções E1 a E7 são conferidas nesta ordem, antes de qualquer gravação.<br>E1 (passo 3 e A1): O aluno passou de 30 pedidos por minuto, ou de 10 no atendimento direto. O sistema responde 429 (RNF-19) e não cria nada.<br>E2 (A1): O usuário não tem a função `assistente.usar` ou não tem matrícula ativa. O sistema responde 403, "O atendimento é só para alunos com matrícula ativa.".<br>E3 (A1): A descrição está vazia ou passa de 2000 caracteres. O sistema responde 400, "A descrição deve ter de 1 a 2000 caracteres.".<br>E4 (passo 4): A conversa não existe ou não é do aluno: 404, "Conversa não encontrada.". A conversa terminou como resolvida, encerrada pelo aluno ou abandonada e não tem chamado: 409, "Esta conversa já foi encerrada.".<br>E5 (passo 4): O pedido é repetido para a mesma conversa, ainda que ela já esteja transferida, ou dois pedidos para a mesma conversa chegam ao mesmo tempo. O sistema não cria outro chamado e devolve o mesmo, com número, estado e setor. No atendimento direto, que não tem conversa anterior, vale para a mesma descrição, sem espaços nas pontas, repetida em até 120 segundos (RF-307, BR-B9, BR-D8).<br>E6 (passo 4 e A1): O aluno tem mais de uma matrícula ativa e não escolheu, escolheu uma que não é dele ou que não está ativa ou, na conversa em andamento, ficou sem matrícula ativa. O sistema responde 400, "Escolha uma das suas matrículas ativas." (UC-205).<br>E7 (passo 4): O assistente deixou o aluno em dúvida entre assuntos e ele não escolheu um, ou escolheu um fora das opções. O sistema responde 400, "Escolha o assunto do seu pedido.", e a tela volta à confirmação com essa mensagem (UC-204).<br>E8 (passo 2): A consulta do destino falha. A tela mostra "Não foi possível confirmar para onde sua dúvida vai. Feche esta janela e tente de novo." e não deixa confirmar.<br>E9 (passo 7): A categoria é a padrão, não tem fluxo publicado ou nenhuma etapa do caminho escolhido resolve um destino (setor inativo, curso sem coordenação, sem liderança disponível ou, no atendimento direto, liderança). O sistema usa o fluxo geral de "Não classificado" (RF-502, BR-E10). Se nenhuma etapa dele resolve um destino, o chamado vai ao setor da última etapa do caminho padrão do fluxo geral e fica sem etapa do fluxo.<br>E10 (passo 8): A gravação falha. A transação é desfeita, nenhum número é usado e a conversa continua sem desfecho (RF-306, BR-D5). |
| Pós-condições | No fluxo principal, existe um chamado ESC-NNNNNN em Aberto, sem responsável, no setor do destino, com a categoria e a origem dela, a matrícula e o semestre; a conversa terminou como transferida; e o histórico registra a criação. No atendimento direto, a conversa de uma mensagem também foi criada. Em E5, o chamado que já existia continua como está. Em E9, o chamado é criado com o destino do fluxo geral. Nas demais exceções (E1 a E4, E6 a E8 e E10), nenhum chamado é criado e nada muda. |
| Requisitos e regras relacionados | RF-301, RF-304, RF-305, RF-306, RF-307, RF-308, RF-401, RF-417, RF-501, RF-502, RNF-19, BR-A3, BR-A10, BR-B7, BR-B9, BR-D1, BR-D2, BR-D3, BR-D4, BR-D5, BR-D6, BR-D7, BR-D8, BR-D9, BR-E1, BR-E6, BR-E7, BR-E8, BR-E10, BR-H1, BR-J6, F1 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.20 — Especificação do caso de uso UC-204

| Identificador | UC-204 |
|---|---|
| Nome | Escolher o assunto |
| Objetivo | Deixar que o aluno diga o assunto do pedido quando o assistente ficou em dúvida entre categorias, para que o chamado nasça na categoria certa e siga o fluxo dela. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `assistente.usar` e está na confirmação do UC-203, com uma conversa sem desfecho. O UC-203 só chama este caso de uso quando a resposta mais recente do assistente que sugeriu uma categoria ativa indica ao menos 2 assuntos, entre a sugestão e até 2 alternativas, todos ativos e diferentes de "Não classificado". Fora disso, a categoria é a da IA, a da última fonte citada ou a padrão. Nunca vale para o atendimento direto. |
| Fluxo principal | 1. Ao abrir a confirmação do UC-203, a tela consulta o destino do pedido, com a matrícula escolhida quando o aluno tem mais de uma.<br>2. O sistema monta as opções: a categoria sugerida, até 2 alternativas e a categoria padrão "Não classificado" (RF-302, BR-D4).<br>3. A tela mostra "Sobre o que é seu pedido?" com as opções, em que a categoria padrão aparece como "Outro assunto", e mantém o botão de confirmar desabilitado até o aluno escolher.<br>4. O aluno escolhe uma opção, e a tela consulta o destino de novo com essa categoria, para atualizar o aviso do UC-203.<br>5. O aluno confirma. O sistema usa a categoria escolhida no chamado, com a origem ALUNO, no lugar da sugestão do provedor de IA, e o UC-203 segue desse ponto (RF-304, BR-D4). |
| Fluxos alternativos | A1 (passo 4): O aluno escolhe "Outro assunto". O chamado nasce na categoria padrão "Não classificado", com a origem ALUNO, e segue o fluxo geral de "Não classificado" (RF-502, BR-E10).<br>A2 (passo 4): O aluno muda a escolha antes de confirmar. A tela consulta o destino de novo, porque a categoria pode mudar o caminho do fluxo. |
| Fluxos de exceção | As exceções E1 a E3 são conferidas nesta ordem, antes de qualquer gravação.<br>E1 (passo 5): O aluno passou de 30 pedidos por minuto. O sistema responde 429 (RNF-19) e não cria o chamado.<br>E2 (passos 1, 4 e 5): A conversa não existe ou não é do aluno: 404, "Conversa não encontrada.". A conversa já tem desfecho: 409, "Esta conversa já foi encerrada.". A matrícula enviada não é uma das ativas dele: 400, "Escolha uma das suas matrículas ativas.".<br>E3 (passo 5): O aluno confirma sem ter escolhido, ou a categoria enviada não está entre as opções. O sistema responde 400, "Escolha o assunto do seu pedido.", não cria o chamado, e a tela limpa a escolha e volta à confirmação com essa mensagem.<br>E4 (passos 1 e 4): A consulta do destino falha. A tela mostra "Não foi possível confirmar para onde sua dúvida vai. Feche esta janela e tente de novo." e não deixa confirmar. |
| Pós-condições | Com a escolha, o chamado do UC-203 é criado com a categoria escolhida e a origem ALUNO, e essa passa a ser a categoria original. Em E1 a E4, nenhum chamado é criado e nada muda. |
| Requisitos e regras relacionados | RF-302, RF-304, RF-502, RNF-19, BR-D4, BR-E10 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.21 — Especificação do caso de uso UC-205

| Identificador | UC-205 |
|---|---|
| Nome | Escolher a matrícula |
| Objetivo | Deixar que o aluno com mais de uma matrícula ativa diga a qual delas o pedido se refere, porque o curso, o semestre, o turno e a modalidade dela definem o caminho do fluxo e o setor de destino. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `assistente.usar` e mais de uma matrícula ativa, e está na confirmação do UC-203, com ou sem conversa. O UC-203 só chama este caso de uso nessa condição; com uma única matrícula ativa, o sistema a usa sem perguntar (BR-D7). |
| Fluxo principal | 1. Ao abrir a confirmação do UC-203, a tela mostra o campo "Matrícula", com a opção "Escolha a matrícula" e uma opção por matrícula ativa, no formato número e curso (RF-303).<br>2. O aluno escolhe a matrícula. Enquanto ele não escolhe, o botão de confirmar fica desabilitado, e a tela não consulta o destino do pedido.<br>3. A tela consulta o destino com a matrícula escolhida e atualiza o aviso do UC-203.<br>4. O aluno confirma, e o sistema confere que a matrícula é dele e está ativa (BR-A3).<br>5. O sistema grava no chamado a matrícula e o semestre dela no momento da abertura e usa o curso, o semestre, o turno e a modalidade para escolher o caminho do fluxo (RF-303, BR-D2, BR-E7). |
| Fluxos alternativos | A1 (passo 3): O aluno troca a matrícula antes de confirmar. A tela consulta o destino de novo, porque a matrícula nova pode seguir outro caminho do fluxo. |
| Fluxos de exceção | As exceções E1 a E3 são conferidas nesta ordem, antes de qualquer gravação.<br>E1 (passo 4): O aluno passou de 30 pedidos por minuto. O sistema responde 429 (RNF-19) e não cria o chamado.<br>E2 (passo 3): A conversa não existe ou não é do aluno: 404, "Conversa não encontrada.". A conversa já tem desfecho: 409, "Esta conversa já foi encerrada.".<br>E3 (passo 4): A matrícula não foi enviada, é de outro aluno ou não está ativa. O sistema responde 400, "Escolha uma das suas matrículas ativas.", e não cria o chamado. |
| Pós-condições | Com a escolha, o chamado do UC-203 é criado com a matrícula escolhida e o semestre dela. Em E1 a E3, nenhum chamado é criado e nada muda. |
| Requisitos e regras relacionados | RF-303, RNF-19, BR-A3, BR-D2, BR-D7, BR-E7 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.22 — Especificação do caso de uso UC-206

| Identificador | UC-206 |
|---|---|
| Nome | Acompanhar a solicitação |
| Objetivo | Permitir que o aluno veja os próprios chamados e a situação de cada um, com a conversa dele e as respostas públicas da equipe, sem acesso ao que é só da equipe. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `assistente.usar`, que abre "Minhas solicitações", e é o solicitante do chamado. |
| Fluxo principal | 1. O aluno abre "Minhas solicitações". O sistema lista só os chamados dos quais ele é o solicitante, do mais novo ao mais antigo, com o número ESC-NNNNNN, o título, o estado, há quanto tempo foi aberto e o próximo passo: "A equipe vai responder" (Aberto e Em atendimento), "Responda para continuar" (Aguardando aluno), "Resolvida" ou "Encerrada" (RF-306, BR-A4).<br>2. O aluno busca por número ou título e filtra por situação: "Em andamento" (Aberto e Em atendimento), "Aguardando você" (Aguardando aluno) ou "Encerradas" (Resolvido e Fechado). A tela filtra a lista que já recebeu (RF-804).<br>3. O aluno abre um chamado. A rota de leitura devolve o título, o estado, o setor, a categoria, o responsável, o motivo do fechamento e o número do chamado original, a matrícula dele (número, curso e semestre), a conversa dele com o assistente só em texto, as respostas públicas com os anexos e a previsão de resposta (RF-405, BR-A9).<br>4. A tela mostra o título, o estado, o setor, a categoria e o responsável (ou "sem responsável"); a conversa com o assistente, recolhida e com a contagem de mensagens; e a linha "Atendimento", com as respostas públicas, o autor, a data e a hora e os anexos. A tela não mostra a matrícula, o motivo do fechamento nem o número do original: um duplicado aparece só pela resposta pública "Este pedido continua em ESC-NNNNNN." (BR-G8).<br>5. Enquanto o chamado está em Aberto ou Em atendimento e a equipe ainda não respondeu publicamente, a tela mostra "Resposta prevista até" o dia e a hora da meta de primeira resposta, no fuso da instituição (BR-D6, BR-J6).<br>6. O servidor não entrega ao aluno as notas internas, os eventos do histórico, o resumo gerado pela IA, as fontes citadas pelo assistente, os anexos da transcrição, a origem da categoria, a etapa do fluxo nem as listas de setores e categorias de quem encaminha (RF-209, RF-417, RNF-13, BR-D2, BR-G2, BR-H2).<br>7. O sistema oferece só as ações do papel do aluno para o estado do chamado (UC-207, UC-208 e UC-209) e atualiza a tela em tempo real; sem conexão, consulta de novo a cada 15 segundos, e com conexão, a cada 60 segundos (RNF-09). |
| Fluxos alternativos | A1 (passo 3): O chamado está em Fechado. O sistema mostra o chamado e o histórico público, sem ações.<br>A2 (passo 4): O aluno abre um anexo de uma resposta pública, ou da própria conversa, e o sistema entrega o arquivo. |
| Fluxos de exceção | E1 (passo 3): O chamado não existe ou não é do aluno. O sistema responde 404, "Chamado não encontrado.".<br>E2 (A2): O anexo não existe ou é de um chamado que o aluno não pode ver. O sistema responde 404, "Anexo não encontrado.".<br>E3 (passos 1 e 3): O carregamento falha por problema de conexão ou do servidor. A tela mostra que não foi possível carregar as solicitações ou a solicitação e oferece "Tentar de novo". |
| Pós-condições | Nada muda: a consulta só lê. Em E1 a E3, também nada muda. |
| Requisitos e regras relacionados | RF-209, RF-306, RF-405, RF-417, RF-804, RNF-09, RNF-13, BR-A4, BR-A9, BR-D2, BR-D6, BR-G2, BR-G8, BR-H2, BR-J6 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.23 — Especificação do caso de uso UC-207

| Identificador | UC-207 |
|---|---|
| Nome | Responder ao setor |
| Objetivo | Permitir que o aluno escreva à equipe dentro do próprio chamado, com anexos, em qualquer estado diferente de Fechado, sem editar nem apagar o que já enviou. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `assistente.usar` e é o solicitante do chamado, que está em Aberto, Em atendimento ou Aguardando aluno. Em Resolvido, vale o UC-208. |
| Fluxo principal | 1. O aluno abre o chamado (UC-206) e escreve a resposta, de 1 a 4000 caracteres, no campo "Responder".<br>2. O aluno anexa arquivos em PDF, JPG ou PNG, de até 10 MB cada, se quiser (RF-407, BR-G5, RNF-11).<br>3. O aluno envia. O sistema confere que ele é o solicitante, o texto, cada anexo, com o tipo lido nos primeiros bytes do arquivo, e se o estado aceita resposta do aluno (RF-405).<br>4. O sistema grava a resposta como mensagem pública, que não pode ser editada nem apagada, guarda os anexos e registra no histórico a resposta e cada anexo, com autor, data e hora (RF-406, RF-417, BR-G3, BR-H1).<br>5. Se o chamado estava em Aguardando aluno, volta a Em atendimento, sem trocar o responsável (F4). Em Aberto e em Em atendimento, o estado não muda (RF-401).<br>6. A tela mostra a resposta. A equipe a vê no aplicativo, em tempo real; o sistema não envia e-mail nem push à equipe (RNF-09). |
| Fluxos alternativos | A1 (passo 1): O chamado está em Resolvido, e a tela rotula o campo como "Responder (reabre a solicitação)". A resposta do aluno vale como rejeição da resolução, com o mesmo prazo e o mesmo efeito (UC-208, F6, BR-G1). |
| Fluxos de exceção | As exceções E1 a E5 são conferidas nesta ordem, antes de gravar qualquer coisa.<br>E1 (passo 3): O aluno passou de 30 ações por minuto. O sistema responde 429 (RNF-19) e não grava nada.<br>E2 (passo 3): O chamado não existe ou o usuário não tem acesso a ele. O sistema responde 404, "Chamado não encontrado.".<br>E3 (passo 3): O texto está vazio ou passa de 4000 caracteres. O sistema responde 400, "A mensagem deve ter de 1 a 4000 caracteres.", e não grava nada.<br>E4 (passo 3): Um anexo passa de 10 MB, 413, "O arquivo [nome] passa de 10 MB.", ou não é PDF, JPG nem PNG, 415, "O arquivo [nome] não é PDF, JPG nem PNG.". O sistema não grava nada.<br>E5 (passo 3): O chamado está em Fechado. A tela não oferece o campo, e o sistema responde 409, "A ação não é permitida no estado atual do chamado.", a quem insistir (RF-402, BR-F2).<br>E6 (passo 4): O armazenamento de arquivos está indisponível. O sistema responde 503, "Armazenamento de arquivos indisponível.", e não grava a resposta.<br>E7 (passo 4): O chamado mudou (RNF-20): a equipe, por exemplo, o resolveu no mesmo instante. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo.", a tela recarrega o chamado e a resposta não é gravada. |
| Pós-condições | No fluxo principal, a resposta e os anexos estão no chamado, o histórico os registra, e o chamado está em Em atendimento se estava em Aguardando aluno. Em E1 a E7, nada muda. |
| Requisitos e regras relacionados | RF-401, RF-402, RF-405, RF-406, RF-407, RF-417, RNF-09, RNF-11, RNF-19, RNF-20, BR-F2, BR-G1, BR-G3, BR-G5, BR-H1, F4, F6 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.24 — Especificação do caso de uso UC-208

| Identificador | UC-208 |
|---|---|
| Nome | Confirmar ou rejeitar a resolução |
| Objetivo | Permitir que o aluno confirme que a resolução atendeu o pedido, o que fecha o chamado, ou a rejeite, dentro do prazo e com motivo, o que devolve o chamado à equipe. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `assistente.usar` e é o solicitante do chamado, que está em Resolvido, pela equipe (F5) ou pelo sistema (F12). |
| Fluxo principal | 1. O aluno abre o chamado em Resolvido (UC-206). A tela mostra a resolução e oferece "Confirmar resolução", o campo "Não resolveu? Explique o motivo" e a resposta com anexo.<br>2. O aluno escolhe "Confirmar resolução" e confirma "Confirmar a resolução?".<br>3. O sistema confere que ele é o solicitante e que o chamado está em Resolvido. Confirmar não depende do prazo.<br>4. O sistema fecha o chamado com o motivo "confirmado" e registra a transição no histórico (F7, RF-401, RF-408, RF-417, BR-F4, BR-H1).<br>5. A tela mostra o chamado Fechado. |
| Fluxos alternativos | A1 (passo 2): Rejeitar. O aluno escreve o motivo, de 1 a 4000 caracteres, e confirma "Rejeitar a resolução?". O sistema confere o prazo de 7 dias, contado da resolução, grava o motivo como mensagem pública e soma 1 às reaberturas. Se o responsável ainda está ativo, o chamado volta a Em atendimento, com ele; senão, volta a Aberto, no mesmo setor e sem responsável (F6, RF-408, BR-J4).<br>A2 (passo 2): O aluno responde no chamado Resolvido, com ou sem anexo. A resposta vale como rejeição, com o mesmo prazo e o mesmo efeito, e o texto é o motivo; aqui os anexos são aceitos (RF-405, F6, BR-G1).<br>A3 (passo 1): O chamado foi resolvido pelo sistema por falta de resposta do aluno (F12), com a mensagem "Encerrado por falta de resposta. Se ainda precisar, rejeite esta resolução.". O aluno confirma ou rejeita como nos demais casos, e o prazo conta dessa resolução (BR-J3). |
| Fluxos de exceção | As exceções E1 a E5 são conferidas nesta ordem, antes de gravar qualquer coisa.<br>E1 (passo 3): O aluno passou de 30 ações por minuto. O sistema responde 429 (RNF-19) e não grava nada.<br>E2 (passo 3): O usuário não é o solicitante. O sistema responde 404, "Chamado não encontrado.", se ele não tem acesso ao chamado, ou 403, "Seu papel neste chamado não permite esta ação.", se tem outro papel nele.<br>E3 (A1): O motivo está vazio ou passa de 4000 caracteres. O sistema responde 400, "Explique o motivo da rejeição, com até 4000 caracteres.". Na resposta (A2), o 400 é "A mensagem deve ter de 1 a 4000 caracteres.", e um anexo recusado dá 413, "O arquivo [nome] passa de 10 MB.", ou 415, "O arquivo [nome] não é PDF, JPG nem PNG.". Nada é gravado.<br>E4 (passo 3): O chamado não está em Resolvido, porque já foi confirmado, rejeitado, cancelado ou fechado pelo sistema. O sistema responde 409, "A ação não é permitida no estado atual do chamado.", e a tela recarrega o chamado.<br>E5 (A1 e A2): Passaram 7 dias desde a resolução, o prazo padrão do Quadro 2.11, e o sistema ainda não fechou o chamado. O sistema responde 409, "O prazo de 7 dias para rejeitar a resolução terminou.". Depois que o sistema fecha o chamado (UC-604), vale a E4.<br>E6 (passo 4): O chamado mudou (RNF-20), por exemplo porque o sistema o fechou no mesmo instante. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo.", e a tela recarrega o chamado. |
| Pós-condições | Ao confirmar, o chamado está Fechado, com o motivo "confirmado". Ao rejeitar, o chamado está em Em atendimento ou Aberto, com 1 reabertura a mais e o motivo no histórico público. Se o aluno não responde em 7 dias, o sistema fecha o chamado (UC-604, F7). Em E1 a E6, nada muda. |
| Requisitos e regras relacionados | RF-401, RF-405, RF-408, RF-417, RNF-19, RNF-20, BR-F4, BR-G1, BR-H1, BR-J3, BR-J4, F5, F6, F7, F12 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.25 — Especificação do caso de uso UC-209

| Identificador | UC-209 |
|---|---|
| Nome | Cancelar a solicitação |
| Objetivo | Permitir que o aluno desista do pedido enquanto ele não foi resolvido, com justificativa opcional. |
| Ator principal | Aluno |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `assistente.usar` e é o solicitante do chamado, que está em Aberto, Em atendimento ou Aguardando aluno. |
| Fluxo principal | 1. O aluno abre o chamado (UC-206) e escolhe "Cancelar solicitação".<br>2. A tela abre "Cancelar a solicitação?" com o campo "Justificativa (opcional)", de até 4000 caracteres.<br>3. O aluno confirma. O sistema confere que ele é o solicitante, a justificativa e o estado do chamado.<br>4. O sistema fecha o chamado com o motivo "cancelado" (F8, RF-401, RF-409, BR-F4).<br>5. O sistema guarda a justificativa no evento da transição, que só a equipe vê, e registra o cancelamento no histórico, com autor, data e hora (RF-417, BR-H1).<br>6. A tela mostra o chamado Fechado, que deixa de aceitar mensagens (RF-402, BR-F2). |
| Fluxos alternativos | A1 (passo 2): O aluno deixa a justificativa em branco. O chamado é cancelado sem ela.<br>A2 (passo 3): O aluno escolhe "Voltar". Nada é cancelado. |
| Fluxos de exceção | As exceções E1 a E4 são conferidas nesta ordem, antes de gravar qualquer coisa.<br>E1 (passo 3): O aluno passou de 30 ações por minuto. O sistema responde 429 (RNF-19) e não grava nada.<br>E2 (passo 3): O usuário não é o solicitante. O sistema responde 404, "Chamado não encontrado.", se ele não tem acesso ao chamado, ou 403, "Seu papel neste chamado não permite esta ação.", se tem outro papel nele.<br>E3 (passo 3): A justificativa passa de 4000 caracteres. O sistema responde 400, "A justificativa pode ter até 4000 caracteres.".<br>E4 (passo 3): O chamado está em Resolvido ou Fechado. O sistema responde 409, "A ação não é permitida no estado atual do chamado.", e a tela recarrega o chamado. Em Resolvido, o aluno confirma ou rejeita a resolução (UC-208), porque o F8 não vale ali.<br>E5 (passo 4): O chamado mudou (RNF-20), por exemplo porque a equipe o resolveu no mesmo instante. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo.", e a tela recarrega o chamado. |
| Pós-condições | No fluxo principal, o chamado está Fechado, com o motivo "cancelado", e o histórico registra a transição, com a justificativa, se houve. O aluno não vê a justificativa depois, porque os eventos são só da equipe. Em E1 a E5 e em A2, nada muda. |
| Requisitos e regras relacionados | RF-401, RF-402, RF-409, RF-417, RNF-19, RNF-20, BR-F2, BR-F4, BR-H1, F8 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.26 — Especificação do caso de uso UC-301

| Identificador | UC-301 |
|---|---|
| Nome | Consultar a fila do setor |
| Objetivo | Mostrar à equipe os chamados dos setores em que ela atua, do mais antigo para o mais novo, e abrir um deles com o que o papel da pessoa naquele chamado permite ver. |
| Ator principal | Atendente, Líder |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado a ao menos um setor (BR-A3). |
| Fluxo principal | 1. O usuário abre "Fila".<br>2. O sistema lista os chamados dos setores do usuário, sem os que ele mesmo abriu como aluno, em Aberto, Em atendimento, Aguardando aluno ou Resolvido, do mais antigo para o mais novo, 50 por página (RF-403, BR-A5, BR-E1).<br>3. Cada linha mostra o número, o título, a categoria, o responsável (ou "sem responsável"), há quanto tempo o chamado foi aberto, o estado e, quando há atraso na primeira resposta ou na resolução, o selo de atraso (RF-419, BR-G10).<br>4. Quando outra pessoa muda um chamado do setor, a lista se atualiza sozinha (RNF-09).<br>5. O usuário abre um chamado. O sistema calcula o papel dele nesse chamado, ATENDENTE ou LIDER, e mostra o cabeçalho, as respostas públicas e as notas internas, o histórico com autor, data e hora de cada ato, o caminho e a etapa do fluxo e as ações que o papel pode fazer no estado atual (BR-A9, RF-417, BR-H2, Quadro 2.10).<br>6. Para o Líder, o sistema não mostra a transcrição da conversa nem o número da matrícula e não entrega os anexos da conversa; os anexos das respostas do chamado ele baixa como o Atendente (BR-A10, RNF-04). |
| Fluxos alternativos | A1 (passo 2): O usuário filtra a lista por estado (inclusive Fechado), por setor entre os dele, por categoria, por responsável (eu ou sem responsável), por período de abertura ou por "só atrasados", ou a ordena do mais novo para o mais antigo (RF-804).<br>A2 (passo 2): O usuário busca por número, título ou nome do aluno, com até 100 caracteres (RF-804).<br>A3 (passo 5): O usuário baixa o anexo de uma resposta do chamado (BR-G5). |
| Fluxos de exceção | E1 (passo 1): O usuário não tem `fila.atender` nem `chamados.ver_todos`. O sistema responde 403, "A lista de chamados é para a equipe." (RNF-13).<br>E2 (passo 2): O usuário tem `fila.atender`, mas não está vinculado a nenhum setor. A lista vem vazia (BR-A3).<br>E3 (A1): O setor escolhido não é um dos do usuário. O sistema responde 403, "Este setor não é seu.". Se o filtro for inválido (estado desconhecido, data inicial depois da final, busca com mais de 100 caracteres), o sistema responde 400 com a regra violada.<br>E4 (passo 5): O chamado não existe, ou o usuário não é parte dele, por exemplo porque ele saiu dos setores do usuário depois de um encaminhamento ou de uma subida. O sistema responde 404, "Chamado não encontrado." (BR-A5, BR-A9).<br>E5 (passo 6): O Líder pede um anexo da conversa. O sistema responde 404, "Anexo não encontrado." (BR-A10).<br>E6 (passos 2 e 5): O chamado mudou depois de a lista ou o chamado serem carregados. A consulta não grava nada e por isso não conflita: a tela se atualiza sozinha com o estado novo, e um chamado que saiu dos setores do usuário passa a dar o 404 do E4 (RNF-09). |
| Pós-condições | Nada é gravado: a consulta só lê, e nenhuma transição do Quadro 2.6 acontece. O usuário vê a lista e o chamado dentro do que o papel dele permite. Em E1, E3, E4 e E5, o que foi pedido não é mostrado. |
| Requisitos e regras relacionados | RF-403, RF-417, RF-419, RF-804, RNF-04, RNF-09, RNF-13, BR-A3, BR-A5, BR-A9, BR-A10, BR-E1, BR-G5, BR-G10, BR-H2 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.27 — Especificação do caso de uso UC-302

| Identificador | UC-302 |
|---|---|
| Nome | Assumir o chamado |
| Objetivo | Permitir que quem atende o setor passe a ser o responsável pelo chamado, inclusive quando outra pessoa já o é, e deixar a troca registrada. |
| Ator principal | Atendente, Líder |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado ao setor do chamado. O chamado está em Aberto, Em atendimento ou Aguardando aluno, e o usuário ainda não é o responsável. |
| Fluxo principal | 1. O usuário abre o chamado na fila (UC-301) e escolhe "Assumir"; a tela pede a confirmação "Assumir o chamado?".<br>2. O sistema confere se o usuário é ATENDENTE ou LIDER no chamado, se o estado permite a ação e se o usuário ainda não é o responsável (BR-A9, RF-401, Quadro 2.10).<br>3. O sistema define o usuário como responsável e registra a atribuição no histórico, com o nome do responsável anterior, se havia (RF-404, RF-417, BR-F3).<br>4. Se o chamado está em Aberto, passa a Em atendimento (F2). Em Em atendimento ou Aguardando aluno, só o responsável muda e o estado continua (BR-F3).<br>5. O sistema devolve o chamado atualizado, e as telas que têm o chamado ou a fila abertos se atualizam em tempo real (RNF-09). |
| Fluxos alternativos | A1 (passo 1): O chamado está com outro atendente. O usuário o assume mesmo assim, sem precisar da função `chamados.intervir`; o responsável anterior sai e a troca fica registrada (RF-404, BR-F3).<br>A2 (passo 1): O chamado não tem responsável e o usuário só quer responder. Ele não assume antes: responde (UC-303) e, ao responder, passa a ser o responsável (BR-G7). |
| Fluxos de exceção | E1 (passo 2): O chamado não existe ou o usuário não é parte dele. O sistema responde 404, "Chamado não encontrado." (BR-A5, BR-A9).<br>E2 (passo 2): O usuário é o próprio solicitante do chamado ou só o lê, por ter `chamados.ver_todos` sem vínculo com o setor. O sistema responde 403, "Seu papel neste chamado não permite esta ação." (BR-A6).<br>E3 (passo 2): O usuário já é o responsável. O sistema responde 409, "Você já é o responsável por este chamado."; a tela não oferece o botão nesse caso.<br>E4 (passo 2): O chamado está em Resolvido ou Fechado. O sistema responde 409, "A ação não é permitida no estado atual do chamado." (RF-401, RF-402, BR-F1, BR-F2).<br>E5 (passo 3): O chamado mudou. Outra pessoa o assumiu, ou mudou o estado dele, entre a leitura e a gravação. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."; a tela recarrega o chamado e nada é gravado (RNF-20).<br>E6 (passo 2): O usuário passou de 30 ações por minuto. O sistema responde 429 (RNF-19). |
| Pós-condições | O usuário é o responsável pelo chamado, e o histórico tem o registro da atribuição e, se o chamado estava em Aberto, o da transição para Em atendimento. Nenhum aviso sai para o aluno. Em E1 a E6, nada muda. |
| Requisitos e regras relacionados | RF-401, RF-402, RF-404, RF-417, RNF-09, RNF-13, RNF-19, RNF-20, BR-A5, BR-A6, BR-A9, BR-F1, BR-F2, BR-F3, BR-G7, F2 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.28 — Especificação do caso de uso UC-303

| Identificador | UC-303 |
|---|---|
| Nome | Responder ou registrar nota |
| Objetivo | Permitir que a equipe responda ao aluno no chamado, com anexo e com resposta pronta do setor, ou registre uma nota interna que só a equipe vê. |
| Ator principal | Atendente, Líder |
| Ator secundário | SMTP, Web Push |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado ao setor do chamado. Para a resposta pública, o chamado está em Aberto, Em atendimento ou Aguardando aluno, e o usuário é o responsável, o chamado não tem responsável ou o usuário tem a função `chamados.intervir`. Para a nota interna, o chamado não está Fechado, e o usuário não precisa ser o responsável. |
| Fluxo principal | 1. O usuário abre o chamado na fila (UC-301) e escolhe entre a resposta pública e a nota interna.<br>2. Na resposta pública, o usuário pode inserir uma resposta pronta do setor; o texto entra no campo e pode ser editado (RF-414, BR-G12).<br>3. O usuário escreve o texto, de 1 a 4000 caracteres, e, na resposta pública, pode anexar arquivos PDF, JPG ou PNG de até 10 MB cada, com o tipo conferido pelos primeiros bytes do arquivo (RF-405, RF-407, BR-G5, RNF-11). A nota interna não aceita anexo.<br>4. O sistema confere, nesta ordem: se o usuário é parte do chamado, se o papel permite a ação, se o usuário é o responsável ou pode intervir (só na resposta pública), o texto e os anexos, e o estado (BR-A9, BR-G7, RF-401, Quadro 2.10).<br>5. O sistema grava a mensagem com autor, data e hora, sem permitir edição nem exclusão, e acrescenta ao histórico um registro de resposta ou de nota e um por anexo (RF-405, RF-406, RF-417, BR-G2, BR-G3, BR-H1).<br>6. Na resposta pública, se o chamado não tem responsável, o usuário passa a ser o responsável (BR-G7); se está em Aberto, passa a Em atendimento (F2); se está em Aguardando aluno, volta a Em atendimento (regra do F3); se está em Em atendimento, o estado não muda. Na nota interna, o estado e o responsável não mudam.<br>7. Na resposta pública, o sistema coloca na fila o e-mail ao aluno e, se o envio de push está configurado, um Web Push para cada aparelho inscrito; a nota interna nunca avisa (RF-416, BR-G6). O aluno também vê a resposta no aplicativo em tempo real (RNF-09). |
| Fluxos alternativos | A1 (passo 1): O chamado está com outra pessoa e o usuário não o assumiu. A tela oferece só a nota interna e o botão "Assumir" (UC-302); com a função `chamados.intervir`, o usuário responde sem assumir, e o responsável não muda (RF-415, BR-G7).<br>A2 (passo 3): O usuário marca "Aguardando aluno" na resposta pública. Vale o UC-304.<br>A3 (passo 1): O usuário quer anotar em um chamado Resolvido. O servidor aceita a nota interna, mas não a resposta pública; a tela não mostra o formulário da equipe nesse estado (Quadro 2.10). |
| Fluxos de exceção | E1 (passo 4): O chamado não existe ou o usuário não é parte dele, por exemplo porque o chamado saiu do setor dele. O sistema responde 404, "Chamado não encontrado." (BR-A5, BR-A9).<br>E2 (passo 4): O usuário só lê o chamado, por ter `chamados.ver_todos` sem vínculo com o setor, ou é o solicitante e tenta registrar uma nota interna. O sistema responde 403, "Seu papel neste chamado não permite esta ação." (BR-A6). A resposta pública do solicitante não cai aqui: ela segue o caminho do aluno (UC-207).<br>E3 (passo 4): A resposta pública vem de quem não é o responsável, e o usuário não tem `chamados.intervir`. O sistema responde 403, "Assuma o chamado para responder." (BR-G7).<br>E4 (passo 4): O texto está vazio ou passa de 4000 caracteres. O sistema responde 400, "A mensagem deve ter de 1 a 4000 caracteres.". A nota veio com anexo: o sistema responde 400, "Nota interna não aceita anexos."<br>E5 (passo 4): Anexo recusado. Se o arquivo passa de 10 MB, o sistema responde 413, "O arquivo (nome do arquivo) passa de 10 MB."; se não é PDF, JPG nem PNG pelo conteúdo, responde 415, "O arquivo (nome do arquivo) não é PDF, JPG nem PNG.". Nada é gravado, nem os outros anexos (RNF-11).<br>E6 (passo 4): O chamado está em Fechado, ou em Resolvido na resposta pública. O sistema responde 409, "A ação não é permitida no estado atual do chamado." Os 400, 413 e 415 vêm antes do 409 (RF-402, RF-401, BR-F1, BR-F2).<br>E7 (passo 5): O chamado mudou. Quando a resposta muda o estado ou o responsável, outra pessoa pode ter alterado o chamado entre a leitura e a gravação. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."; a tela recarrega o chamado e nada é gravado. A nota interna e a resposta que não muda estado nem responsável só acrescentam registros e não conflitam (RNF-20).<br>E8 (passo 4): O usuário passou de 30 ações por minuto. O sistema responde 429 (RNF-19).<br>E9 (passo 7): O SMTP ou o serviço de Web Push falha. A resposta continua gravada, e o aluno a vê no aplicativo. O envio é refeito pela fila, com espera de 2, 4, 8 e 16 minutos entre as tentativas, até 5 tentativas; na quinta falha, o sistema desiste e registra o erro no servidor. O aparelho que o serviço de push informa como inexistente é removido (RNF-09, BR-J1).<br>E10 (passo 2): O usuário pede as respostas prontas de um setor em que não está vinculado. O sistema responde 404, "Setor não encontrado.", e nenhuma resposta pronta é oferecida (RF-414). |
| Pós-condições | A mensagem fica gravada, sem edição possível, e o histórico tem o registro do ato. O estado e o responsável ficam como no passo 6. Na resposta pública, há um e-mail na fila para o aluno. Em E1 a E8 e em E10, nada muda; em E9, a resposta continua gravada. |
| Requisitos e regras relacionados | RF-401, RF-402, RF-405, RF-406, RF-407, RF-414, RF-415, RF-416, RF-417, RNF-09, RNF-11, RNF-19, RNF-20, BR-A5, BR-A6, BR-A9, BR-F1, BR-F2, BR-G2, BR-G3, BR-G5, BR-G6, BR-G7, BR-G12, BR-H1, BR-J1, F2, F3 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.29 — Especificação do caso de uso UC-304

| Identificador | UC-304 |
|---|---|
| Nome | Aguardar o aluno |
| Objetivo | Permitir que a equipe devolva ao aluno a vez de responder, com uma resposta marcada como "aguardando", e pausar a meta de resolução enquanto espera. |
| Ator principal | Atendente, Líder |
| Ator secundário | SMTP, Web Push |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado ao setor do chamado. Ele está respondendo publicamente (UC-303, que este caso de uso estende), nas condições daquele caso de uso, a um chamado em Aberto, Em atendimento ou Aguardando aluno. |
| Fluxo principal | 1. Na resposta pública do UC-303 (passo 3), o usuário marca "Aguardando aluno". A marca só aparece na resposta pública, nunca na nota interna.<br>2. O sistema executa os passos 4 e 5 do UC-303: confere o acesso, o texto, os anexos e o estado, grava a mensagem e acrescenta o registro ao histórico (RF-405, RF-417).<br>3. O sistema passa o chamado de Aberto ou Em atendimento a Aguardando aluno (F3), guarda o instante em que a espera começou e, se não havia responsável, define o usuário como responsável (RF-401, BR-G7).<br>4. Enquanto o chamado está em Aguardando aluno, a meta de resolução fica pausada e o chamado não conta atraso (F3, BR-G10, BR-J6).<br>5. O sistema coloca na fila o e-mail ao aluno e, se o envio de push está configurado, o Web Push, como em toda resposta pública (RF-416, BR-G6).<br>6. A vez passa ao aluno. Se ele responde, o chamado volta a Em atendimento (F4, UC-207). Se não responde, o agendador o lembra depois de 3 dias (UC-602) e o passa a Resolvido depois de 7 dias, com o texto "Encerrado por falta de resposta" (F12, UC-603), nos prazos padrão do Quadro 2.11 (BR-J3). |
| Fluxos alternativos | A1 (passo 1): O usuário marca "Aguardando aluno" em um chamado que já está em Aguardando aluno. A resposta com a marca é gravada e avisa o aluno, mas o estado não muda, e os prazos de 3 e de 7 dias continuam contando desde o início da primeira espera. |
| Fluxos de exceção | E1 (passo 2): Valem as recusas do UC-303, na mesma ordem: chamado inexistente ou sem acesso, 404; papel sem a ação, 403; usuário que não é o responsável, 403, "Assuma o chamado para responder."; texto ou anexo recusado, 400, 413 ou 415. Nada é gravado.<br>E2 (passo 2): O chamado está em Resolvido ou Fechado. O sistema responde 409, "A ação não é permitida no estado atual do chamado." (RF-402, BR-F2).<br>E3 (passo 3): O chamado mudou. Quando a marca muda o estado ou o responsável, outra pessoa pode ter alterado o chamado entre a leitura e a gravação. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."; a tela recarrega o chamado e nada é gravado (RNF-20).<br>E4 (passo 5): O SMTP ou o serviço de Web Push falha. A resposta e o estado Aguardando aluno continuam gravados. O envio é refeito pela fila, até 5 tentativas, e depois disso o sistema desiste e registra o erro no servidor (RNF-09, BR-J1).<br>E5 (passo 2): O usuário passou de 30 ações por minuto. O sistema responde 429 (RNF-19). |
| Pós-condições | A resposta pública está gravada, o chamado está em Aguardando aluno com o instante da espera guardado, e há um e-mail na fila para o aluno. Em E1, E2, E3 e E5, nada muda; em E4, a resposta e o estado continuam gravados. |
| Requisitos e regras relacionados | RF-401, RF-402, RF-405, RF-416, RF-417, RNF-09, RNF-19, RNF-20, BR-F2, BR-G6, BR-G7, BR-G10, BR-J1, BR-J3, BR-J6, F3, F4, F12 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.30 — Especificação do caso de uso UC-305

| Identificador | UC-305 |
|---|---|
| Nome | Resolver o chamado |
| Objetivo | Permitir que a equipe encerre o atendimento com um texto de resolução visível ao aluno, que então tem o prazo do Quadro 2.11 para confirmar ou rejeitar. |
| Ator principal | Atendente, Líder |
| Ator secundário | SMTP, Web Push |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado ao setor do chamado. O chamado está em Aberto, Em atendimento ou Aguardando aluno, e o usuário é o responsável, o chamado não tem responsável ou o usuário tem a função `chamados.intervir`. |
| Fluxo principal | 1. O usuário abre o chamado na fila (UC-301), escreve a resolução, de 1 a 4000 caracteres, escolhe "Resolver" e confirma "Resolver o chamado?" (RF-408, BR-G9).<br>2. O sistema confere, nesta ordem: se o usuário é parte do chamado, se o papel permite resolver, se o usuário é o responsável ou pode intervir, o texto e o estado (BR-A9, BR-G7, RF-401).<br>3. O sistema grava a resolução como mensagem pública, visível ao aluno, e acrescenta o registro ao histórico (BR-G9, RF-417).<br>4. Se o chamado não tem responsável, o usuário passa a ser o responsável (BR-G7). O sistema passa o chamado a Resolvido (F5) e guarda o instante da resolução.<br>5. O sistema coloca na fila o e-mail ao aluno, com a resolução citada e o prazo para confirmar ou rejeitar (7 dias, por padrão), e, se o envio de push está configurado, o Web Push (RF-416, BR-G6).<br>6. A decisão passa ao aluno: ele confirma (F7) ou rejeita dentro do prazo (F6), como no UC-208. Sem decisão em 7 dias, por padrão, o agendador fecha o chamado (UC-604, BR-J4). |
| Fluxos alternativos | A1 (passo 1): O chamado está com outro responsável e o usuário tem `chamados.intervir`. Ele resolve sem assumir, e o responsável não muda (RF-415, BR-G7).<br>A2 (passo 1): O chamado está em Aberto e sem responsável. O usuário o resolve sem assumir antes: passa a ser o responsável, e o histórico registra a atribuição e a transição para Resolvido (F5). |
| Fluxos de exceção | E1 (passo 2): O chamado não existe ou o usuário não é parte dele. O sistema responde 404, "Chamado não encontrado." (BR-A5, BR-A9).<br>E2 (passo 2): O usuário só lê o chamado, por ter `chamados.ver_todos` sem vínculo com o setor, ou é o solicitante. O sistema responde 403, "Seu papel neste chamado não permite esta ação." (BR-A6).<br>E3 (passo 2): O chamado está com outro responsável, e o usuário não tem `chamados.intervir`. O sistema responde 403, "Assuma o chamado para resolver." (BR-G7).<br>E4 (passo 2): O texto está vazio ou passa de 4000 caracteres. O sistema responde 400, "Escreva a resolução, com até 4000 caracteres.".<br>E5 (passo 2): O chamado já está em Resolvido ou Fechado. O sistema responde 409, "A ação não é permitida no estado atual do chamado." (RF-401, RF-402, BR-F1, BR-F2).<br>E6 (passo 4): O chamado mudou. Duas pessoas resolvem ao mesmo tempo, ou outra pessoa muda o estado ou o responsável entre a leitura e a gravação. O sistema aceita uma e responde 409 à outra, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."; a tela recarrega o chamado e a segunda resolução não é gravada (RNF-20).<br>E7 (passo 2): O usuário passou de 30 ações por minuto. O sistema responde 429 (RNF-19).<br>E8 (passo 5): O SMTP ou o serviço de Web Push falha. A resolução continua gravada, e o aluno a vê no aplicativo. O envio é refeito pela fila, com espera de 2, 4, 8 e 16 minutos entre as tentativas, até 5 tentativas; na quinta falha, o sistema desiste e registra o erro no servidor (RNF-09, BR-J1). |
| Pós-condições | O chamado está em Resolvido, com a resolução gravada e o instante da resolução guardado, e há um e-mail na fila para o aluno. Em E1 a E7, nada muda; em E8, a resolução continua gravada. |
| Requisitos e regras relacionados | RF-401, RF-402, RF-408, RF-415, RF-416, RF-417, RNF-09, RNF-19, RNF-20, BR-A5, BR-A6, BR-A9, BR-F1, BR-F2, BR-G6, BR-G7, BR-G9, BR-J1, BR-J4, F5, F6, F7 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.31 — Especificação do caso de uso UC-306

| Identificador | UC-306 |
|---|---|
| Nome | Encaminhar o chamado |
| Objetivo | Permitir que o atendente passe o chamado a outro setor comum, com o motivo, quando o assunto não é do setor atual. |
| Ator principal | Atendente |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado ao setor do chamado, que é um setor comum (a liderança de semestre não encaminha). O chamado está em Aberto, Em atendimento ou Aguardando aluno. O usuário não precisa ser o responsável. |
| Fluxo principal | 1. O usuário abre o chamado na fila (UC-301), escolhe "Encaminhar", seleciona o setor de destino entre os setores comuns e ativos que não são o atual e escreve o motivo, de 1 a 4000 caracteres (RF-410, BR-G4).<br>2. O sistema confere o papel, o motivo, o destino e o estado (BR-A9, RF-401, Quadro 2.10).<br>3. O sistema grava o motivo como nota interna, que o aluno nunca vê, e registra o encaminhamento, com o setor de origem e o de destino (BR-G4, RF-417).<br>4. O sistema retira o responsável, passa o chamado a Aberto no setor de destino (F9), soma 1 ao contador de encaminhamentos e tira o chamado do fluxo: a subida manual e a subida por prazo deixam de valer para ele (RF-410, BR-G4, BR-E1).<br>5. O chamado passa a aparecer na fila do setor de destino, e o usuário perde o acesso a ele, a menos que também esteja vinculado ao destino (RF-403, BR-A5).<br>6. O aluno não recebe e-mail nem push; a mudança só aparece no aplicativo, em tempo real (BR-G6, RNF-09). |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 2): O chamado não existe ou o usuário não é parte dele, por exemplo porque o chamado já saiu do setor dele. O sistema responde 404, "Chamado não encontrado." (BR-A5, BR-A9).<br>E2 (passo 2): O usuário é o Líder do chamado, só o lê ou é o solicitante. O sistema responde 403, "Seu papel neste chamado não permite esta ação." (BR-G4, BR-A6).<br>E3 (passo 2): O motivo está vazio ou passa de 4000 caracteres. O sistema responde 400, "Explique o motivo do encaminhamento.".<br>E4 (passo 2): O destino é o setor atual, está inativo, não existe ou é de liderança de semestre. O sistema responde 400, "Escolha outro setor ativo." (BR-G4).<br>E5 (passo 2): O chamado está em Resolvido ou Fechado. O sistema responde 409, "A ação não é permitida no estado atual do chamado." (RF-401, RF-402, BR-F1, BR-F2).<br>E6 (passo 4): O chamado mudou. Outra pessoa mudou o estado, o responsável ou o setor entre a leitura e a gravação. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."; a tela recarrega o chamado e nada é gravado (RNF-20).<br>E7 (passo 2): O usuário passou de 30 ações por minuto. O sistema responde 429 (RNF-19). |
| Pós-condições | O chamado está em Aberto no setor de destino, sem responsável, com a nota do motivo, o registro do encaminhamento e o contador de encaminhamentos aumentado em 1. Em E1 a E7, nada muda. |
| Requisitos e regras relacionados | RF-401, RF-402, RF-403, RF-410, RF-417, RNF-09, RNF-19, RNF-20, BR-A5, BR-A6, BR-A9, BR-E1, BR-F1, BR-F2, BR-G4, BR-G6, F9 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.32 — Especificação do caso de uso UC-307

| Identificador | UC-307 |
|---|---|
| Nome | Subir de etapa |
| Objetivo | Permitir que a equipe leve o chamado, com motivo, à etapa seguinte do fluxo da categoria, sem contar como encaminhamento. |
| Ator principal | Atendente, Líder |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado ao setor do chamado. O chamado está em Aberto, Em atendimento ou Aguardando aluno, ainda está no fluxo e tem uma etapa seguinte que resolva um destino. O usuário não precisa ser o responsável. |
| Fluxo principal | 1. O usuário abre o chamado na fila (UC-301), escolhe "Subir", que a tela só oferece quando o caminho do chamado tem uma etapa seguinte, e escreve o motivo, de 1 a 4000 caracteres (RF-411, BR-E11).<br>2. O sistema confere o papel, o motivo e o estado (BR-A9, RF-401, Quadro 2.10).<br>3. O sistema procura, no caminho do chamado, a etapa seguinte cujo destino se resolve: um setor ativo ou a coordenação do curso da matrícula. A etapa de liderança de semestre nunca é destino de uma subida, e a etapa que não resolve um destino é pulada (BR-E8, BR-E11).<br>4. O sistema grava o motivo como nota interna, registra a subida com o setor de origem e o de destino, retira o responsável e passa o chamado a Aberto no setor da etapa (F10, RF-417).<br>5. A etapa e o instante de entrada nela passam a ser os da etapa nova, que passa a contar o prazo próprio dela (BR-E12). O contador de encaminhamentos não muda (RF-411, BR-E11).<br>6. O chamado passa a aparecer na fila do novo setor, e o usuário perde o acesso a ele, a menos que também esteja vinculado ao novo setor (BR-A5). O aluno não recebe aviso. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 2): O chamado não existe ou o usuário não é parte dele, por exemplo porque o chamado já subiu para outro setor. O sistema responde 404, "Chamado não encontrado." (BR-A5, BR-A9).<br>E2 (passo 2): O usuário só lê o chamado, por ter `chamados.ver_todos` sem vínculo com o setor, ou é o solicitante. O sistema responde 403, "Seu papel neste chamado não permite esta ação." (BR-A6).<br>E3 (passo 2): O motivo está vazio ou passa de 4000 caracteres. O sistema responde 400, "Explique o motivo, com até 4000 caracteres.".<br>E4 (passo 3): O chamado saiu do fluxo, por um encaminhamento ou uma reclassificação, está na última etapa ou não tem etapa seguinte que resolva um destino. O sistema responde 409, "O chamado não tem uma etapa seguinte que resolva." (BR-E11).<br>E5 (passo 2): O chamado está em Resolvido ou Fechado. O sistema responde 409, "A ação não é permitida no estado atual do chamado." (RF-401, RF-402, BR-F1, BR-F2).<br>E6 (passo 4): O chamado mudou. Outra pessoa mudou o estado, o responsável ou o setor entre a leitura e a gravação. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."; a tela recarrega o chamado e nada é gravado (RNF-20).<br>E7 (passo 2): O usuário passou de 30 ações por minuto. O sistema responde 429 (RNF-19). |
| Pós-condições | O chamado está em Aberto no setor da etapa seguinte, sem responsável, com a nota do motivo e o registro da subida; o contador de encaminhamentos continua como estava. Em E1 a E7, nada muda. |
| Requisitos e regras relacionados | RF-401, RF-402, RF-411, RF-417, RNF-19, RNF-20, BR-A5, BR-A6, BR-A9, BR-E8, BR-E11, BR-E12, BR-F1, BR-F2, F10 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.33 — Especificação do caso de uso UC-308

| Identificador | UC-308 |
|---|---|
| Nome | Reclassificar o chamado |
| Objetivo | Permitir que o atendente corrija a categoria do chamado sem mudar o setor, o estado nem o responsável, e preservar a categoria de abertura para os indicadores. |
| Ator principal | Atendente |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado ao setor do chamado, que é um setor comum (a liderança de semestre não reclassifica). O chamado está em Aberto, Em atendimento, Aguardando aluno ou Resolvido. |
| Fluxo principal | 1. O usuário abre o chamado na fila (UC-301), escolhe a nova categoria na lista de categorias ativas e salva (RF-412).<br>2. O sistema confere o papel, se a categoria existe e está ativa e se o chamado não está Fechado (BR-A9, RF-401, Quadro 2.10).<br>3. O sistema muda só a categoria do chamado e registra a reclassificação no histórico, com a categoria anterior e a nova (RF-412, RF-417, BR-E5).<br>4. O sistema mantém a categoria de abertura, que os indicadores continuam usando (RF-304, BR-E5).<br>5. O sistema tira o chamado do fluxo: a subida manual e a subida por prazo deixam de valer para ele (BR-E5).<br>6. O setor, o estado e o responsável não mudam, e nenhuma transição do Quadro 2.6 acontece. O aluno não recebe aviso. |
| Fluxos alternativos | Nenhum. |
| Fluxos de exceção | E1 (passo 2): O chamado não existe ou o usuário não é parte dele. O sistema responde 404, "Chamado não encontrado." (BR-A5, BR-A9).<br>E2 (passo 2): O usuário é o Líder do chamado, só o lê ou é o solicitante. O sistema responde 403, "Seu papel neste chamado não permite esta ação." (BR-A6).<br>E3 (passo 2): A categoria não foi informada, não existe ou está inativa. O sistema responde 400, "Escolha uma categoria ativa.".<br>E4 (passo 2): O chamado está em Fechado. O sistema responde 409, "A ação não é permitida no estado atual do chamado." (RF-401, RF-402, BR-F1, BR-F2).<br>E5 (passo 3): O chamado mudou. Outra pessoa alterou o chamado entre a leitura e a gravação. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."; a tela recarrega o chamado e nada é gravado (RNF-20).<br>E6 (passo 2): O usuário passou de 30 ações por minuto. O sistema responde 429 (RNF-19). |
| Pós-condições | O chamado tem a categoria nova, a categoria de abertura intacta, o registro da reclassificação e nenhuma etapa de fluxo. Em E1 a E6, nada muda. |
| Requisitos e regras relacionados | RF-304, RF-401, RF-402, RF-412, RF-417, RNF-19, RNF-20, BR-A5, BR-A6, BR-A9, BR-E5, BR-F1, BR-F2 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.34 — Especificação do caso de uso UC-309

| Identificador | UC-309 |
|---|---|
| Nome | Marcar como duplicado |
| Objetivo | Permitir que o atendente feche um chamado que repete outro pedido do mesmo aluno, apontando o original, e tirar o duplicado dos indicadores. |
| Ator principal | Atendente |
| Ator secundário | SMTP, Web Push |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado ao setor do chamado, que é um setor comum (a liderança de semestre não marca duplicado). O chamado está em Aberto, Em atendimento ou Aguardando aluno, e o usuário é o responsável, o chamado não tem responsável ou o usuário tem a função `chamados.intervir`. |
| Fluxo principal | 1. O usuário abre o chamado na fila (UC-301), informa o número de outro chamado do mesmo aluno, no formato ESC-NNNNNN, e marca como duplicado (RF-413).<br>2. O sistema confere, nesta ordem: se o usuário é parte do chamado, o papel, se o usuário é o responsável ou pode intervir, o número informado e o estado. O número tem de ser de outro chamado da instituição, aberto pelo mesmo aluno (BR-A9, BR-G7, BR-G8, RF-401).<br>3. O sistema grava a mensagem pública "Este pedido continua em ESC-NNNNNN." e guarda o número do original (BR-G8).<br>4. O sistema fecha o chamado com o motivo "duplicado" (F11, BR-F4); o responsável continua o mesmo.<br>5. O chamado deixa de contar em todos os indicadores (BR-I2).<br>6. O sistema coloca na fila o e-mail ao aluno e, se o envio de push está configurado, o Web Push (RF-416, BR-G6). |
| Fluxos alternativos | A1 (passo 1): O chamado está com outro responsável e o usuário tem `chamados.intervir`. Ele marca sem assumir, e o responsável não muda (RF-415, BR-G7). |
| Fluxos de exceção | E1 (passo 2): O chamado não existe ou o usuário não é parte dele. O sistema responde 404, "Chamado não encontrado." (BR-A5, BR-A9).<br>E2 (passo 2): O usuário é o Líder do chamado, só o lê ou é o solicitante. O sistema responde 403, "Seu papel neste chamado não permite esta ação." (BR-A6).<br>E3 (passo 2): O chamado está com outro responsável, e o usuário não tem `chamados.intervir`. O sistema responde 403, "Assuma o chamado para resolver."; a mensagem diz "resolver" também para o duplicado (BR-G7).<br>E4 (passo 2): O número está vazio, é o do próprio chamado, não existe ou é de chamado de outro aluno. O sistema responde 400, "Informe outro chamado do mesmo aluno." (BR-G8).<br>E5 (passo 2): O chamado está em Resolvido ou Fechado. O sistema responde 409, "A ação não é permitida no estado atual do chamado." (RF-401, RF-402, BR-F1, BR-F2).<br>E6 (passo 4): O chamado mudou. Outra pessoa mudou o estado ou o responsável entre a leitura e a gravação. O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."; a tela recarrega o chamado e nada é gravado (RNF-20).<br>E7 (passo 2): O usuário passou de 30 ações por minuto. O sistema responde 429 (RNF-19).<br>E8 (passo 6): O SMTP ou o serviço de Web Push falha. O fechamento continua gravado, e o aluno vê a mensagem no aplicativo. O envio é refeito pela fila, com espera de 2, 4, 8 e 16 minutos entre as tentativas, até 5 tentativas; na quinta falha, o sistema desiste e registra o erro no servidor (RNF-09, BR-J1). |
| Pós-condições | O chamado está em Fechado com o motivo "duplicado", com a mensagem gravada, o número do original guardado e fora dos indicadores, e há um e-mail na fila para o aluno. Em E1 a E7, nada muda; em E8, o fechamento continua gravado. |
| Requisitos e regras relacionados | RF-401, RF-402, RF-413, RF-415, RF-416, RF-417, RNF-09, RNF-19, RNF-20, BR-A5, BR-A6, BR-A9, BR-F1, BR-F2, BR-F4, BR-G6, BR-G7, BR-G8, BR-I2, BR-J1, F11 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.35 — Especificação do caso de uso UC-310

| Identificador | UC-310 |
|---|---|
| Nome | Criar artigo a partir do chamado |
| Objetivo | Permitir que quem atendeu o chamado transforme a resposta em um rascunho de artigo da base de conhecimento, sem dado pessoal, para o gestor revisar e ativar. |
| Ator principal | Atendente, Líder |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `fila.atender` e está vinculado ao setor do chamado. O chamado está em Resolvido ou Fechado e ainda não originou um artigo (BR-C10). O solicitante do chamado e o gestor sem vínculo com o setor não podem criar o artigo. |
| Fluxo principal | 1. O usuário abre um chamado Resolvido ou Fechado na fila (UC-301) e escolhe "Criar artigo a partir desta resposta", que a tela só oferece enquanto o chamado não originou artigo (RF-607).<br>2. A tela abre o formulário com a última resposta pública da equipe no campo da resposta e o aviso "Remova nomes, CPF e matrícula antes de salvar".<br>3. O usuário informa o título, com até 200 caracteres, ao menos uma pergunta relacionada, a resposta, com até 8000 caracteres, e, se quiser, links que começam com https:// ou http:// (RF-601, BR-C1, BR-C11).<br>4. O sistema confere, nesta ordem: o acesso do usuário ao chamado, os campos, se há CPF no título, nas perguntas ou na resposta, o estado do chamado e se o chamado já originou um artigo (RNF-04, BR-C10).<br>5. O sistema cria o artigo em rascunho, com a versão 1, na categoria que o chamado tem agora, ligado ao chamado e com validade de 12 meses a contar de hoje (BR-C2, BR-C10, BR-J5).<br>6. A tela avisa que o rascunho foi criado e que o gestor precisa ativá-lo antes de o assistente usá-lo (UC-402), e o chamado passa a mostrar que já originou um artigo. |
| Fluxos alternativos | A1 (passo 3): O usuário fecha o formulário sem salvar. Nada é criado. |
| Fluxos de exceção | E1 (passo 4): O chamado não existe, ou o usuário não é o solicitante, não tem vínculo com o setor e não tem `chamados.ver_todos`. O sistema responde 404, "Chamado não encontrado.".<br>E2 (passo 4): O usuário é o solicitante do chamado, ou tem `chamados.ver_todos` sem vínculo com o setor. O sistema responde 403, "Só a equipe do setor do chamado cria artigo a partir dele." (RNF-13, BR-A6, BR-C10).<br>E3 (passo 4): Um campo é recusado. Título vazio ou acima de 200 caracteres: "Informe o título, com até 200 caracteres."; nenhuma pergunta: "Informe ao menos uma pergunta relacionada."; resposta vazia ou acima de 8000 caracteres: "Informe a resposta, com até 8000 caracteres."; link que não é http nem https: "Todo link deve começar com https:// ou http://."; link para arquivo hospedado fora, como o Drive, recusado pelo BR-C11. O sistema responde 400 com a regra violada.<br>E4 (passo 4): O título, uma pergunta ou a resposta traz um CPF válido, com ou sem pontuação. O sistema responde 400, "Remova o CPF do texto antes de salvar." (RNF-04, BR-C10).<br>E5 (passo 4): O chamado está em Aberto, Em atendimento ou Aguardando aluno. O sistema responde 409, "O chamado ainda não foi resolvido.".<br>E6 (passo 4): O chamado já originou um artigo, ou outra pessoa o criou ao mesmo tempo. Só um artigo é gravado, e o sistema responde 409 ao outro pedido, "Este chamado já originou o artigo “(título do artigo)”." (BR-C10). |
| Pós-condições | Existe um artigo em rascunho ligado ao chamado, com uma versão, a categoria atual do chamado e validade de 12 meses; o chamado em si não muda, e nenhuma transição do Quadro 2.6 acontece. Em E1 a E6, nenhum artigo é criado. |
| Requisitos e regras relacionados | RF-601, RF-607, RNF-04, RNF-13, BR-A6, BR-C1, BR-C2, BR-C10, BR-C11, BR-J5 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.36 — Especificação do caso de uso UC-401

| Identificador | UC-401 |
|---|---|
| Nome | Cadastrar e editar artigo |
| Objetivo | Permitir que o gestor mantenha os artigos que o assistente usa como fonte das respostas, guardando uma versão nova a cada edição e sem apagar as anteriores. |
| Ator principal | Gestor |
| Ator secundário | Provedor de IA |
| Pré-condições | O usuário tem a função `conhecimento.gerenciar` (BR-C3). Existe ao menos uma categoria cadastrada (UC-505). Para editar, o artigo já existe, em qualquer situação. |
| Fluxo principal | 1. O gestor abre "Artigos" e escolhe "Novo artigo".<br>2. Ele informa o título (até 200 caracteres), ao menos uma pergunta relacionada, uma categoria, a resposta (até 8000 caracteres) e, se quiser, links (BR-C1, BR-C4).<br>3. O sistema confere os campos e cada link, e recusa link de arquivo hospedado fora do Esclari (BR-C11).<br>4. O sistema grava o artigo como rascunho, com a versão 1 e a validade de hoje mais o prazo "Validade do conhecimento" (12 meses por padrão, Quadro 2.11) (BR-C2, BR-C7, BR-J5).<br>5. O rascunho não é indexado e não entra na busca do assistente; isso só acontece quando o artigo é ativado (UC-402). |
| Fluxos alternativos | A1 (passo 1): O gestor edita um artigo existente. Salvar cria a versão seguinte, com todos os campos do artigo, e a validade recomeça a contar de hoje; as versões anteriores continuam guardadas e a situação do artigo não muda (RF-603, BR-C5, BR-C8). Se o artigo está ativo, o sistema guarda o texto da versão nova (título, perguntas e resposta) para indexação. Como o assistente só busca na versão mais recente, o artigo some da busca até essa indexação terminar (RF-202).<br>A2 (passo 2): O gestor anexa um PDF. O sistema cadastra o PDF como documento (UC-404), com o título e a categoria do artigo, e o artigo guarda a referência entre os links; só vale referência a documento ativo.<br>A3 (passo 2): O gestor informa as datas "Válido de" e "Válido até", opcionais. Fora desse período o assistente não usa o artigo. |
| Fluxos de exceção | E1 (passo 3): Título vazio ou com mais de 200 caracteres, nenhuma pergunta, categoria inexistente, resposta vazia ou com mais de 8000 caracteres, ou "Válido de" depois de "Válido até". O sistema recusa o pedido e diz qual campo corrigir, por exemplo "Informe o título, com até 200 caracteres." ou "Informe ao menos uma pergunta relacionada."<br>E2 (passo 3): Link que não começa com http:// nem https://. O sistema recusa com "Todo link deve começar com https:// ou http://."<br>E3 (passo 3): Link de arquivo hospedado fora do Esclari (Drive, Dropbox, OneDrive e semelhantes, ou endereço com extensão de arquivo). O sistema recusa com "Arquivo hospedado fora do Esclari não é aceito: ENDEREÇO. Anexe o PDF com "Anexar PDF"." (BR-C11), com o endereço do link no lugar de ENDEREÇO. Referência a PDF que não existe ou não está ativo: "O PDF anexado não existe mais. Remova-o e anexe de novo."<br>E4 (A1): O artigo não existe. O sistema responde 404, "Artigo não encontrado."<br>E5 (A1): O provedor de IA falha ao gerar o vetor do trecho (erro, resposta fora do formato, mais de 20 segundos sem resposta, ou chave de IA da instituição ilegível). O agendador, que roda a cada 60 segundos, tenta de novo com espera de 2, 4, 8 e 16 minutos entre as tentativas, até 5 tentativas no total, e registra cada falha no log do servidor (BR-J1, RNF-22). O sistema não troca de provedor sozinho. Enquanto tenta, a lista mostra "Indexando"; depois da quinta falha mostra "Falhou" e o sistema desiste. O artigo continua salvo e ativo, mas o assistente não o encontra, porque só busca trechos que têm vetor e só na versão mais recente, inclusive quando a versão anterior já estava indexada. O sistema não avisa ninguém por e-mail e não tem botão de nova tentativa: o gestor grava uma versão nova (A1), que cria um trecho novo com as tentativas zeradas.<br>E6 (qualquer passo): O tipo do usuário deixou de ter a função `conhecimento.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." |
| Pós-condições | Ao criar, existe um artigo em rascunho com a versão 1. Ao editar, existe uma versão nova e as anteriores continuam guardadas; se o artigo está ativo, há um trecho novo à espera de indexação. Em E1 a E4 e E6, nada muda; em E5, o artigo fica salvo e sem uso pelo assistente. |
| Requisitos e regras relacionados | RF-202, RF-601, RF-603, RNF-22, BR-C1, BR-C2, BR-C3, BR-C4, BR-C5, BR-C7, BR-C8, BR-C11, BR-J1, BR-J5 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.37 — Especificação do caso de uso UC-402

| Identificador | UC-402 |
|---|---|
| Nome | Ativar e arquivar artigo |
| Objetivo | Permitir que o gestor ponha um artigo na base do assistente, tire-o de lá e o devolva depois, sem perder as versões. |
| Ator principal | Gestor |
| Ator secundário | Provedor de IA |
| Pré-condições | O usuário tem a função `conhecimento.gerenciar` (BR-C3). O artigo existe. Para ativar, ele está em rascunho ou arquivado; para arquivar, está em rascunho ou ativo. |
| Fluxo principal | 1. O gestor abre "Artigos" e escolhe "Ativar" em um artigo em rascunho.<br>2. O sistema pede a confirmação: "O assistente passa a usar este artigo nas respostas aos alunos."<br>3. O sistema muda a situação do artigo para ativo (BR-C2).<br>4. Se a versão atual ainda não tem trecho para a busca, o sistema guarda o texto dela (título, perguntas e resposta) para indexação.<br>5. O agendador, a cada 60 segundos, pede ao provedor de IA o vetor do trecho e o grava; a lista mostra "Indexando" e depois "Indexado" (BR-J1).<br>6. Com o trecho indexado, e com o artigo dentro da validade (BR-C7) e do período "Válido de" e "Válido até", se houver, o assistente passa a encontrá-lo (RF-202, BR-B2). |
| Fluxos alternativos | A1 (passo 1): O gestor escolhe "Arquivar" em um artigo em rascunho ou ativo. Depois da confirmação ("sai da base do assistente"), o sistema muda a situação para arquivado; o assistente deixa de usá-lo, as versões continuam guardadas e as conversas que já o citaram mantêm a resposta e as fontes como estavam (BR-C2, BR-B8).<br>A2 (passo 1): O gestor escolhe "Ativar" em um artigo arquivado. O fluxo é o principal, mas a validade não é renovada: se já venceu, o artigo fica ativo e o assistente não o usa até a renovação (UC-403, BR-C7). |
| Fluxos de exceção | E1 (passo 3 e A1): O artigo não existe. O sistema responde 404, "Artigo não encontrado."<br>E2 (passo 3): O artigo já está ativo, por exemplo porque outro gestor o ativou antes. O sistema responde 409, "O artigo já está ativo."<br>E3 (A1): O artigo já está arquivado. O sistema responde 409, "O artigo já está arquivado."<br>E4 (passos 5 e 6): O provedor de IA falha ao gerar o vetor do trecho (erro, resposta fora do formato, mais de 20 segundos sem resposta, ou chave de IA ilegível). O agendador tenta de novo com espera de 2, 4, 8 e 16 minutos, até 5 tentativas no total, e registra cada falha no log do servidor (BR-J1, RNF-22). O sistema não troca de provedor sozinho. A lista mostra "Indexando" e, depois da quinta falha, "Falhou". O artigo continua ativo, mas o assistente não o encontra, e o sistema não avisa ninguém por e-mail. Ativar de novo não repete a tentativa, porque o trecho da versão atual já existe; para tentar outra vez, o gestor grava uma versão nova (UC-401, A1) e, se o artigo estiver arquivado, o ativa em seguida.<br>E5 (qualquer passo): O tipo do usuário deixou de ter a função `conhecimento.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." |
| Pós-condições | Após ativar, o artigo está ativo e a versão atual tem um trecho à espera de indexação ou já indexado. Após arquivar, o artigo está arquivado e o assistente não o usa. As versões e a validade não mudam. Em E1 a E3 e E5, nada muda; em E4, o artigo continua ativo e sem uso pelo assistente. |
| Requisitos e regras relacionados | RF-202, RF-602, RNF-22, BR-B2, BR-B8, BR-C2, BR-C3, BR-C7, BR-J1 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.38 — Especificação do caso de uso UC-403

| Identificador | UC-403 |
|---|---|
| Nome | Renovar a validade |
| Objetivo | Permitir que o gestor confirme que um artigo ou um documento continua certo e estenda a validade dele, sem criar versão nova. |
| Ator principal | Gestor |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `conhecimento.gerenciar` (BR-C3). O item existe: um artigo em rascunho ou ativo, ou um documento ativo. Item arquivado não se renova. |
| Fluxo principal | 1. O gestor abre "Artigos" ou "Documentos". A tela mostra a validade de cada item, "Vence em dd/mm/aaaa", "Vence em N dias" (até 30 dias) ou "Vencido em dd/mm/aaaa", e oferece "Renovar" aos que vencem em até 30 dias ou já venceram (BR-C7). O gestor também chega a essa lista pelo e-mail de aviso (UC-607).<br>2. Ele escolhe "Renovar" no item.<br>3. O sistema calcula a nova validade: a data de hoje, no fuso da instituição, mais o prazo "Validade do conhecimento", 12 meses por padrão e de 1 a 60 meses (Quadro 2.11, BR-J5).<br>4. O sistema grava a nova data. Não cria versão e não muda o conteúdo, a situação nem o período "Válido de" e "Válido até" do artigo (RF-605, BR-C8). Se o item já tinha vencido, o assistente volta a usá-lo, porque o item vencido continua ativo e só deixa de ser usado (BR-C7).<br>5. A tela mostra "Renovado até dd/mm/aaaa". |
| Fluxos alternativos | A1 (passo 2): O conteúdo mudou e renovar não basta. O gestor edita o artigo (UC-401) ou envia uma versão nova do documento (UC-404); a versão nova também recomeça a validade (BR-C8). |
| Fluxos de exceção | E1 (passo 3): O item está arquivado. O sistema responde 409, "Item arquivado não pode ser renovado.", e não muda nada.<br>E2 (passo 3): O artigo ou o documento não existe. O sistema responde 404, "Artigo não encontrado." ou "Documento não encontrado."<br>E3 (qualquer passo): O tipo do usuário deixou de ter a função `conhecimento.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." |
| Pós-condições | A validade do item passa a ser a data de hoje mais o prazo; a versão, o conteúdo e a situação continuam os mesmos. Em E1 a E3, nada muda. |
| Requisitos e regras relacionados | RF-605, BR-C3, BR-C7, BR-C8, BR-J5 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.39 — Especificação do caso de uso UC-404

| Identificador | UC-404 |
|---|---|
| Nome | Cadastrar documento PDF |
| Objetivo | Permitir que o gestor ponha na base do assistente PDFs da instituição, como regulamentos, calendários e editais, com versões e sem perder as anteriores. |
| Ator principal | Gestor |
| Ator secundário | Provedor de IA |
| Pré-condições | O usuário tem a função `conhecimento.gerenciar` (BR-C3). Existe ao menos uma categoria ativa (UC-505). Para enviar uma versão nova ou arquivar, o documento existe e está ativo. |
| Fluxo principal | 1. O gestor abre "Documentos" e escolhe "Novo documento".<br>2. Ele informa o título (até 200 caracteres), escolhe a categoria e seleciona o arquivo PDF.<br>3. O sistema confere o tamanho (até 20 MB), o tipo pelos primeiros bytes do arquivo (RNF-11) e se o PDF tem texto (BR-C6).<br>4. O sistema guarda o arquivo na pasta da instituição (RNF-21), divide o texto em trechos de até 1500 caracteres, com 200 caracteres de sobreposição, e grava o documento ativo, com a versão 1, o número de páginas e a validade de hoje mais o prazo "Validade do conhecimento" (12 meses por padrão, Quadro 2.11) (BR-C6, BR-C7, BR-J5).<br>5. O agendador, a cada 60 segundos, pede ao provedor de IA o vetor de cada trecho e o grava; a lista mostra "Indexando" e depois "Indexado" (BR-J1).<br>6. Com os trechos indexados e o documento dentro da validade, o assistente passa a encontrá-lo (RF-202, BR-B2). |
| Fluxos alternativos | A1 (passo 1): O gestor escolhe "Nova versão" em um documento ativo e envia só o arquivo. As conferências do passo 3 valem de novo; o título e a categoria não mudam. A versão nova substitui a atual na busca, as anteriores continuam guardadas e a validade recomeça (BR-C8). Enquanto os trechos novos não são indexados, o assistente não encontra o documento.<br>A2 (passo 1): O gestor escolhe "Arquivar" em um documento ativo. Depois da confirmação, o documento sai da base do assistente. O arquivado não volta a ativo (BR-C6); para usar o PDF de novo, o gestor cadastra outro documento.<br>A3 (passo 2): O gestor anexa o PDF pelo editor de um artigo (UC-401). O cadastro é o mesmo, com o título e a categoria do artigo. |
| Fluxos de exceção | E1 (passo 2): Título vazio ou com mais de 200 caracteres, categoria ausente ou inativa, ou nenhum arquivo. O sistema recusa com "Informe o título, com até 200 caracteres.", "Escolha uma categoria ativa." ou "Envie o PDF no campo arquivo."<br>E2 (passo 3): O arquivo passa de 20 MB. O sistema responde 413, "O PDF passa de 20 MB."<br>E3 (passo 3): O conteúdo do arquivo não é PDF, mesmo que o nome termine em .pdf. O sistema responde 415, "O arquivo não é PDF." (RNF-11).<br>E4 (passo 3): O PDF não pode ser lido ou não tem texto que o sistema consiga extrair, como o PDF digitalizado. O sistema responde 400, "Não foi possível ler o PDF." ou "O PDF não tem texto. Exporte o documento com texto, não digitalizado."<br>E5 (passo 4): O armazenamento de arquivos está indisponível. O sistema responde 503, "Armazenamento de arquivos indisponível.", e não grava o documento.<br>E6 (A1 e A2): O documento não existe, está arquivado (para a versão nova) ou já está arquivado (para arquivar). O sistema responde 404, "Documento não encontrado.", ou 409, "O documento está arquivado." ou "O documento já está arquivado."<br>E7 (passos 5 e 6): O provedor de IA falha ao gerar o vetor de um lote de trechos (erro, resposta fora do formato, mais de 20 segundos sem resposta, ou chave de IA ilegível). O agendador tenta de novo com espera de 2, 4, 8 e 16 minutos, até 5 tentativas no total, e registra cada falha no log do servidor (BR-J1, RNF-22). O sistema não troca de provedor sozinho. A lista mostra "Indexando" e, depois da quinta falha, "Falhou". O documento continua ativo, mas o assistente só encontra os trechos que já têm vetor, e o sistema não avisa ninguém por e-mail. Para tentar outra vez, o gestor envia uma versão nova (A1), que cria trechos novos com as tentativas zeradas.<br>E8 (qualquer passo): O tipo do usuário deixou de ter a função `conhecimento.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." |
| Pós-condições | Existe um documento ativo com a versão enviada, o arquivo guardado e os trechos à espera de indexação ou já indexados. Após arquivar, o documento não é mais usado pelo assistente, e os artigos que apontam para ele deixam de usar o link do PDF nas respostas do assistente. Em E1 a E6 e E8, nada muda; em E7, o documento fica salvo, com os trechos sem vetor fora da busca. |
| Requisitos e regras relacionados | RF-202, RF-604, RNF-11, RNF-21, RNF-22, BR-B2, BR-C3, BR-C6, BR-C7, BR-C8, BR-J1, BR-J5 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.40 — Especificação do caso de uso UC-501

| Identificador | UC-501 |
|---|---|
| Nome | Cadastrar e editar usuário |
| Objetivo | Permitir que o gestor cadastre as pessoas que usam o Esclari, sem autocadastro, defina o tipo e os setores de cada uma e redefina a verificação em duas etapas de quem perdeu o aplicativo. |
| Ator principal | Gestor |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `usuarios.gerenciar`. O tipo do próprio gestor tem todas as funções do tipo que ele vai atribuir, exceto `assistente.usar`. Para um tipo que atende a fila, existe ao menos um setor cadastrado (UC-505). |
| Fluxo principal | 1. O gestor abre "Usuários" e escolhe "Novo usuário".<br>2. Ele informa o CPF, o nome (até 200 caracteres), o e-mail e o tipo (UC-503). Se o tipo tem `fila.atender` e não é o Gestor, escolhe também um ou mais setores (BR-A3).<br>3. Se quiser, informa uma senha temporária de 8 a 128 caracteres.<br>4. O sistema confere os dados e se o CPF e o e-mail já pertencem a outro usuário da instituição (BR-A1, BR-A2).<br>5. O sistema grava o usuário ativo, com o tipo e, se o tipo tem `fila.atender`, com os setores (BR-A8, RNF-16). O sistema não envia e-mail neste passo.<br>6. Sem senha temporária, o usuário cria a senha por "Primeiro acesso", com o link enviado ao e-mail cadastrado (UC-102, RNF-12). Com senha temporária, entra com ela (UC-101) e só consegue usar a tela de troca de senha até trocá-la (UC-104, RF-104). |
| Fluxos alternativos | A1 (passo 1): O gestor escolhe "Editar" em um usuário ativo, depois de buscar por nome, CPF ou e-mail, ou de filtrar por tipo. Ele muda CPF, nome, e-mail, tipo e setores; informar uma senha temporária troca a senha do usuário e obriga a troca. O tipo e os setores novos valem a partir da requisição seguinte do usuário (RNF-13).<br>A2 (passo 1): O usuário ativou a verificação em duas etapas e perdeu o aplicativo e os códigos de recuperação. O gestor escolhe "Redefinir verificação em 2 etapas", que só aparece para quem a tem ativa, e confirma. O sistema apaga o segredo e os códigos de recuperação do usuário e encerra as sessões abertas dele; o usuário entra só com a senha até ativar a verificação de novo (UC-103, RF-103, RNF-15). |
| Fluxos de exceção | E1 (passo 4): CPF inválido, nome vazio ou com mais de 200 caracteres, e-mail inválido, ou tipo ausente ou inexistente. O sistema recusa e diz qual campo corrigir: "CPF inválido.", "Informe o nome.", "E-mail inválido." ou "Escolha o tipo do usuário."<br>E2 (passo 4): Tipo que atende a fila sem setor, setor inexistente, ou senha temporária fora de 8 a 128 caracteres. O sistema recusa com "Escolha ao menos um setor para quem atende a fila.", "Setor inexistente." ou "A senha temporária deve ter de 8 a 128 caracteres."<br>E3 (passo 4): O CPF ou o e-mail já pertence a outro usuário da instituição, mesmo desativado. O sistema responde 409, "Já existe um usuário com este CPF na instituição." ou "Já existe um usuário com este e-mail na instituição."<br>E4 (passo 4): O tipo do gestor não tem alguma função do tipo atribuído ou do tipo atual do usuário. O sistema responde 403, "Você não pode atribuir ou retirar um tipo com funções que o seu tipo não tem."<br>E5 (A1): O gestor muda o próprio tipo, ou tira o tipo Gestor do último gestor ativo. O sistema responde 409, "Você não pode mudar o próprio tipo. Peça a outro gestor." ou "A instituição precisa de ao menos um gestor ativo."<br>E6 (A1 e A2): O usuário não existe na instituição. O sistema responde 404, "Item não encontrado."<br>E7 (A2): O usuário não usa a verificação em duas etapas. O sistema responde 409, "Este usuário não usa a verificação em 2 etapas."<br>E8 (qualquer passo): O tipo do usuário deixou de ter a função `usuarios.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." |
| Pós-condições | Ao cadastrar, existe um usuário ativo, com tipo e setores, sem acesso até que ele crie a senha (UC-102) ou entre com a senha temporária. Ao editar, os dados novos substituem os antigos. Em A2, o usuário não tem segredo nem códigos de recuperação, e as sessões dele caíram. Em E1 a E8, nada muda. |
| Requisitos e regras relacionados | RF-103, RF-104, RF-701, RNF-12, RNF-13, RNF-15, RNF-16, BR-A1, BR-A2, BR-A3, BR-A8 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.41 — Especificação do caso de uso UC-502

| Identificador | UC-502 |
|---|---|
| Nome | Desativar usuário |
| Objetivo | Permitir que o gestor tire o acesso de uma pessoa sem apagar o histórico dela, e devolver à fila os chamados que ela atendia. |
| Ator principal | Gestor |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `usuarios.gerenciar`. A pessoa a desativar é outro usuário da instituição e não é o último gestor ativo. |
| Fluxo principal | 1. O gestor abre "Usuários", localiza a pessoa e escolhe "Desativar". A tela não oferece essa ação para a própria conta.<br>2. O sistema pede a confirmação: a pessoa perde o acesso na requisição seguinte, o histórico fica guardado e os chamados em que ela era responsável voltam para a fila do setor.<br>3. O sistema confere que a pessoa existe, não é o próprio gestor e não é o último gestor ativo.<br>4. O sistema marca o usuário como desativado. A sessão aberta dele cai na requisição seguinte e ele não consegue entrar de novo (UC-101) (BR-A7, RNF-14).<br>5. Para cada chamado não fechado em que ele é o responsável, o sistema tira o responsável e registra no histórico, em nome do gestor, a atribuição com o detalhe "Responsável desativado" (RF-417, BR-H1). Chamado Em atendimento ou Aguardando aluno volta a Aberto, no mesmo setor (F13); chamado Aberto ou Resolvido só perde o responsável e continua no mesmo estado.<br>6. O sistema grava tudo de uma vez. O aluno dos chamados não recebe aviso. |
| Fluxos alternativos | A1 (passo 1): O gestor busca a pessoa por nome, CPF ou e-mail, ou filtra por tipo, antes de escolher "Desativar". |
| Fluxos de exceção | E1 (passo 3): O usuário não existe na instituição. O sistema responde 404, "Item não encontrado."<br>E2 (passo 3): O gestor tenta desativar a própria conta. O sistema responde 409, "Você não pode desativar a própria conta."<br>E3 (passo 3): A pessoa é o último gestor ativo. O sistema responde 409, "A instituição precisa de ao menos um gestor ativo."<br>E4 (passo 6): Outra pessoa alterou um dos chamados no mesmo instante (RNF-20). O sistema responde 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo.", e não grava nada: o usuário continua ativo e o gestor repete a ação.<br>E5 (qualquer passo): O tipo do usuário deixou de ter a função `usuarios.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." |
| Pós-condições | O usuário está desativado; as conversas, os chamados, as mensagens e o histórico dele continuam intactos e atribuídos a ele, e o CPF e o e-mail seguem reservados a ele. Os chamados não fechados que ele atendia estão sem responsável. A reativação não é uma ação do gestor. Em E1 a E5, nada muda. |
| Requisitos e regras relacionados | RF-417, RF-704, RNF-14, RNF-20, BR-A7, BR-H1, F13 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.42 — Especificação do caso de uso UC-503

| Identificador | UC-503 |
|---|---|
| Nome | Gerenciar tipos de usuário |
| Objetivo | Permitir que o gestor crie, edite e apague tipos de usuário e escolha as funções de cada um, entre as 13 do Quadro 2.9. |
| Ator principal | Gestor |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `tipos.gerenciar`. Para marcar uma função, o tipo do próprio gestor também a tem, exceto `assistente.usar`. |
| Fluxo principal | 1. O gestor abre "Tipos de usuário". A tela lista cada tipo com o número de usuários e as funções; Aluno, Gestor e Atendente aparecem como tipos de sistema (BR-A2).<br>2. Ele escolhe "Novo tipo".<br>3. Informa o nome (de 1 a 60 caracteres) e marca as funções do tipo, entre as 13 do Quadro 2.9 (RF-702).<br>4. O sistema confere o nome, se as funções são do Quadro 2.9, se o tipo do gestor tem as funções marcadas, se a instituição ainda não chegou a 30 tipos e se o nome é novo, sem diferenciar maiúsculas de minúsculas (BR-A2).<br>5. O sistema grava o tipo. Nenhum usuário passa a tê-lo até o gestor atribuí-lo (UC-501). |
| Fluxos alternativos | A1 (passo 1): O gestor edita um tipo. Em um tipo criado por ele, muda o nome e as funções; no Atendente, muda só as funções, e o nome fica fixo. As funções novas valem para os usuários do tipo a partir da requisição seguinte deles (RNF-13). Os tipos Aluno e Gestor não mudam.<br>A2 (passo 1): O gestor apaga um tipo criado por ele que nenhum usuário usa. Depois da confirmação, o sistema remove o tipo. |
| Fluxos de exceção | E1 (passo 4): Nome vazio ou com mais de 60 caracteres, ou função fora do Quadro 2.9. O sistema recusa com "Informe o nome do tipo, com até 60 caracteres." ou "Escolha só funções da lista."<br>E2 (passo 4): O tipo do gestor não tem alguma função marcada. O sistema responde 403, "Você não pode atribuir ou retirar um tipo com funções que o seu tipo não tem."<br>E3 (passo 4): A instituição já tem 30 tipos, ou já existe um tipo com esse nome. O sistema responde 409, "A instituição já tem 30 tipos de usuário." ou "Já existe um tipo com este nome."<br>E4 (A1 e A2): O tipo é de sistema e o pedido o altera (Aluno, Gestor ou o nome do Atendente) ou o apaga (qualquer um dos três). O sistema responde 409, "Este tipo é de sistema e não pode ser alterado." ou "Este tipo é de sistema e não pode ser apagado."<br>E5 (A2): Há usuários com o tipo, ou ele foi atribuído a um usuário no instante da exclusão. O sistema responde 409, "N usuário(s) usam este tipo." (com o número no lugar do N) ou "Este tipo acabou de ser atribuído a um usuário e não pode ser apagado."<br>E6 (A1 e A2): O tipo não existe. O sistema responde 404, "Item não encontrado."<br>E7 (qualquer passo): O tipo do usuário deixou de ter a função `tipos.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." |
| Pós-condições | O tipo existe com as funções marcadas, foi alterado ou foi removido. Cada usuário continua com um único tipo (BR-A8). Em E1 a E7, nada muda. |
| Requisitos e regras relacionados | RF-702, RNF-13, RNF-16, BR-A2, BR-A8 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.43 — Especificação do caso de uso UC-504

| Identificador | UC-504 |
|---|---|
| Nome | Importar matrículas |
| Objetivo | Permitir que o gestor cadastre alunos e matrículas de uma só vez por um arquivo CSV, de modo que, se qualquer linha tiver erro, nada seja gravado. |
| Ator principal | Gestor |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `matriculas.importar`. Os cursos citados no arquivo já estão cadastrados (UC-505). |
| Fluxo principal | 1. O gestor abre "Matrículas" e baixa o modelo do arquivo, que traz o cabeçalho de 9 colunas.<br>2. Ele preenche uma linha por matrícula, em CSV UTF-8 separado por ponto e vírgula, com o cabeçalho `cpf;nome;email;matricula;curso;semestre;situacao` (7 colunas) ou `cpf;nome;email;matricula;curso;semestre;situacao;turno;modalidade` (9 colunas).<br>3. Seleciona o arquivo e escolhe "Importar". A tela avisa que os dados de alunos e matrículas que já existem serão substituídos pelos do arquivo, e o gestor confirma.<br>4. O sistema confere o cabeçalho e cada linha: o número de campos; o CPF válido, com ou sem pontuação; o nome de até 200 caracteres; o e-mail válido e não usado por outro CPF; a matrícula de até 20 caracteres e não ligada a outro CPF; o curso, com o nome exato de um curso cadastrado; o semestre, de 1 a 12; a situação ATIVA ou INATIVA; e, no arquivo de 9 colunas, o turno (MATUTINO, VESPERTINO, NOTURNO ou INTEGRAL) e a modalidade (PRESENCIAL, SEMIPRESENCIAL ou EAD), que podem ficar vazios (BR-A11).<br>5. Se nenhuma linha tem erro, o sistema grava tudo de uma vez: cria um usuário do tipo Aluno, sem senha, para cada CPF novo; atualiza o nome e o e-mail de quem já existe; cria a matrícula nova; e atualiza o curso, o semestre e a situação da matrícula cujo número já existe. No arquivo de 9 colunas, grava também o turno e a modalidade (BR-A1, BR-A3).<br>6. O sistema informa quantas matrículas foram criadas e quantas foram atualizadas. O aluno novo entra por "Primeiro acesso" (UC-102), com o e-mail do arquivo; o sistema não envia e-mail na importação. |
| Fluxos alternativos | A1 (passo 2): O arquivo tem 7 colunas. O sistema não grava o turno nem a modalidade: a matrícula nova fica sem eles, o que a impede de casar condição de turno no fluxo (BR-E7), e a matrícula que já existe mantém os valores que tinha.<br>A2 (passo 3): O gestor corrige o arquivo e importa de novo. O aluno é identificado pelo CPF e a matrícula pelo número, então repetir a importação não duplica nada: as linhas já gravadas contam como atualizadas. |
| Fluxos de exceção | E1 (passo 3): Nenhum arquivo foi enviado. O sistema responde 400, "Envie o arquivo CSV no campo arquivo."<br>E2 (passo 4): O cabeçalho não é nenhum dos dois modelos, ou o arquivo está vazio. O sistema responde 400, "O arquivo tem linhas inválidas; nenhuma linha foi importada.", com um erro na linha 1: "O cabeçalho deve ser cpf;nome;email;matricula;curso;semestre;situacao ou cpf;nome;email;matricula;curso;semestre;situacao;turno;modalidade." Esta resposta, com a lista de erros, vale também para E3 e E4.<br>E3 (passo 4): Uma linha tem número de campos diferente do cabeçalho. O erro é "A linha deve ter 7 campos separados por ponto e vírgula.", ou 9 campos, no arquivo de 9 colunas.<br>E4 (passo 4): Uma linha tem dados inválidos. O sistema lista todas as linhas com erro, com o número da linha (a primeira linha de dados é a 2) e todos os motivos dela, separados por ponto e vírgula: "CPF inválido", "nome vazio ou com mais de 200 caracteres", "e-mail inválido", "e-mail já usado por outro CPF na instituição", "matrícula vazia ou com mais de 20 caracteres", "matrícula já ligada a outro CPF na instituição", "curso inexistente na instituição", "semestre fora de 1 a 12", "situação deve ser ATIVA ou INATIVA", "turno deve ser MATUTINO, VESPERTINO, NOTURNO ou INTEGRAL" e "modalidade deve ser PRESENCIAL, SEMIPRESENCIAL ou EAD". Nenhuma linha é gravada, nem as válidas (BR-A11).<br>E5 (qualquer passo): O tipo do usuário deixou de ter a função `matriculas.importar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." |
| Pós-condições | Os alunos novos estão cadastrados sem senha, os existentes têm nome e e-mail atualizados, e as matrículas do arquivo existem com os dados do arquivo. Em E1 a E5, nada é gravado. |
| Requisitos e regras relacionados | RF-703, BR-A1, BR-A3, BR-A11, BR-E7 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.44 — Especificação do caso de uso UC-505

| Identificador | UC-505 |
|---|---|
| Nome | Gerenciar cadastros |
| Objetivo | Permitir que o gestor mantenha os setores, as categorias, os cursos e as respostas prontas que o atendimento usa, sem apagar o que já foi usado. |
| Ator principal | Gestor |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `cadastros.gerenciar`. Para cadastrar uma resposta pronta, o setor já existe; para cadastrar uma liderança de semestre, o curso já existe. |
| Fluxo principal | 1. O gestor abre "Cadastros" e escolhe a aba Setores, Categorias, Cursos ou Respostas prontas. A aba Fluxos é do UC-506.<br>2. Ele escolhe o botão de novo cadastro e preenche os campos. Setor: nome de até 100 caracteres e, se for liderança de semestre, o curso e o semestre, de 1 a 12 (BR-A9). Categoria: nome de até 100 caracteres, descrição de até 300 caracteres e até 5 exemplos de pedidos, de até 120 caracteres cada. Curso: nome de até 200 caracteres e, se quiser, o setor que o coordena. Resposta pronta: setor, título de até 200 caracteres e texto de 1 a 4000 caracteres (BR-G12).<br>3. O sistema confere os campos e as repetições: o nome de setor, de categoria e de curso é único na instituição; o título da resposta pronta é único no setor; só há uma liderança ativa por curso e semestre.<br>4. O sistema grava o cadastro e o mostra na lista da aba, que tem busca pelo nome. Setor e categoria nascem ativos, salvo se o gestor desmarcar a opção.<br>5. O cadastro passa a valer nos outros casos de uso: o setor recebe chamados pelos fluxos (UC-506) e é vinculado a usuários (UC-501); a categoria é escolhida em artigos e documentos (UC-401, UC-404), e a descrição e os exemplos dela orientam a sugestão de categoria do assistente (RF-304); o curso é citado na importação de matrículas (UC-504), e o setor de coordenação dele pode ser destino de etapa de fluxo (BR-E8); a resposta pronta fica à disposição da equipe do setor (UC-303). |
| Fluxos alternativos | A1 (passo 1): O gestor edita um cadastro ao escolher a linha na lista. No setor, mudam só o nome e se está ativo: o curso e o semestre da liderança não mudam. Nos demais, mudam os campos do passo 2.<br>A2 (passo 1): O gestor desativa um setor ou uma categoria. A categoria inativa deixa de ser sugerida pelo assistente e de ser oferecida em artigos e documentos; o setor inativo deixa de ser oferecido para vincular usuários e como destino de encaminhamento (BR-G4). O Esclari não apaga cadastros: curso e resposta pronta só se editam. |
| Fluxos de exceção | E1 (passo 3): Setor sem nome ou com mais de 100 caracteres, liderança só com curso ou só com semestre, semestre fora de 1 a 12, ou curso inexistente. O sistema recusa com "Informe o nome do setor.", "Informe o curso e o semestre da liderança juntos.", "O semestre deve ficar entre 1 e 12." ou "Escolha um curso da instituição."<br>E2 (passo 3): Setor com nome repetido, ou uma segunda liderança ativa para o mesmo curso e semestre. O sistema responde 409, "Já existe um setor com este nome." ou "Já existe uma liderança ativa para este curso e semestre."<br>E3 (A2): O setor que se desativa é usado em fluxo publicado. O sistema responde 409, "O setor é usado em fluxo publicado (categoria: ...). Publique o fluxo sem ele antes de desativar.", com as categorias no lugar das reticências.<br>E4 (passo 3): Categoria sem nome ou com mais de 100 caracteres, descrição com mais de 300 caracteres, mais de 5 exemplos, exemplo com mais de 120 caracteres ou repetido. O sistema recusa com "Informe o nome da categoria.", "A descrição tem no máximo 300 caracteres.", "Use até 5 exemplos de até 120 caracteres." ou "Exemplo repetido." Nome repetido: 409, "Já existe uma categoria com este nome."<br>E5 (passo 3 e A2): Renomear ou desativar a categoria "Não classificado". O sistema recusa com "A categoria "Não classificado" não pode ser renomeada nem desativada." (BR-D4).<br>E6 (passo 3): Curso sem nome ou com mais de 200 caracteres, setor de coordenação inexistente, ou liderança de semestre escolhida como coordenação. O sistema recusa com "Informe o nome do curso.", "Setor de coordenação inexistente." ou "Uma liderança de semestre não pode ser a coordenação de um curso." Nome repetido: 409, "Já existe um curso com este nome."<br>E7 (passo 3): Resposta pronta com setor inexistente, sem título (ou com mais de 200 caracteres), ou com texto fora de 1 a 4000 caracteres. O sistema recusa com "Setor inexistente.", "Informe o título." ou "O texto deve ter de 1 a 4000 caracteres." Título repetido no setor: 409, "Já existe uma resposta pronta com este título no setor."<br>E8 (A1): O cadastro não existe. O sistema responde 404, "Item não encontrado."<br>E9 (qualquer passo): O tipo do usuário deixou de ter a função `cadastros.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." |
| Pós-condições | O cadastro foi gravado ou atualizado e vale para os demais casos de uso. Em E1 a E9, nada muda. |
| Requisitos e regras relacionados | RF-304, RF-705, BR-A9, BR-D4, BR-E8, BR-G4, BR-G12 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.45 — Especificação do caso de uso UC-506

| Identificador | UC-506 |
|---|---|
| Nome | Editar o fluxo de atendimento |
| Objetivo | Permitir que o gestor defina, para cada categoria, os caminhos e as etapas que levam o chamado ao setor certo, em um rascunho que só passa a valer para os chamados novos depois de publicado (UC-508). |
| Ator principal | Gestor |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `cadastros.gerenciar`. A categoria existe, e há setores comuns ativos e cursos cadastrados para as etapas e as condições (UC-505). |
| Fluxo principal | 1. O gestor abre Cadastros, na aba Fluxos, e escolhe o fluxo da categoria. A lista mostra a situação de cada fluxo (Publicado vN, Rascunho ou Sem versão) e a cadeia de etapas do caminho padrão.<br>2. O sistema abre o editor com o rascunho salvo ou, se não há rascunho, com a versão publicada (BR-E6, BR-E9).<br>3. O gestor edita os caminhos, de cima para baixo, até 10 (BR-E7). Cada caminho, menos o último, tem condições de curso, semestre (1 a 12), turno ou modalidade, com E entre os atributos e OU entre os valores de cada um. O último caminho é o padrão, "Para os demais alunos", e não tem condição.<br>4. O gestor define de 1 a 5 etapas por caminho (BR-E8). O destino de cada etapa é um setor comum ativo, a coordenação do curso ou a liderança da turma, que só pode ser a primeira etapa e nunca a última. Toda etapa, menos a última, pode ter um prazo de 1 a 720 horas (BR-J7).<br>5. O gestor aciona "Salvar rascunho". O sistema valida o conjunto e o guarda como o único rascunho do fluxo, criando-o com o número seguinte ao da última versão ou substituindo o rascunho que já existe. As versões publicadas não mudam (RF-503, BR-E6, BR-E9).<br>6. A tela mostra "Rascunho salvo.", e o gestor pode testar o fluxo (UC-507) ou publicá-lo (UC-508). |
| Fluxos alternativos | A1 (passo 1): A categoria ainda não tem fluxo. O gestor aciona "Novo fluxo", escolhe a categoria, entre as que não têm fluxo, e salva. O sistema cria o fluxo com um rascunho de um só caminho, o padrão, com uma etapa de setor ainda sem setor, e o gestor segue do passo 2.<br>A2 (passo 3): O gestor muda a ordem dos caminhos ou das etapas, ou remove um caminho; o padrão não se remove. Vale o primeiro caminho, de cima para baixo, cujas condições casam com a matrícula do aluno (RF-501, BR-E7).<br>A3 (passo 3 ou 5): O gestor quer ver o destino antes de publicar e testa o fluxo (UC-507, que estende este caso de uso).<br>A4 (passo 5): O gestor descarta o rascunho, depois de confirmar. O sistema apaga o rascunho, e o fluxo volta a valer pela última versão publicada, se houver; os chamados não mudam.<br>A5 (passo 3): O gestor tenta sair da tela com alterações não salvas. A tela pergunta se ele quer sair sem salvar. |
| Fluxos de exceção | E1 (passo 5): O conjunto não passa na validação, por exemplo: mais de 10 caminhos ("Um fluxo tem até 10 caminhos."); caminho sem condição que não é o último ("Só o último caminho fica sem condição."); último caminho com condição ("O último caminho é para os demais alunos e não tem condição."); fora de 1 a 5 etapas ("O fluxo precisa de 1 a 5 etapas."); liderança fora da primeira etapa ("A liderança do semestre só pode ser a primeira etapa e nunca a última."); setor inativo, de turma ou inexistente ("Escolha um setor ativo da instituição."); prazo fora de 1 a 720 horas ou na última etapa ("O prazo vai de 1 a 720 horas e não vale na última etapa."). O sistema responde 400 com o primeiro motivo encontrado e não grava nada.<br>E2 (passo 5): O pedido chega sem nenhum caminho. O sistema responde 400, "O fluxo precisa de ao menos um caminho."<br>E3 (passo 5): A categoria é a padrão, "Não classificado", e o último caminho não termina em um setor. O sistema responde 400, com o motivo de que o fluxo geral precisa terminar num setor, e não grava nada (BR-E10).<br>E4 (A1): A categoria já tem fluxo. O sistema responde 409, "Esta categoria já tem um fluxo." Se a categoria não existe, responde 400, "Escolha uma categoria da instituição."<br>E5 (passo 2 ou 5): O fluxo não existe. O sistema responde 404, "Item não encontrado."<br>E6 (A4): Não há rascunho para descartar. O sistema responde 404, "Item não encontrado."<br>E7 (passo 5): Duas pessoas criam o primeiro rascunho do mesmo fluxo ao mesmo tempo. O banco aceita um, e o outro recebe 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."<br>E8 (qualquer passo): O usuário não tem a função `cadastros.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." (RNF-13). |
| Pós-condições | O fluxo tem um único rascunho, com os caminhos e as etapas salvos (em A4, sem rascunho). As versões publicadas e os chamados abertos não mudam. Em E1 a E8, nada muda. |
| Requisitos e regras relacionados | RF-501, RF-502, RF-503, RNF-13, BR-E6, BR-E7, BR-E8, BR-E9, BR-E10, BR-J7 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.46 — Especificação do caso de uso UC-507

| Identificador | UC-507 |
|---|---|
| Nome | Testar o fluxo |
| Objetivo | Permitir que o gestor veja, antes de publicar, em que setor abriria o chamado de um aluno com certo curso, semestre, turno e modalidade, e por que cada caminho vale ou não. Estende o UC-506. |
| Ator principal | Gestor |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `cadastros.gerenciar` e está editando um fluxo (UC-506) que tem algo para testar: alterações ainda não salvas, um rascunho salvo ou uma versão publicada. |
| Fluxo principal | 1. O gestor aciona "Testar" e informa o curso e o semestre do aluno e, se quiser, o turno e a modalidade.<br>2. O sistema escolhe a versão a testar: as alterações que estão na tela, se houver; senão o rascunho salvo; senão a versão publicada (BR-E9).<br>3. O sistema escolhe o caminho que vale: o primeiro, de cima para baixo, cujas condições casam com o perfil; se nenhum casa, o último, o padrão. Perfil sem turno não casa condição de turno (RF-501, BR-E7).<br>4. O sistema resolve as etapas do caminho: setor ativo, coordenação do curso e liderança da turma. A etapa que não resolve é pulada, com o motivo "Setor inativo", "Curso sem coordenação" ou "Sem liderança disponível" (BR-E8).<br>5. O sistema responde com o caminho que vale, com o resultado de cada caminho anterior (casa, ou o atributo que falhou), com a situação de cada etapa e com o setor em que o chamado abriria. Se nenhuma etapa resolve um destino, o setor é o do fluxo geral de "Não classificado" (RF-502, BR-E10).<br>6. O editor mostra "Testando:" com o perfil do aluno, marca o caminho que vale ("Este aluno entra aqui" e "O chamado abre em" o setor), os que não casam ("Não combina:" com o motivo) e os que não são alcançados ("Não chega aqui"). |
| Fluxos alternativos | A1 (passo 6): O gestor aciona "Alterar" e testa outro perfil, ou aciona "Sair do teste".<br>A2 (passo 6): O gestor edita o fluxo com o teste na tela. O teste sai da tela, porque o resultado deixou de valer para o que está editado (UC-506). |
| Fluxos de exceção | E1 (passo 1): O gestor não escolhe o curso ou o semestre. A tela pede "Escolha o curso e o semestre." e não envia o teste.<br>E2 (passo 2): As alterações em edição não passam na validação do UC-506 (E1 a E3 daquele caso de uso). O sistema responde 400 com o motivo e não testa nada.<br>E3 (passo 2): A versão pedida não existe, por exemplo porque outra pessoa descartou o rascunho depois de a tela abrir. O sistema responde 400, "O fluxo não tem essa versão."<br>E4 (passo 1): O pedido chega com semestre fora de 1 a 12, turno ou modalidade fora da lista, ou curso que não é da instituição. A tela só oferece valores válidos; o sistema responde 400 com o motivo, por exemplo "O semestre deve ficar entre 1 e 12." ou "Escolha um curso da instituição."<br>E5 (passo 2): O fluxo não existe. O sistema responde 404, "Item não encontrado."<br>E6 (qualquer passo): O usuário não tem a função `cadastros.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." (RNF-13). |
| Pós-condições | Nada é gravado: o teste não cria rascunho, não publica e não mexe em chamado. Em E1 a E6, também nada muda. |
| Requisitos e regras relacionados | RF-501, RF-502, RF-504, RNF-13, BR-E7, BR-E8, BR-E9, BR-E10 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.47 — Especificação do caso de uso UC-508

| Identificador | UC-508 |
|---|---|
| Nome | Publicar o fluxo |
| Objetivo | Permitir que o gestor publique o rascunho como uma nova versão imutável do fluxo, que passa a valer para os chamados novos da categoria. |
| Ator principal | Gestor |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `cadastros.gerenciar`. O fluxo tem um rascunho salvo (UC-506). |
| Fluxo principal | 1. O gestor abre o fluxo com rascunho salvo e aciona "Publicar". O botão só fica ativo com o rascunho salvo e sem erro nos caminhos.<br>2. O sistema confere que há um rascunho e que toda etapa de setor tem o setor escolhido.<br>3. O sistema grava a data e a hora da publicação no rascunho, que passa a ser a versão vigente, a de maior número, e deixa de poder ser alterado (RF-505, BR-E6).<br>4. A tela mostra "Fluxo publicado." e volta à lista de fluxos, que passa a mostrar "Publicado vN".<br>5. Os chamados criados dali em diante entram pelo caminho da versão nova (RF-501). Os chamados já abertos mantêm a versão, o caminho e a etapa em que entraram (RF-505, BR-E9). |
| Fluxos alternativos | A1 (passo 1): O gestor testa o rascunho antes de publicar (UC-507).<br>A2 (passo 5): Depois de publicar, o gestor edita o fluxo de novo. "Salvar rascunho" cria o rascunho seguinte, com número maior, a partir da versão publicada, sem mexer na que vale (UC-506). |
| Fluxos de exceção | E1 (passo 2): Não há rascunho, por exemplo porque outra pessoa o publicou ou o descartou. O sistema responde 409, "Não há rascunho para publicar."<br>E2 (passo 2): Alguma etapa de setor está sem setor, o que acontece no rascunho que o sistema cria com um fluxo novo (UC-506, A1). O sistema responde 409, "Escolha o setor de todas as etapas de setor antes de publicar."<br>E3 (passo 3): Duas pessoas publicam o mesmo rascunho ao mesmo tempo. O banco aceita uma, e a outra recebe 409, "O registro foi alterado por outra pessoa ao mesmo tempo. Recarregue e tente de novo."<br>E4 (passo 2): O fluxo não existe. O sistema responde 404, "Item não encontrado."<br>E5 (qualquer passo): O usuário não tem a função `cadastros.gerenciar`. O sistema responde 403, "Seu tipo de usuário não tem acesso a esta área." (RNF-13). |
| Pós-condições | A versão publicada é a vigente e não pode mais ser alterada, o fluxo fica sem rascunho, e os chamados abertos não mudam de versão, de caminho nem de etapa. Em E1 a E5, nada muda. |
| Requisitos e regras relacionados | RF-501, RF-505, RNF-13, BR-E6, BR-E9 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.48 — Especificação do caso de uso UC-509

| Identificador | UC-509 |
|---|---|
| Nome | Consultar indicadores |
| Objetivo | Permitir que quem acompanha o atendimento veja, por período e por setor, como o assistente e a equipe estão indo, em números agregados e sem dados de alunos. |
| Ator principal | Gestor, Atendente |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `indicadores.ver` e não atua só em setor de turma. Com a função `chamados.ver_todos`, como o Gestor, ele vê todos os setores; sem ela, como o Atendente, vê só os setores a que está vinculado (BR-A6). |
| Fluxo principal | 1. O usuário abre "Indicadores". A tela abre no mês corrente, do dia 1 até hoje, com as seções Visão geral e Equipe. A seção Assistente só aparece para quem tem `chamados.ver_todos`, e a seção Conhecimento, para quem tem `conhecimento.gerenciar`.<br>2. O usuário escolhe o período (De e Até) e, quando tem mais de um setor, o setor, e aciona "Consultar". O período e o setor ficam no endereço da página.<br>3. O sistema confere a função, a liderança e o escopo, e calcula os indicadores do período: do início do primeiro dia ao fim do último, no fuso da instituição, sem os chamados fechados como duplicados (BR-I2, BR-I3).<br>4. Visão geral: Indicador principal e Conversas, Chamados abertos agora, Em atraso agora e Chamados resolvidos; os chamados abertos e resolvidos por dia (por semana, acima de 62 dias); os desfechos das conversas; os prazos da equipe, com mediana, 9 em 10 e percentual dentro da meta; os chamados esperando a equipe, por idade (até 1 dia, 2 a 3, 4 a 7 e mais de 7 dias); os chamados por dia da semana e hora, em blocos de 2 horas; e as categorias com mais chamados (RF-801, RF-802, BR-G10, BR-J6).<br>5. Assistente: autoatendimento, escalonamento, abandono, perguntas sem artigo, alunos ativos, conversas por período e categorias por conversas (RF-801).<br>6. Equipe: roteamento correto, reabertura, categoria certa na abertura, por origem da categoria, e categorias mais corrigidas (RF-803, BR-D4), o percentual dentro da meta ao lado do período anterior e os chamados abertos por estado.<br>7. Conhecimento: os artigos e os documentos ativos vigentes, que vencem em até 30 dias e vencidos na data de hoje, com atalhos para as listas de vencidos; esta seção não muda com o período nem com o setor (BR-C7).<br>8. Os cartões das taxas (indicador principal, autoatendimento, escalonamento, abandono, perguntas sem artigo, roteamento correto e reabertura) comparam com o período anterior, de mesma duração, e mostram a variação, melhor ou pior, só quando os dois períodos têm ao menos 10 casos; os cartões Conversas e Chamados resolvidos mostram o número do período anterior. |
| Fluxos alternativos | A1 (passo 2): O usuário escolhe um setor. Os indicadores de conversa ficam em branco, e a seção Assistente avisa que as conversas não têm setor e manda escolher "Todos os setores" (BR-I3).<br>A2 (passo 1): O usuário é Atendente, sem `chamados.ver_todos`. O painel cobre só os setores dele, a consulta é sempre por setor, e por isso os indicadores de conversa ficam em branco e a seção Assistente não aparece.<br>A3 (passo 4): Há chamados em atraso. O cartão "Em atraso agora" traz o link "Ver chamados em atraso", que abre a lista com o filtro "Só atrasados" e o setor escolhido: todos os chamados, para quem tem `chamados.ver_todos`, ou a fila dos setores dele, para os demais (UC-510).<br>A4 (passo 3): O período não tem conversas, chamados criados nem resolvidos. A tela mostra "Sem atendimentos neste período." e só os números de agora: Chamados abertos agora, Em atraso agora e a idade da fila. |
| Fluxos de exceção | E1 (passo 3): O usuário não tem a função `indicadores.ver`. O sistema responde 403, "Os indicadores são para administradores e atendentes."<br>E2 (passo 3): O usuário atua só em setor de turma, como o Líder de semestre. O sistema responde 403, "Os indicadores não estão disponíveis para a liderança de turma." (BR-A10).<br>E3 (passo 3): O período não vem no pedido, ou a data inicial é posterior à final. O sistema responde 400, "Informe o período (de e ate)." ou "A data inicial deve ser anterior ou igual à final."<br>E4 (passo 3): O Atendente pede um setor que não é dele. O sistema responde 403, "Este setor não é seu." Se o setor não existe, responde 400, "Setor inexistente."<br>E5 (passo 4): A leitura dos indicadores ou a dos gráficos falha. A tela mostra o erro do bloco que falhou, com a opção de tentar de novo. |
| Pós-condições | Nenhum dado é gravado. A tela mostra o retrato do momento da consulta: "Chamados abertos agora" e "Em atraso agora" são de agora, e os demais indicadores são do período. Em E1 a E5, nenhum indicador é mostrado. |
| Requisitos e regras relacionados | RF-801, RF-802, RF-803, RNF-13, BR-A6, BR-A10, BR-C7, BR-D4, BR-G10, BR-I2, BR-I3, BR-J6 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.49 — Especificação do caso de uso UC-510

| Identificador | UC-510 |
|---|---|
| Nome | Buscar e exportar chamados |
| Objetivo | Permitir que a equipe encontre chamados por número, título, nome do aluno e filtros, dentro do que o papel dela vê, e leve a lista para uma planilha em CSV sem nome, e-mail nem matrícula do aluno. |
| Ator principal | Gestor, Atendente |
| Ator secundário | Nenhum. |
| Pré-condições | O usuário tem a função `chamados.ver_todos`, para ver os chamados de todos os setores, ou a função `fila.atender` com vínculo a ao menos um setor, para ver os chamados dos setores dele. |
| Fluxo principal | 1. O gestor abre "Chamados". O sistema lista os chamados que não estão Fechados, do mais antigo ao mais novo, 50 por página, com número, título, estado, selo de atraso, setor, categoria, responsável e há quanto tempo foi aberto (RF-804).<br>2. O gestor escreve um texto de até 100 caracteres (número, título ou nome do aluno, sem diferenciar maiúsculas nem acentos) ou escolhe filtros: estado, um ou mais, inclusive Fechado; setor; categoria; responsável (Eu ou Sem responsável); período de abertura; "Só atrasados" (BR-G10); e a ordem, dos mais antigos ou dos mais recentes.<br>3. O sistema aplica o texto e os filtros ao que o usuário pode ver e devolve a página e o total (BR-A5, BR-A6). "Mostrar mais 50" traz a página seguinte.<br>4. O gestor aciona "Exportar CSV". O sistema aplica o mesmo texto e os mesmos filtros a todos os resultados, e não só à página aberta.<br>5. O sistema confere que a lista tem até 10.000 chamados e entrega um arquivo CSV, em UTF-8 e com ponto e vírgula entre as colunas, com 16 colunas: Número, Título, Estado, Setor, Categoria, Categoria original, Responsável, Curso, Semestre, Aberto em, Primeira resposta em, Resolvido em, Fechado em, Motivo de fechamento, Reaberturas e Encaminhamentos. O arquivo não traz nome, e-mail nem matrícula do aluno, as datas saem no fuso da instituição, e o texto que começa com `=`, `+`, `-` ou `@` ganha um apóstrofo na frente, para a planilha não o tratar como fórmula (RF-805, RNF-04). |
| Fluxos alternativos | A1 (passo 1): O usuário é Atendente, com `fila.atender`. Ele abre "Fila", que traz só os chamados dos setores dele, e a mesma busca e a mesma exportação valem dentro desse recorte (BR-A5).<br>A2 (passo 2): O usuário chega pelo link "Ver chamados em atraso" do UC-509, com o filtro "Só atrasados" e o setor já aplicados.<br>A3 (passo 3): Nenhum chamado atende aos filtros. A tela mostra "Nenhum chamado com esses filtros." e a opção "Limpar filtros". |
| Fluxos de exceção | E1 (passo 1): O usuário não tem `chamados.ver_todos` nem `fila.atender`. O sistema responde 403, "A lista de chamados é para a equipe."<br>E2 (passo 1): O usuário pede os chamados de todos os setores sem ter `chamados.ver_todos`. O sistema responde 403, "Só o administrador vê os chamados de todos os setores."<br>E3 (passo 2): O texto passa de 100 caracteres, a data inicial é posterior à final, ou um filtro tem valor fora da lista. O sistema responde 400 com o campo e o motivo, por exemplo "A busca deve ter até 100 caracteres." ou "A data inicial deve ser anterior ou igual à final."<br>E4 (passo 2): O Atendente filtra por um setor que não é dele. O sistema responde 403, "Este setor não é seu."<br>E5 (passo 3): A página pedida é menor que 1. O sistema responde 400, "A página deve ser 1 ou maior."<br>E6 (passo 5): O usuário atua só em setor de turma, como o Líder de semestre. A busca na fila dele funciona, mas a exportação recebe 403, "A exportação não está disponível para a liderança de turma." (BR-A10).<br>E7 (passo 5): A lista passa de 10.000 chamados. O sistema responde 400, "A exportação passa de 10.000 chamados. Refine os filtros."<br>E8 (passo 4): O usuário passou de 5 exportações por minuto. O sistema responde 429 antes de qualquer outra verificação (RNF-19). Nos casos E6 a E8, a tela mostra o motivo e não baixa arquivo. |
| Pós-condições | Nenhum chamado muda. Na exportação, o arquivo é entregue ao navegador, e o servidor registra o usuário, a instituição, o número de linhas e os nomes dos filtros usados, sem o texto da busca. Em E1 a E8, nada é entregue nem gravado. |
| Requisitos e regras relacionados | RF-804, RF-805, RNF-04, RNF-13, RNF-19, BR-A5, BR-A6, BR-A10, BR-G10 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.50 — Especificação do caso de uso UC-601

| Identificador | UC-601 |
|---|---|
| Nome | Abandonar conversa inativa |
| Objetivo | Marcar como abandonada a conversa em que o aluno parou de escrever, para que ela tenha exatamente um desfecho e deixe de contar como aberta. |
| Ator principal | Sistema |
| Ator secundário | Nenhum. |
| Pré-condições | Existe conversa sem desfecho cuja última mensagem do aluno tem 30 minutos ou mais, que é o prazo "Abandono da conversa" do Quadro 2.11 (5 a 1440 minutos). |
| Fluxo principal | 1. A cada 60 segundos, o agendador lê, de cada instituição, as conversas sem desfecho cuja última mensagem do aluno é anterior ao prazo dela (BR-J1, BR-J2).<br>2. Para cada conversa, o sistema confere de novo as condições e grava, em uma só atualização, o desfecho "abandonada" com a data e a hora (RF-208, BR-B7).<br>3. O sistema registra no servidor que a conversa foi abandonada. Nada é enviado ao aluno. |
| Fluxos alternativos | A1 (passo 1): A instituição tem prazo de abandono próprio, definido pelo operador da plataforma (BR-J8). O agendador usa o prazo da instituição da conversa. |
| Fluxos de exceção | E1 (passo 2): A tarefa roda duas vezes sobre a mesma conversa, ou o aluno escreve, encerra, avalia ou transfere entre a leitura e a atualização. A atualização condicional não encontra mais a conversa nas condições e não altera nada, então a conversa nunca ganha um segundo desfecho (BR-B7).<br>E2 (passo 2): Ocorre um erro inesperado ao processar a conversa. O agendador registra o erro, segue com as demais e tenta de novo no ciclo seguinte, porque a conversa continua atendendo à consulta (BR-J1). |
| Pós-condições | A conversa tem o desfecho "abandonada" e não aceita mais mensagem, avaliação nem nova transferência (BR-B7). Em E1 e E2, nada muda. |
| Requisitos e regras relacionados | RF-208, BR-B7, BR-J1, BR-J2, BR-J8 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.51 — Especificação do caso de uso UC-602

| Identificador | UC-602 |
|---|---|
| Nome | Lembrar o aluno que está sendo aguardado |
| Objetivo | Avisar o aluno de que a equipe espera uma resposta dele há 3 dias, antes de o chamado ser resolvido por falta de resposta (UC-603). |
| Ator principal | Sistema |
| Ator secundário | SMTP, Web Push |
| Pré-condições | Existe chamado em Aguardando aluno há 3 dias ou mais e há menos de 7 dias, sem lembrete enviado desde que entrou nesse estado. Os prazos são "Lembrete em Aguardando aluno" (3 dias) e "Resolução em Aguardando aluno" (7 dias), do Quadro 2.11. |
| Fluxo principal | 1. A cada 60 segundos, o agendador lê, de cada instituição, os chamados nessas condições (BR-J1, BR-J3).<br>2. Para cada chamado, o sistema confere de novo o estado, a ausência de lembrete e o prazo, na instituição do chamado (BR-J3).<br>3. O sistema grava a data do lembrete no chamado e registra no histórico o evento de lembrete, sem autor. O chamado continua em Aguardando aluno (BR-H1).<br>4. Na mesma gravação, o sistema enfileira um e-mail ao aluno, "aguarda sua resposta", com o link do chamado, e um Web Push para cada aparelho dele inscrito (RF-416, BR-G6).<br>5. O agendador entrega o e-mail e o push pelas filas de envio (RNF-09). |
| Fluxos alternativos | A1 (passo 4): O Web Push não está configurado na instalação, ou o aluno não tem aparelho inscrito. Só o e-mail é enfileirado.<br>A2 (passo 1): A instituição tem prazos próprios, definidos pelo operador da plataforma (BR-J8). O agendador usa os da instituição do chamado. |
| Fluxos de exceção | E1 (passo 2): A tarefa roda duas vezes sobre o mesmo chamado. A data do lembrete já está gravada, então o sistema não registra outro evento nem enfileira outro aviso. A data volta a ficar em branco quando o chamado muda de estado, e um novo ciclo em Aguardando aluno pode gerar um novo lembrete.<br>E2 (passo 3): O chamado mudou entre a leitura e a gravação, por exemplo porque o aluno respondeu (RNF-20). O sistema descarta a gravação, e nada muda nem é enviado; se o chamado ainda atender à consulta, volta no ciclo seguinte.<br>E3 (passo 5): O SMTP falha. O e-mail sai pela fila, em até 5 tentativas, com espera de 2, 4, 8 e 16 minutos entre elas (RNF-09, BR-J1). Depois da quinta falha, o sistema desiste e registra o erro no servidor. O lembrete gravado e o evento no histórico permanecem, e o aviso não é refeito.<br>E4 (passo 5): O serviço de Web Push falha. O push segue a mesma regra, com até 5 tentativas. Se o serviço responde que a inscrição não existe mais, o sistema remove a inscrição daquele aparelho.<br>E5 (passo 2): Ocorre um erro inesperado ao processar o chamado. O agendador registra o erro, segue com os demais e tenta de novo no ciclo seguinte (BR-J1). |
| Pós-condições | O chamado continua em Aguardando aluno, com o lembrete registrado no histórico, e o aluno tem um e-mail e os pushes na fila de envio. Em E1, E2 e E5, nada muda. |
| Requisitos e regras relacionados | RF-416, RF-418, RNF-09, RNF-20, BR-G6, BR-H1, BR-J1, BR-J3, BR-J8 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.52 — Especificação do caso de uso UC-603

| Identificador | UC-603 |
|---|---|
| Nome | Resolver chamado sem resposta do aluno |
| Objetivo | Passar a Resolvido o chamado em que o aluno não responde há 7 dias e avisá-lo, para que ele ainda possa rejeitar a resolução (F6) ou o chamado feche sozinho (UC-604). |
| Ator principal | Sistema |
| Ator secundário | SMTP, Web Push |
| Pré-condições | Existe chamado em Aguardando aluno há 7 dias ou mais, que é o prazo "Resolução em Aguardando aluno" (7 dias) do Quadro 2.11. |
| Fluxo principal | 1. A cada 60 segundos, o agendador lê, de cada instituição, os chamados em Aguardando aluno há mais tempo que o prazo dela (BR-J1, BR-J3).<br>2. Para cada chamado, o sistema confere de novo o estado e o prazo (BR-J3).<br>3. O sistema grava uma resposta pública, sem autor, com o texto "Encerrado por falta de resposta. Se ainda precisar, rejeite esta resolução." e registra a transição de Aguardando aluno para Resolvido, com a data da resolução (F12, RF-418, BR-H1). O responsável não muda, e não há motivo de fechamento (BR-F4).<br>4. Na mesma gravação, o sistema enfileira o aviso de resolução ao aluno, por e-mail, com o texto citado e o prazo para confirmar ou rejeitar, e por Web Push, para cada aparelho dele inscrito (RF-416, BR-G6).<br>5. Daí em diante valem as regras da resolução: o aluno confirma (F7) ou rejeita (F6) dentro do prazo, e, sem resposta, o chamado fecha sozinho (UC-604). |
| Fluxos alternativos | A1 (passo 4): O Web Push não está configurado na instalação, ou o aluno não tem aparelho inscrito. Só o e-mail é enfileirado.<br>A2 (passo 1): A instituição tem prazo próprio, definido pelo operador da plataforma (BR-J8). O agendador usa o prazo da instituição do chamado. |
| Fluxos de exceção | E1 (passo 2): A tarefa roda duas vezes sobre o mesmo chamado. O chamado já está em Resolvido, então o sistema não grava outra mensagem nem enfileira outro aviso.<br>E2 (passo 3): O chamado mudou entre a leitura e a gravação, por exemplo porque o aluno respondeu e o chamado voltou a Em atendimento (F4) (RNF-20). O sistema descarta a gravação, e a resposta do aluno vale; se o chamado ainda atender à consulta, volta no ciclo seguinte.<br>E3 (passo 4): O SMTP falha. O e-mail sai pela fila, em até 5 tentativas, com espera de 2, 4, 8 e 16 minutos entre elas (RNF-09, BR-J1). Depois da quinta falha, o sistema desiste e registra o erro no servidor. A resolução e a mensagem no histórico permanecem, e o aviso não é refeito.<br>E4 (passo 4): O serviço de Web Push falha. O push segue a mesma regra, com até 5 tentativas. Se o serviço responde que a inscrição não existe mais, o sistema remove a inscrição daquele aparelho.<br>E5 (passo 2): Ocorre um erro inesperado ao processar o chamado. O agendador registra o erro, segue com os demais e tenta de novo no ciclo seguinte (BR-J1). |
| Pós-condições | O chamado está em Resolvido, com a mensagem de encerramento no histórico e o aviso na fila de envio. Em E1, E2 e E5, nada muda. |
| Requisitos e regras relacionados | RF-416, RF-418, RNF-09, RNF-20, BR-F4, BR-G6, BR-H1, BR-J1, BR-J3, BR-J8, F4, F6, F7, F12 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.53 — Especificação do caso de uso UC-604

| Identificador | UC-604 |
|---|---|
| Nome | Fechar chamado resolvido sem confirmação |
| Objetivo | Fechar sozinho o chamado Resolvido que o aluno não confirmou nem rejeitou dentro do prazo. |
| Ator principal | Sistema |
| Ator secundário | Nenhum. |
| Pré-condições | Existe chamado em Resolvido há 7 dias ou mais, que é o prazo "Confirmação da resolução" (7 dias) do Quadro 2.11. |
| Fluxo principal | 1. A cada 60 segundos, o agendador lê, de cada instituição, os chamados em Resolvido há mais tempo que o prazo dela (BR-J1, BR-J4).<br>2. Para cada chamado, o sistema confere de novo o estado e o prazo (BR-J4).<br>3. O sistema registra a transição de Resolvido para Fechado, sem autor, com o motivo "fechado automaticamente" e a justificativa "Fechado automaticamente: 7 dias sem confirmação" (o número é o prazo da instituição), e grava a data do fechamento (F7, RF-418, BR-F4, BR-H1).<br>4. Fechado é o estado final: o chamado não aceita mais mensagens (RF-402, BR-F2). O sistema não envia aviso ao aluno. |
| Fluxos alternativos | A1 (passo 1): A instituição tem prazo próprio, definido pelo operador da plataforma (BR-J8). O agendador usa o prazo da instituição do chamado. |
| Fluxos de exceção | E1 (passo 2): A tarefa roda duas vezes sobre o mesmo chamado. O chamado já está Fechado, então o sistema não registra outra transição.<br>E2 (passo 3): O chamado mudou entre a leitura e a gravação, por exemplo porque o aluno confirmou ou rejeitou a resolução (RNF-20). O sistema descarta a gravação, e a ação do aluno vale; se o chamado ainda atender à consulta, volta no ciclo seguinte.<br>E3 (passo 2): Ocorre um erro inesperado ao processar o chamado. O agendador registra o erro, segue com os demais e tenta de novo no ciclo seguinte (BR-J1). |
| Pós-condições | O chamado está Fechado, com o motivo "fechado automaticamente", a data do fechamento e a transição no histórico; as reaberturas e os demais dados não mudam. Em E1 a E3, nada muda. |
| Requisitos e regras relacionados | RF-402, RF-408, RF-418, RNF-20, BR-F2, BR-F4, BR-H1, BR-J1, BR-J4, BR-J8, F7 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.54 — Especificação do caso de uso UC-605

| Identificador | UC-605 |
|---|---|
| Nome | Subir chamado por prazo |
| Objetivo | Levar à etapa seguinte do fluxo o chamado que a equipe não respondeu dentro do prazo da etapa em que ele está. |
| Ator principal | Sistema |
| Ator secundário | Nenhum. |
| Pré-condições | Existe chamado em Aberto ou Em atendimento, em uma etapa do fluxo que tem prazo, de 1 a 720 horas, entrou nela há mais horas que esse prazo e não recebeu resposta pública da equipe desde então. O prazo é o da etapa, definido no fluxo (BR-J7), e não consta do Quadro 2.11. |
| Fluxo principal | 1. A cada 60 segundos, o agendador lê os chamados nessas condições (BR-J1, BR-E12).<br>2. Para cada chamado, o sistema confere de novo o estado, o prazo e a ausência de resposta pública da equipe desde a entrada na etapa, e procura, no caminho em que o chamado entrou, a etapa seguinte que resolva um destino. A liderança da turma nunca é destino de uma subida (BR-E11).<br>3. O sistema passa o chamado para o setor e a etapa seguintes, que passam a contar desde agora, e o devolve a Aberto, sem responsável (F10, RF-506).<br>4. O sistema registra no histórico a subida, sem autor, com o setor de origem, o setor de destino e o detalhe "Sem resposta em" seguido do prazo da etapa, em horas (BR-H1). A subida não conta como encaminhamento.<br>5. O chamado sai da fila do setor anterior e entra na do setor de destino (BR-A5). A subida não envia e-mail nem Web Push: a equipe do setor de destino vê o chamado na fila, e por isso não há envio a refazer. |
| Fluxos alternativos | A1 (passo 3): O chamado estava Em atendimento, com responsável. O sistema registra no histórico, além da subida, a retirada do responsável e a transição para Aberto.<br>A2 (passo 2): A etapa imediatamente seguinte não resolve um destino, por exemplo porque o setor está inativo ou o curso não tem coordenação. O sistema a pula e leva o chamado à primeira etapa seguinte que resolve (BR-E8, BR-E11). |
| Fluxos de exceção | E1 (passo 2): Não há etapa seguinte que resolva um destino, por exemplo porque a etapa atual é a última. O sistema não muda nada, e o chamado continua atendendo à consulta e é examinado de novo a cada ciclo.<br>E2 (passo 2): A tarefa roda duas vezes sobre o mesmo chamado, ou a equipe respondeu, ou o chamado saiu da etapa entre a leitura e a gravação. O sistema confere de novo as condições com a etapa e a hora de entrada atuais, não encontra o chamado nelas e não altera nada. Depois de uma subida, o prazo da etapa nova conta desde a subida.<br>E3 (passo 3): O chamado mudou entre a leitura e a gravação (RNF-20). O sistema descarta a gravação e nada muda; se o chamado ainda atender à consulta, volta no ciclo seguinte.<br>E4 (passo 2): Ocorre um erro inesperado ao processar o chamado. O agendador registra o erro, segue com os demais e tenta de novo no ciclo seguinte (BR-J1). |
| Pós-condições | O chamado está Aberto, sem responsável, no setor e na etapa seguintes, com o prazo da etapa nova contando desde a subida, e o histórico traz a subida. O contador de encaminhamentos não muda, e ninguém é avisado por e-mail. Em E1 a E4, nada muda. |
| Requisitos e regras relacionados | RF-506, RNF-20, BR-A5, BR-E8, BR-E11, BR-E12, BR-H1, BR-J1, BR-J7, F10 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.55 — Especificação do caso de uso UC-606

| Identificador | UC-606 |
|---|---|
| Nome | Avisar atraso |
| Objetivo | Avisar por e-mail a equipe de que há chamado fora da meta de atendimento, sem nunca resolver nem fechar o chamado por causa do atraso. |
| Ator principal | Sistema |
| Ator secundário | SMTP |
| Pré-condições | Existe instituição com chamado em Aberto ou Em atendimento que passou da meta de primeira resposta (24 horas) sem resposta pública da equipe, ou da meta de resolução (120 horas), e que nunca foi avisado ou foi avisado há 24 horas ou mais. O item do agendador é a instituição, e as metas são as do Quadro 2.11 (BR-G10, BR-J6). |
| Fluxo principal | 1. A cada 60 segundos, o agendador lê as instituições que têm chamado nessas condições (BR-J1). A consulta é aproximada e não desconta o tempo em Aguardando aluno.<br>2. Para cada instituição, o sistema calcula, com as metas dela, quais chamados estão mesmo em atraso: Aberto ou Em atendimento; primeira resposta atrasada quando não há resposta pública da equipe até a meta; resolução atrasada depois da meta, somado o tempo em Aguardando aluno (BR-G10, RF-419).<br>3. O sistema separa os chamados em atraso que nunca foram avisados ou foram avisados há 24 horas ou mais.<br>4. Para os que nunca foram avisados, o sistema escreve um e-mail por pessoa ao responsável de cada chamado, com número, título, tipo de atraso, tempo de atraso e link (BR-G11).<br>5. Para cada pessoa ativa, com e-mail e a função `chamados.ver_todos`, o sistema escreve um e-mail de resumo com todos os chamados do passo 3, na primeira vez e a cada 24 horas enquanto o atraso durar (BR-G11).<br>6. Na mesma gravação, o sistema grava a data do aviso nos chamados incluídos e enfileira os e-mails. Nenhum chamado muda de estado, de responsável ou de setor, e o histórico não recebe evento (RF-419, BR-G11). |
| Fluxos alternativos | A1 (passo 4): O chamado não tem responsável. O aviso vai aos atendentes ativos, com e-mail e com a função `fila.atender`, vinculados ao setor do chamado, menos o solicitante, e cada um recebe um só e-mail com os chamados dele.<br>A2 (passo 3): O chamado continua em atraso 24 horas depois do último aviso. O responsável e o setor não são avisados de novo, e só quem tem `chamados.ver_todos` recebe o resumo (BR-G11).<br>A3 (passo 2): A instituição tem metas próprias, definidas pelo operador da plataforma (BR-J8). O sistema usa as metas dela. |
| Fluxos de exceção | E1 (passo 4): O aviso do passo 4 não tem a quem ir: o responsável está inativo ou sem e-mail, ou, sem responsável, nenhum atendente do setor está ativo com e-mail. O setor não recebe o aviso daquele chamado, que só chega a quem tem `chamados.ver_todos`, pelo resumo do passo 5. Se a instituição também não tem ninguém com essa função, o sistema não marca o chamado, registra no servidor que o aviso foi adiado e tenta de novo no ciclo seguinte; se nenhum chamado tem destinatário, nada é gravado.<br>E2 (passo 3): A tarefa roda duas vezes sobre a mesma instituição. Os chamados avisados há menos de 24 horas ficam fora do passo 3, e o sistema não enfileira e-mail repetido.<br>E3 (passo 6): Um chamado mudou entre a leitura e a gravação (RNF-20). O sistema descarta a gravação inteira, sem e-mail e sem data de aviso, e tenta de novo no ciclo seguinte.<br>E4 (passo 6): O SMTP falha. O e-mail sai pela fila, em até 5 tentativas, com espera de 2, 4, 8 e 16 minutos entre elas (RNF-09, BR-J1). Depois da quinta falha, o sistema desiste e registra o erro no servidor. A data do aviso permanece, então o e-mail ao responsável ou ao setor não é refeito, e o resumo volta a quem tem `chamados.ver_todos` 24 horas depois, se o atraso durar.<br>E5 (passo 2): Ocorre um erro inesperado ao processar a instituição. O agendador registra o erro, segue com as demais e tenta de novo no ciclo seguinte (BR-J1). |
| Pós-condições | Os chamados avisados têm a data do aviso gravada, e os e-mails estão na fila de envio. Nenhum chamado foi fechado, resolvido, reatribuído nem mudou de estado (BR-G11). Em E2, E3 e E5, nada muda; em E1, nada muda nos chamados sem nenhum destinatário. |
| Requisitos e regras relacionados | RF-419, RNF-09, RNF-20, BR-A6, BR-G10, BR-G11, BR-J1, BR-J6, BR-J8 |

Fonte: elaborado pelos autores com base no código do produto (2026).

Quadro 2.56 — Especificação do caso de uso UC-607

| Identificador | UC-607 |
|---|---|
| Nome | Avisar validade do conhecimento |
| Objetivo | Avisar por e-mail quem gerencia o conhecimento de que um artigo ou documento ativo está a 30 dias de vencer, a 7 dias ou vencido, para que renove ou atualize o item. |
| Ator principal | Sistema |
| Ator secundário | SMTP |
| Pré-condições | Existe instituição com artigo ou documento ativo que venceu ou vence em até 30 dias, a contar de hoje. O item do agendador é a instituição, e a consulta não olha os avisos já registrados: a rodada que não encontra item novo não faz nada. A validade do item vem do prazo "Validade do conhecimento" (12 meses) do Quadro 2.11, e os marcos de 30 e 7 dias são fixos (BR-C9). |
| Fluxo principal | 1. A cada 60 segundos, o agendador lê as instituições que têm artigo ou documento ativo nessas condições (BR-J1).<br>2. Para cada instituição, o sistema calcula a data de hoje no fuso dela e lista os artigos e os documentos ativos cuja validade é até hoje mais 30 dias (BR-C7).<br>3. O sistema dá a cada item um só marco, o mais grave que ele já atingiu: vencido, se a validade é anterior a hoje; 7 dias, se faltam de 0 a 7 dias; 30 dias, se faltam de 8 a 30 dias (BR-C9).<br>4. O sistema descarta o item que já tem aviso registrado, para a mesma validade, do mesmo marco ou de um mais grave (BR-C9).<br>5. O sistema escreve um e-mail por pessoa, para cada usuário ativo com e-mail e a função `conhecimento.gerenciar`, com os itens novos agrupados em vencidos, vencem em até 7 dias e vencem em até 30 dias, e com links para as listas de artigos e de documentos já filtradas (RF-606).<br>6. Na mesma gravação, o sistema registra um aviso por item e marco e enfileira os e-mails. |
| Fluxos alternativos | A1 (passo 3): O item já foi avisado a 30 dias e agora está a 7 dias, ou vencido. O sistema o inclui de novo, com o marco mais grave.<br>A2 (passo 3): O item aparece pela primeira vez já vencido. O sistema o avisa só como vencido, e não como 30 dias nem 7 dias.<br>A3 (passo 4): O gestor renova a validade (UC-403) ou edita o item (UC-401), e a validade muda. Como os avisos são registrados por validade, o item volta a ser avisado a partir do marco que valer para a data nova. |
| Fluxos de exceção | E1 (passo 5): Não há nenhum usuário ativo com e-mail e a função `conhecimento.gerenciar`. O sistema não registra nem enfileira nada, anota no servidor que o aviso foi adiado e tenta de novo no ciclo seguinte.<br>E2 (passo 4): A tarefa roda duas vezes sobre a mesma instituição. Na segunda vez, todos os itens já têm aviso registrado, e o sistema não enfileira e-mail. Se as duas rodadas acontecem ao mesmo tempo, o banco recusa o registro repetido de item, validade e marco, e a gravação inteira cai, sem e-mails repetidos.<br>E3 (passo 6): O SMTP falha. O e-mail sai pela fila, em até 5 tentativas, com espera de 2, 4, 8 e 16 minutos entre elas (RNF-09, BR-J1). Depois da quinta falha, o sistema desiste e registra o erro no servidor. O registro do aviso permanece, então o mesmo marco não é reenviado, e o item volta a ser avisado quando atingir um marco mais grave.<br>E4 (passo 2): Ocorre um erro inesperado ao processar a instituição. O agendador registra o erro, segue com as demais e tenta de novo no ciclo seguinte (BR-J1). |
| Pós-condições | Cada item avisado tem um registro do marco para a validade atual, e cada destinatário tem um e-mail na fila. Os artigos e os documentos não mudam: o item vencido continua ativo, mas o assistente não o usa (BR-C7). Em E1, E2 e E4, nada muda. |
| Requisitos e regras relacionados | RF-605, RF-606, RNF-09, BR-C7, BR-C9, BR-J1 |

Fonte: elaborado pelos autores com base no código do produto (2026).
