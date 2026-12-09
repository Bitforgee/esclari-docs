# Arquitetura da solução

Este capítulo mostra como o Esclari é estruturado: a situação atual e a proposta, as camadas da solução, as classes do domínio, os modelos de dados, as tecnologias e a hospedagem.

## Arquitetura atual e proposta

Hoje não existe um sistema de atendimento. Os alunos falam com a coordenação pelo WhatsApp, por e-mail e pelo AVA, e nada disso fica registrado. Os pedidos não são separados por assunto, e não há dados sobre o que os alunos mais perguntam. Na semana anterior à segunda entrevista, foram cerca de 256 mensagens: 171 pelo WhatsApp, 70 por e-mail e 15 pelo AVA. A coordenadora atende uma demanda do começo ao fim, e as outras esperam. O que mais toma tempo é encontrar os dados do aluno, como curso e semestre. A Figura 1.1, no capítulo de contexto, mostra esse processo atual.

A arquitetura implementada coloca o Esclari entre o aluno e os setores. O aluno faz a pergunta em uma aplicação web progressiva, e o assistente procura a resposta nos artigos e nos documentos publicados pela instituição. Se a resposta não resolver, a conversa vira um chamado registrado, com protocolo, que segue para o setor responsável já com a transcrição, o curso e o semestre do aluno. O atendente trata o chamado no mesmo sistema. Cada passo fica no histórico com autor, data e hora, e o gestor acompanha os indicadores.

A diferença é que hoje não há software no caminho: a mensagem vai de uma pessoa para outra e fica presa no canal em que chegou. Na arquitetura implementada, todo pedido passa por um servidor e fica gravado em um banco de dados, e por isso pode ser roteado, acompanhado e medido. O atendimento pelo WhatsApp fica fora do produto mínimo viável, então os canais atuais continuam existindo durante o piloto. A proposta de outubro foi detalhada durante o desenvolvimento, e este capítulo descreve o que foi construído.

## Visão geral da arquitetura

A Figura 5.1 mostra os componentes do Esclari e as interfaces entre eles, e a Figura 5.2 mostra onde cada parte roda. O front-end é uma aplicação web progressiva que usa duas interfaces da API: HTTP/JSON e tempo real (SignalR). A API é um só componente, `Esclari.Api`, dividido em sete fatias (Acesso, Instituições, Assistente, Chamados, Conhecimento, Administração e Indicadores) sobre um domínio compartilhado, `Dados`. Para funcionar, a API requer seis interfaces: banco de dados SQL, armazenamento de objetos (S3), envio de e-mail (SMTP), Web Push, provedor de IA e conversão de PDF. As fontes editáveis das duas figuras estão em `src/diagramas/arquitetura.puml` e `src/diagramas/implantacao.puml` (PlantUML).

Figura 5.1 — Diagrama de componentes do Esclari

![Diagrama de componentes do Esclari: o front-end PWA usa as interfaces HTTP/JSON e tempo real da API Esclari.Api, que requer SQL, S3, SMTP, Web Push, provedor de IA e conversão de PDF](diagramas/arquitetura.png)

Fonte: elaborado pelos autores (2026).

Figura 5.2 — Diagrama de implantação do Esclari

![Diagrama de implantação do Esclari: o navegador acessa o contêiner da API, que fala com os contêineres do PostgreSQL, do MinIO, do Docling e do Mailpit e com o provedor de IA, o serviço Web Push e o servidor SMTP](diagramas/implantacao.png)

Fonte: elaborado pelos autores (2026).

**Front-end e PWA.** É uma SPA em React 19, criada com Vite e TypeScript, com Tailwind e componentes Radix. A aplicação é instalável no celular e no computador (RNF-01): o manifesto é entregue pela API para cada instituição, e o *service worker* é próprio, escrito com Workbox. A interface ajusta o *layout* à largura da tela (RNF-02) e fica em português do Brasil (RNF-07). O front-end não acessa o banco nem os serviços externos: ele só conversa com a API.

**Comunicação e tempo real.** O front-end chama a API em HTTP, com corpo em JSON, e a sessão viaja em um *cookie*. A API escuta em HTTP na porta 8080; como o *cookie* é sempre seguro (RNF-15), o acesso real exige HTTPS, que fica a cargo da hospedagem de produção. Para atualizar as telas de chamado sem recarregar, a API mantém um canal de tempo real (SignalR, que usa WebSocket quando disponível) e o front-end consulta a API de reserva a cada 15 s sem conexão e a cada 60 s com conexão (RNF-09).

**API e fatias.** É uma ASP.NET Core Web API, em C# sobre o .NET 10. Cada fatia reúne as rotas, os comandos e as consultas de um assunto, e cada comando ou consulta tem o seu tratador, ligado pelo Mediator. As regras de negócio ficam no domínio, em `Dados/`, e os controles de acesso são verificados no servidor, e não apenas na interface (RNF-05, RNF-13): a API exige usuário autenticado em toda rota, salvo as exceções do RNF-05. O isolamento por instituição é aplicado em toda consulta e em toda gravação (RNF-21).

**Agendador.** Dentro do mesmo processo da API roda um agendador que acorda a cada 60 s. Ele abandona conversas paradas, lembra o aluno que está sendo aguardado, resolve o chamado sem resposta do aluno, fecha o resolvido sem confirmação, sobe o chamado por prazo e avisa atrasos e validades (UC-601 a UC-607) e também entrega as filas de e-mail e de *push* e gera os vetores dos trechos da base de conhecimento.

**Banco de dados.** O PostgreSQL 18, com a extensão pgvector, guarda os usuários, os setores, as categorias, os fluxos, os artigos e os documentos com as suas versões, as conversas, os chamados, as mensagens e os eventos do histórico, conforme a seção "Modelo lógico". Guarda também os vetores dos trechos dos artigos e dos documentos, que servem à busca do assistente. A aplicação não oferece nenhum meio de alterar ou apagar mensagens, eventos, versões e anexos (RNF-06).

**Armazenamento de objetos.** Os anexos das conversas e dos chamados e os PDF da base de conhecimento ficam em um armazenamento compatível com S3 (MinIO), em pastas prefixadas pela instituição (RNF-21) e em um *bucket* que mantém as versões (RNF-06). O banco guarda o nome, o tipo, o tamanho e a chave de cada arquivo.

**Provedor de IA.** A API fala com o provedor em dois pedidos: o *embedding* da pergunta e a geração da resposta. O provedor padrão é a OpenAI. Antes do envio, a API troca e-mails e sequências de oito ou mais dígitos por marcas (RNF-18), e envia ao provedor as últimas mensagens da conversa junto com os trechos de artigos e documentos vigentes, que são a única base permitida para a resposta (RF-202). Os anexos da conversa também vão ao provedor, e o aluno vê um aviso sobre esse uso antes da primeira mensagem (RNF-03). Se o provedor falhar, a resposta é o texto fixo de "não encontrei" e a oferta do atendente (RNF-22).

**E-mail com fila.** A API grava o e-mail em uma fila no banco, na mesma gravação do evento, e o agendador o envia por SMTP, com até cinco tentativas (RNF-09). O aluno recebe e-mail a cada resposta pública da equipe, na marcação de duplicado, na resolução e no lembrete, e nunca por nota interna (RF-416).

**Web Push.** Quem aceita as notificações no navegador recebe também um aviso *push* nos mesmos casos, quando o Web Push está configurado, enviado pelo agendador pelo protocolo Web Push com chaves VAPID (RNF-09). As demais mudanças aparecem na tela em tempo real.

**Conversão de PDF (opcional).** A base de conhecimento aceita documentos em PDF. A API lê o texto do PDF e, se um servidor Docling estiver configurado, usa-o para ler por OCR o PDF sem texto. Sem o Docling, o PDF sem texto é recusado na base.

Além do produto mínimo viável, o código também traz a área do operador da plataforma, o acesso por MCP, a entrada pelo Moodle, a troca do provedor de IA por instituição e a aparência da instituição. Esses itens não fazem parte desta documentação e estão listados na nota "Além do MVP no código", no fim do capítulo.

Um exemplo mostra o caminho de uma pergunta (Figuras 5.4 e 5.5). O aluno escreve no front-end, que envia a mensagem à API. A API confere a sessão e o limite de mensagens, mascara o texto, gera o *embedding* da pergunta, busca no PostgreSQL os cinco trechos mais próximos entre as fontes vigentes e consulta o provedor de IA. Se a resposta passa na conferência, a API grava a mensagem e uma cópia da resposta exibida (RF-209) e devolve a resposta ao front-end em JSON. Se o aluno pedir um atendente, a API abre o chamado com o protocolo ESC-NNNNNN, define o setor pelo fluxo da categoria (RF-501) e registra o evento no histórico.

O código do produto (API e front-end) fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari). O protótipo visual (capítulo 4, código em `src/prototipo/`) não segue esta arquitetura: ele roda só no navegador, com dados simulados no `localStorage`, sem back-end, sem IA e sem autenticação real.

## Diagramas de sequência

Os diagramas de sequência mostram o caminho de uma requisição pelas camadas da Figura 5.1, do usuário até o banco de dados e os serviços externos, e de volta. Eles detalham a entrada no sistema e os casos de uso do fluxo principal. As mensagens são as operações de cada passo, e não as rotas HTTP, que estão no Quadro 5.3. Os fragmentos `alt`, `opt` e `loop` separam os caminhos alternativos e de exceção das especificações de casos de uso, e a seta de ponta aberta é a mensagem assíncrona.

A Figura 5.3 mostra o caso de uso Entrar no sistema (UC-101). O usuário informa a instituição, o CPF e a senha, e a API aceita até 5 tentativas por minuto do mesmo IP (RNF-19): acima disso responde 429, e dados mal formados voltam com 400. Com os dados bem formados, a API busca o usuário e confere a senha com o *hash* guardado (RNF-15). Se a instituição, o CPF, a senha ou a conta não conferem, ou se a conta está inativa, a resposta é sempre a mesma, 401 "CPF ou senha inválidos." (RF-101); sem usuário, a API compara a senha com um *hash* fictício, para a resposta não revelar se o CPF existe. Quem ativou a verificação em duas etapas (UC-103) recebe uma etapa de 5 minutos, em um cookie próprio, e informa o código do aplicativo ou um código de recuperação; quem não ativou entra direto. A sessão é o cookie `esclari.auth`, HttpOnly, seguro e SameSite Strict, que cai após 1 hora sem uso ou 8 horas depois da entrada (RNF-15). O tipo e as funções do usuário aparecem só na resposta do login (RNF-16), e por isso os demais diagramas começam com o perfil já identificado.

Figura 5.3 — Diagrama de sequência de Entrar no Esclari

![Diagrama de sequência de Entrar no Esclari: o usuário informa instituição, CPF e senha; a API confere a conta no banco, pede o código da verificação em duas etapas quando a conta a tem e abre a sessão em cookie](diagramas/sequencia-login.png)

Fonte: elaborado pelos autores (2026).

A Figura 5.4 mostra o caso de uso Conversar com o assistente (UC-201), com os anexos do UC-202. A API recusa a mensagem acima de 10 por minuto do usuário (429), com o texto fora de 1 a 1000 caracteres (400), com a conversa encerrada ou já cheia (409) e com anexo grande demais ou de tipo não aceito (413 e 415) (RF-201, RF-206). Aceita a mensagem, a API guarda os anexos no armazenamento S3 e a mensagem no banco, mascara o texto (RNF-18) e pede ao provedor de IA o *embedding* da consulta. Com o vetor, o banco devolve até 5 trechos de fontes vigentes, ou seja, as versões atuais de artigos e documentos ativos, dentro da validade (RF-202). Se as últimas 10 mensagens têm anexos, a API os baixa do S3: as mensagens e os anexos da conversa vão ao provedor, e só o texto é mascarado (RNF-03, RNF-18).

Se o *embedding*, a busca ou a leitura dos anexos falha, ou se o provedor falha, passa de 20 segundos ou devolve um tipo desconhecido, a API rebaixa a resposta para `sem_base`: o aluno vê o texto fixo de "não encontrei" e o destaque de "Falar com atendente" (RF-204, RNF-22). Quando o provedor responde, a API classifica a saída em um de cinco tipos: `resposta`, que só segue se as fontes citadas existem, os trechos aparecem literalmente nelas e os links e números vêm delas (RF-202); `pergunta`, de esclarecimento (RF-203); `transferir`; `fora_do_escopo`, inclusive quando o texto traz código (RF-205); e `sem_base`, que também recebe a resposta cuja conferência reprova. Por fim, a API grava a resposta com o tipo, as citações e a categoria sugerida (RF-209).

Figura 5.4 — Diagrama de sequência de Conversar com o assistente

![Diagrama de sequência de Conversar com o assistente: a API grava a mensagem, gera o embedding, busca até 5 trechos de fontes vigentes, pede a resposta ao provedor de IA e classifica a saída em um de cinco tipos](diagramas/sequencia-rag.png)

Fonte: elaborado pelos autores (2026).

A Figura 5.5 mostra o caso de uso Falar com atendente (UC-203). Quando o aluno pede o atendente, a API devolve as matrículas ativas e as opções de assunto. O front-end só pergunta a matrícula se há mais de uma ativa (UC-205, RF-303) e só pergunta o assunto se o assistente ficou em dúvida (UC-204, RF-302). O chamado só nasce depois que o aluno confirma (RF-301); se ele volta à conversa, nada é criado. Na confirmação, se a conversa já tem chamado, a API devolve o mesmo número e o mesmo setor (RF-307); se a matrícula é inválida ou o assunto não foi escolhido, responde 400. No primeiro pedido, a API define a categoria na ordem ALUNO, IA, ARTIGO e PADRAO (RF-304), roteia pelo fluxo da categoria (Figura 5.7) e grava o chamado Aberto, sem responsável (F1). O número ESC-NNNNNN sai de um contador da instituição, atualizado na mesma transação, para não haver buracos (RF-306). A abertura não envia e-mail nem *push*: só avisa a fila do setor, em tempo real, depois da gravação. O pedido de atendimento direto (RF-308) não passa pela conversa e não aparece neste diagrama.

Figura 5.5 — Diagrama de sequência de Falar com atendente

![Diagrama de sequência de Falar com atendente: o aluno escolhe matrícula e assunto e confirma; a API define a categoria, roteia pelo fluxo, numera e grava o chamado e avisa a fila do setor em tempo real](diagramas/sequencia-chamado.png)

Fonte: elaborado pelos autores (2026).

A Figura 5.6 junta os casos de uso Consultar a fila do setor (UC-301), Assumir o chamado (UC-302), Responder ou registrar nota (UC-303), Resolver o chamado (UC-305) e Confirmar ou rejeitar a resolução (UC-208). A API só devolve os chamados dos setores do atendente, do mais antigo ao mais novo (RF-403, RNF-13). Ao assumir, o atendente passa a ser o responsável, e o chamado vai para Em atendimento (F2, RF-404). Toda gravação no chamado confere a versão do registro (`xmin`): se outra pessoa gravou antes, a API responde 409 e pede para recarregar (RNF-20). A nota interna fica só no histórico e não avisa o aluno (RF-416). A resposta pública e a resolução (F5) gravam o e-mail e o *push* na fila na mesma transação do evento, e o agendador, a cada 60 segundos, envia os pendentes ao servidor SMTP e ao serviço de Web Push, com até 5 tentativas por aviso. Depois da resolução, o aluno confirma, e o chamado fecha (F7), ou rejeita, com motivo e dentro do prazo, e o chamado volta a Em atendimento ou a Aberto (F6, RF-408). A cada mudança, a API avisa o front-end em tempo real, para atualizar a tela.

Figura 5.6 — Diagrama de sequência de Atender o chamado

![Diagrama de sequência de Atender o chamado: o atendente consulta a fila, assume, responde, registra nota e resolve; a API enfileira e-mail e push, o agendador os envia e o aluno confirma ou rejeita a resolução](diagramas/sequencia-atendimento.png)

Fonte: elaborado pelos autores (2026).

## Roteamento por fluxo

O roteamento decide o setor e a etapa do chamado quando ele é aberto e quando o prazo da etapa vence. A Figura 5.7 mostra o algoritmo. Cada categoria pode ter um fluxo publicado (RF-503, RF-505): uma lista de caminhos, cada um com condições de curso, semestre, turno e modalidade e de 1 a 5 etapas, cujo destino é um setor, a coordenação do curso ou a liderança de semestre. Vence o primeiro caminho cujas condições casam com a matrícula, e o último caminho é o padrão (RF-501). A API tenta, em ordem, o caminho escolhido do fluxo da categoria, sem voltar ao padrão desse fluxo, o caminho escolhido do fluxo geral de "Não classificado" e o caminho padrão do fluxo geral (RF-502).

Uma etapa é pulada quando não resolve um setor: setor fixo inativo, curso sem coordenação, semestre sem liderança ou liderança que só pede ciência com chamado sem conversa. Se nenhuma etapa resolve, o chamado vai para o último setor do caminho padrão do fluxo geral, sem fluxo e sem etapa. Se a instituição não tem o fluxo geral, o roteamento termina em erro, que o diagrama mostra como fim de fluxo, e não como fim da atividade. Com fluxo e etapa, o prazo da etapa passa a contar. Quando ele vence com o chamado Aberto ou Em atendimento e sem resposta pública da equipe na etapa, o agendador sobe o chamado para a etapa seguinte que resolve um setor (UC-605, RF-506); nessa subida a liderança de semestre é pulada, e a espera recomeça na nova etapa.

Figura 5.7 — Diagrama de atividades do roteamento por fluxo

![Diagrama de atividades do roteamento por fluxo: as tentativas de fluxo e de caminho, as etapas puladas, o destino final e a subida por prazo](diagramas/roteamento-por-fluxo.png)

Fonte: elaborado pelos autores (2026).

As fontes editáveis das Figuras 5.1 a 5.7 estão em `src/diagramas/` (`arquitetura.puml`, `implantacao.puml`, `sequencia-login.puml`, `sequencia-rag.puml`, `sequencia-chamado.puml`, `sequencia-atendimento.puml` e `roteamento-por-fluxo.puml`), com os PNG de mesmo nome em `docs/diagramas/`.

## Diagrama de classes

O domínio do Esclari tem 32 classes, que correspondem a 34 tabelas do banco: a tabela de junção `atendente_setor` e a `tipo_usuario_funcao` não são classes, como se explica adiante. As 32 classes numa só figura ficariam ilegíveis, então o diagrama se divide em três, uma por área: acesso e cadastros, com 10 classes (Figura 5.8), conversa, chamado e envio, com 11 (Figura 5.9), e conhecimento e fluxos, com 11 (Figura 5.10). Quando uma associação alcança uma classe de outra área, a figura a repete como uma caixa só com o nome, sem atributos nem operações.

Toda classe, exceto Instituicao, pertence a uma instituição e tem o atributo `instituicaoId` (RNF-21). Para não desenhar 31 associações iguais, o atributo não aparece, e cada figura traz uma nota dizendo isso. Pelo mesmo motivo, os atributos que são chaves estrangeiras, os que terminam em `Id`, também ficam de fora: a ligação é a associação, com o papel e a multiplicidade. A única exceção é o `itemId` de AvisoValidade, que não é chave estrangeira: com o `tipo`, ele refere um artigo ou um documento. Os atributos são privados (-) e as operações são públicas (+). Cada operação vem de um caso de uso do Quadro 2.12 ou de uma transição do Quadro 2.6, e por isso o diagrama mostra o comportamento do domínio, e não só a estrutura das tabelas, como o professor pediu na aula de 07/10. Os tipos enumerados usados nos atributos estão no Quadro 5.1, mais adiante.

A Figura 5.8 traz o acesso e os cadastros. Usuario tem um TipoDeUsuario, e o tipo guarda a lista de funções que libera (`funcoes`), entre os 13 códigos do Quadro 2.9; no banco, essa lista é a tabela `tipo_usuario_funcao`. Um Usuario atende em nenhum ou vários Setores, e um Setor tem vários atendentes: essa associação é a tabela de junção `atendente_setor`, que não é classe porque não tem atributo próprio. A Matricula liga o aluno a um Curso e guarda o semestre e, quando a importação do CSV os traz, o turno e a modalidade (premissa Q19, Quadro 1.4); o chamado copia esse semestre ao ser aberto. Um Setor pode coordenar cursos e, quando tem curso e semestre juntos, é a liderança de uma turma (nota da figura). TokenAcesso guarda o *hash* do link de uso único para criar ou refazer a senha (RF-102), e CodigoRecuperacao guarda os até 10 códigos da verificação em duas etapas (RF-103). Instituicao guarda o número do último chamado (`ultimoNumeroChamado`) e os sete prazos que cada instituição pode ajustar; os vazios valem os padrões do Quadro 2.11 (BR-J8). As operações são de Usuario, que define e troca a senha (UC-102 e UC-104), ativa e remove a verificação em duas etapas (UC-103), é desativado (UC-502, F13), recebe o tipo e os setores (UC-501) e ganha matrículas (UC-504), e de TipoDeUsuario, que redefine nome e funções (UC-503). Setor, Categoria, Curso e RespostaPronta só são criados e alterados (UC-505), e por isso não têm operação. Duas operações existem no código e não têm caso de uso no capítulo 02, o que as deixa fora do diagrama: descartar o rascunho de um fluxo e reativar um usuário.

Figura 5.8 — Diagrama de classes: acesso e cadastros

![Diagrama de classes de acesso e cadastros: Instituicao, Usuario, TipoDeUsuario, Matricula, TokenAcesso, CodigoRecuperacao, Setor, Categoria, Curso e RespostaPronta](diagramas/classes-acesso-e-cadastros.png)

Fonte: elaborado pelos autores (2026).

A Figura 5.9 traz a conversa, o chamado e as filas de envio. A Conversa guarda as mensagens do aluno e as respostas do assistente (MensagemConversa). Cada resposta exibida fica com o texto, o que o modelo devolveu (`tipoDevolvido`), o tipo final, depois da conferência (`tipoFinal`), a categoria sugerida e as fontes citadas (CitacaoArtigo). Como as mensagens e as citações só recebem acréscimos, e a citação aponta para a versão do artigo, uma edição posterior do artigo não altera o histórico (RF-209, BR-B8). A citação tem ao menos uma de duas fontes, a versão do artigo ou o trecho de fonte (nota da figura), e `categoriaSugerida`, `categoriasAlternativas` e `trechosBuscados` guardam só identificadores, sem chave estrangeira. O Chamado tem composições com MensagemChamado (que recebe os Anexos) e com EventoChamado, e se liga ao Usuario em dois papéis, o solicitante e o responsável, e à Categoria em dois, a atual e a original, que é a categoria com que foi aberto e se mantém quando ele é reclassificado. Todo chamado nasce de exatamente uma conversa, e uma conversa gera no máximo um chamado (RF-307). A nota do Chamado registra a versão do registro, `xmin`, com que o banco recusa duas alterações simultâneas (RNF-20). EmailSaida e PushSaida são as filas de aviso ao aluno, e SubscricaoPush guarda o endereço do navegador de quem aceitou o Web Push (RNF-09). Nas associações com Usuario e Categoria que se repetem, o papel (solicitante, responsável, categoria, categoria original, aluno, autor, ator e dono) vai como nome da associação, no meio da linha, e não como rótulo da ponta, porque o PlantUML sobrepõe os rótulos de ponta quando várias associações chegam à mesma classe.

O Chamado concentra as mudanças de estado do Quadro 2.6: assumir (UC-302, F2), responder como aluno (UC-207, F4) e como equipe (UC-303 e UC-304, F2 e F3), anotar (UC-303), resolver (UC-305, F5), confirmar e rejeitar a resolução (UC-208, F7 e F6), cancelar (UC-209, F8), encaminhar (UC-306, F9), subir de etapa (UC-307 e UC-605, F10), reclassificar (UC-308), marcar como duplicado (UC-309, F11) e devolver à fila (UC-502, F13). As rotinas do agendador também são operações do Chamado: fechar por inatividade (UC-604, F7), lembrar o aluno (UC-602), resolver por falta de resposta (UC-603, F12) e marcar o atraso avisado (UC-606). A Conversa recebe as mensagens do aluno, avalia a resposta e encerra (UC-201), transfere para um atendente (UC-203, F1) e é abandonada por inatividade (UC-601).

Figura 5.9 — Diagrama de classes: conversa, chamado e envio

![Diagrama de classes de conversa, chamado e envio: Conversa, MensagemConversa, CitacaoArtigo, AnexoConversa, Chamado, MensagemChamado, Anexo, EventoChamado, EmailSaida, SubscricaoPush e PushSaida](diagramas/classes-conversa-e-chamado.png)

Fonte: elaborado pelos autores (2026).

A Figura 5.10 traz o conhecimento e os fluxos. Artigo e Documento têm versões imutáveis (VersaoArtigo e VersaoDocumento, em composição) e uma validade; a situação da validade (`/situacao`, atributo derivado) é calculada na leitura e nunca gravada (BR-C7). Cada versão se divide em trechos (TrechoFonte), com o texto e o vetor que a busca do assistente usa; a nota da figura diz que o vetor tem 1536 dimensões e que cada trecho pertence a exatamente uma versão, de artigo ou de documento. AvisoValidade guarda o marco de validade já avisado (BR-C9) e refere o item por tipo e `itemId`, sem chave estrangeira, o que a dependência tracejada e a nota mostram. Um artigo pode nascer de um chamado, e só há um por chamado (BR-C10). Cada Categoria tem no máximo um Fluxo, com versões publicadas imutáveis e um único rascunho (BR-E6); a VersaoFluxo tem até 10 caminhos (CaminhoFluxo), com condições de curso, semestre, turno e modalidade (CondicaoCaminho), e cada caminho tem de 1 a 5 etapas (EtapaFluxo, RF-503). As operações são do Artigo, que ganha versão (UC-401), é ativado e arquivado (UC-402) e tem a validade renovada (UC-403); do Documento, que ganha versão e é arquivado (UC-404) e tem a validade renovada (UC-403); e do Fluxo, que salva o rascunho (UC-506) e o publica (UC-508).

Figura 5.10 — Diagrama de classes: conhecimento e fluxos

![Diagrama de classes de conhecimento e fluxos: Artigo, VersaoArtigo, Documento, VersaoDocumento, TrechoFonte, AvisoValidade, Fluxo, VersaoFluxo, CaminhoFluxo, CondicaoCaminho e EtapaFluxo](diagramas/classes-conhecimento-e-fluxos.png)

Fonte: elaborado pelos autores (2026).

O Quadro 5.1 reúne os 20 tipos enumerados das três figuras, com o atributo que cada um tipa e os valores que o código aceita. A coluna "Garantia" diz o que impõe o valor: a API, quando só a aplicação o valida, ou o banco, quando há uma restrição CHECK ou um índice. As funções são as 13 do Quadro 2.9 e não se repetem aqui.

Quadro 5.1 — Tipos enumerados dos diagramas de classes

| Tipo | Atributo | Valores | Garantia |
| --- | --- | --- | --- |
| SistemaDoTipo | `tipo_usuario.sistema` | ALUNO, GESTOR, ATENDENTE; vazio nos tipos criados pela instituição | API; o banco só impede dois tipos do mesmo sistema na instituição (índice único parcial) |
| Funcao | `tipo_usuario_funcao.funcao` | Os 13 códigos de função do Quadro 2.9 | API; o banco só impede repetir a função no mesmo tipo (índice único) |
| SituacaoDaMatricula | `matricula.situacao` | ATIVA, INATIVA | API; só a importação do CSV a valida |
| Turno | `matricula.turno` | MATUTINO, VESPERTINO, NOTURNO, INTEGRAL | Banco: CHECK `ck_matricula_turno` |
| Modalidade | `matricula.modalidade` | PRESENCIAL, SEMIPRESENCIAL, EAD | Banco: CHECK `ck_matricula_modalidade` |
| EstadoChamado | `chamado.estado` | ABERTO, EM_ATENDIMENTO, AGUARDANDO_ALUNO, RESOLVIDO, FECHADO | API; só as transições do Quadro 2.6 (BR-F1) |
| MotivoFechamento | `chamado.motivo_fechamento` | CONFIRMADO, CANCELADO, DUPLICADO, FECHADO_AUTOMATICAMENTE | API |
| OrigemCategoria | `chamado.origem_categoria` | IA, ALUNO, ARTIGO, PADRAO | API |
| TipoMensagem | `mensagem_chamado.tipo` | PUBLICA, NOTA | API |
| TipoEvento | `evento_chamado.tipo` | CRIACAO, TRANSICAO, ATRIBUICAO, LEMBRETE, NOTA, RESPOSTA, ANEXO, ENCAMINHAMENTO, RECLASSIFICACAO, SUBIDA | API |
| DesfechoConversa | `conversa.desfecho` | RESOLVIDA_AUTOATENDIMENTO, TRANSFERIDA, ENCERRADA_PELO_ALUNO, ABANDONADA | API |
| AutorMensagem | `mensagem_conversa.autor` | ALUNO, ASSISTENTE | API |
| TipoDeResposta | `mensagem_conversa.tipo_devolvido` e `tipo_final` | `resposta`, `pergunta`, `sem_base`, `transferir`, `fora_do_escopo` (minúsculas no código) | API |
| EstadoArtigo | `artigo.estado` | RASCUNHO, ATIVO, ARQUIVADO | API |
| EstadoDocumento | `documento.estado` | ATIVO, ARQUIVADO | API |
| TipoDeItem | `aviso_validade.tipo` | ARTIGO, DOCUMENTO | API |
| MarcoDeValidade | `aviso_validade.marco` | EM_30_DIAS, EM_7_DIAS, VENCIDO | API |
| SituacaoDaValidade | Derivado de `valido_ate` | VIGENTE, VENCE_EM_BREVE, VENCIDO | Não é gravada; calculada na leitura (BR-C7) |
| DestinoDaEtapa | `etapa_fluxo.destino` | SETOR, COORDENACAO_CURSO, LIDERANCA_SEMESTRE | API |
| AtributoDaCondicao | `condicao_caminho.atributo` | CURSO, SEMESTRE, TURNO, MODALIDADE | Banco: CHECK `ck_condicao_caminho_atributo` |

Fonte: elaborado pelos autores (2026).

## Modelo conceitual

Os dois modelos de dados a seguir, o conceitual e o lógico, usam notação de ER (Chen no conceitual, pé de galinha no lógico) e não são UML; o diagrama de classes das Figuras 5.8 a 5.10 é o desenho UML do mesmo domínio.

O modelo conceitual segue a mesma divisão em três áreas, nas Figuras 5.11, 5.12 e 5.13, e está na notação de Chen: as entidades são retângulos, os relacionamentos são losangos e o identificador de cada entidade aparece sublinhado (o `Id`, ou o `Numero` no chamado). Para a figura caber, cada entidade traz só o identificador, e os demais atributos estão no diagrama de classes e no modelo lógico. As entidades de outra área aparecem sem o identificador, e é assim que se distinguem das da própria área. Como no diagrama de classes, `instituicao_id` não é desenhado.

A cardinalidade tem o formato (mínimo, máximo), e o par ao lado de uma entidade diz quantas ocorrências dela se ligam a uma ocorrência da outra entidade. Em TIPO_USUARIO –(1,1)– CLASSIFICA –(0,n)– USUARIO, cada usuário tem exatamente um tipo, e um tipo pode ter nenhum ou vários usuários. O mínimo vem de a chave estrangeira ser obrigatória ou não, e o máximo 1 do lado oposto vem de um índice único na chave estrangeira. O mínimo 1 do lado "muitos", como (1,n), só aparece onde o diagrama de classes já diz 1..*, que é a conversa e as suas mensagens e o artigo, o documento e o fluxo com as suas versões, e vem de regra da API, e não do banco.

Na Figura 5.11, o relacionamento ATENDE é o muitos-para-muitos entre USUARIO e SETOR (a tabela `atendente_setor` não é uma entidade), COORDENA liga o SETOR aos cursos que ele coordena, e LIDERA_TURMA, com o atributo `Semestre`, liga o curso e o semestre ao setor da liderança. A tabela `tipo_usuario_funcao` não aparece, porque as funções do tipo são um atributo multivalorado, que está no diagrama de classes.

Figura 5.11 — Modelo conceitual de dados: acesso e cadastros

![Modelo conceitual de acesso e cadastros na notação de Chen](diagramas/modelo-conceitual-acesso-e-cadastros.png)

Fonte: elaborado pelos autores (2026).

Na Figura 5.12, cada conversa gera no máximo um chamado (GERA, RF-307), e cada chamado fica em exatamente um setor (ESTA_EM). SOLICITA e ASSUME ligam o CHAMADO ao usuário que o abriu e ao que o atende. ENQUADRA e ENQUADRA_NA_ABERTURA o ligam à categoria atual e à categoria com que foi aberto, que se mantém quando ele é reclassificado. A CITACAO_ARTIGO refere uma versão de artigo (REFERE_VERSAO) ou um trecho de fonte (REFERE_TRECHO), as duas opcionais; a regra "ao menos uma" está na Figura 5.9. EMAIL_SAIDA, a fila de e-mails, não tem relacionamento.

Figura 5.12 — Modelo conceitual de dados: conversa, chamado e envio

![Modelo conceitual de conversa, chamado e envio na notação de Chen](diagramas/modelo-conceitual-conversa-e-chamado.png)

Fonte: elaborado pelos autores (2026).

Na Figura 5.13, VERSIONA_ARTIGO, VERSIONA_DOCUMENTO e VERSIONA_FLUXO ligam cada item às suas versões, e cada trecho de fonte pertence a uma versão de artigo (DIVIDE_ARTIGO) ou de documento (DIVIDE_DOCUMENTO). Cada categoria tem no máximo um fluxo (TEM_FLUXO), e um chamado dá origem a no máximo um artigo (ORIGINA, BR-C10). A ETAPA_FLUXO fica num caminho (PERCORRE) e aponta o setor de destino quando o destino é um setor fixo (ATENDE_ETAPA). AVISO_VALIDADE não tem relacionamento, porque refere o item por tipo e identificador. Os limites de 10 caminhos por fluxo e de 5 etapas por caminho (RF-503) ficam no texto, e não na figura.

Figura 5.13 — Modelo conceitual de dados: conhecimento e fluxos

![Modelo conceitual de conhecimento e fluxos na notação de Chen](diagramas/modelo-conceitual-conhecimento-e-fluxos.png)

Fonte: elaborado pelos autores (2026).

## Modelo lógico

As Figuras 5.14, 5.15 e 5.16 mostram o modelo lógico para o banco de dados PostgreSQL, uma figura por área, com as 34 tabelas do MVP: 12, 11 e 11. As colunas, os tipos e a obrigatoriedade vêm do estado final do banco do produto, e não de um modelo desenhado à parte. Cada tabela lista as colunas com o tipo, e o asterisco marca as colunas obrigatórias (NOT NULL). Abaixo da linha vêm as chaves únicas (UK), com o filtro quando são parciais, e as restrições CHECK (CK), com o nome que têm no banco; as colunas usadas para detectar alteração simultânea levam a marca «token de concorrência». Cada chave estrangeira tem a sua própria ligação, na notação pé de galinha: o lado da tabela referenciada mostra se a referência é obrigatória ou opcional, e o outro lado mostra quantas linhas podem apontar para ela, no máximo uma quando a chave estrangeira tem índice único, como em `chamado.conversa_id`. Quando duas ligações unem as mesmas tabelas, a linha traz o nome da coluna, como `solicitante_id` e `responsavel_id` ou `categoria_id` e `categoria_original_id`, em `chamado`.

Uma exceção simplifica a leitura: toda tabela, menos `instituicao`, tem a coluna `instituicao_id`, e as 33 ligações para `instituicao` não são desenhadas; cada figura traz uma nota dizendo isso. Uma tabela de outra área que uma ligação alcança aparece só com a chave primária e a marca «outra figura».

Figura 5.14 — Modelo lógico de dados: acesso e cadastros

![Modelo lógico de acesso e cadastros para o PostgreSQL, com uma ligação por chave estrangeira](diagramas/modelo-logico-acesso-e-cadastros.png)

Fonte: elaborado pelos autores (2026).

Figura 5.15 — Modelo lógico de dados: conversa, chamado e envio

![Modelo lógico de conversa, chamado e envio para o PostgreSQL, com uma ligação por chave estrangeira](diagramas/modelo-logico-conversa-e-chamado.png)

Fonte: elaborado pelos autores (2026).

Figura 5.16 — Modelo lógico de dados: conhecimento e fluxos

![Modelo lógico de conhecimento e fluxos para o PostgreSQL, com uma ligação por chave estrangeira](diagramas/modelo-logico-conhecimento-e-fluxos.png)

Fonte: elaborado pelos autores (2026).

Algumas regras dos requisitos ficam garantidas pelo próprio banco. O número do chamado é único por instituição (`instituicao_id` e `numero`) e sai do contador `ultimo_numero_chamado` da instituição, que sobe na mesma transação da abertura; ele não vem de uma sequência do banco (RF-306, BR-D5). A chave única em `chamado.conversa_id` impede que uma conversa tenha mais de um chamado, até quando dois pedidos chegam juntos (RF-307). O CPF e o e-mail do usuário são únicos por instituição. Cada categoria tem um só fluxo (`ux_fluxo_categoria`) e cada fluxo tem um só rascunho (`ux_versao_rascunho`) (BR-E6); cada versão tem um só caminho padrão (`ux_caminho_fluxo_padrao`), e um chamado dá origem a no máximo um artigo (BR-C10). Duas pessoas que alteram o mesmo chamado ao mesmo tempo são separadas pela versão do registro, a coluna `xmin` (RNF-20), e `versao_fluxo.publicada_em` e `push_saida.enviado_em` também são tokens de concorrência. A busca do assistente usa a coluna `trecho_fonte.embedding`, do tipo `vector(1536)`, com um índice HNSW por distância de cosseno. Gatilhos do banco recusam alteração e exclusão nas sete tabelas de histórico (`mensagem_conversa`, `citacao_artigo`, `versao_artigo`, `mensagem_chamado`, `evento_chamado`, `anexo` e `versao_documento`, RNF-06), deixam o trecho de fonte mudar só no vetor ainda vazio e nas tentativas e impedem a troca do `slug` da instituição. Esses gatilhos são criados por SQL nas migrações do banco e por isso não aparecem nas figuras.

O que não é garantia do banco é da API: o filtro global por instituição e a recusa de gravar registro de outra (RNF-21), a validação do CPF, os limites da descrição (300 caracteres) e dos exemplos (5, de até 120 caracteres cada) da categoria, a existência de uma única categoria padrão, que não é renomeada nem desativada, a situação da matrícula (ATIVA ou INATIVA, que só a importação do CSV valida) e as enumerações marcadas "API" no Quadro 5.1. A tabela `etapa_fluxo` guarda duas chaves, `caminho_fluxo_id` e `versao_fluxo_id`, e o modelo conceitual só liga a etapa ao caminho, porque a versão se obtém por ele.

O banco não tem coluna nem índice de triagem. "Triagem" é só o nome do setor de partida que o produto cria junto com a instituição, para receber o fluxo geral de "Não classificado" (RF-502).

Nove tabelas do banco ficam fora das figuras: `operador_plataforma` e `auditoria_plataforma` (a área do operador da plataforma), `plataforma_moodle`, `vinculo_moodle` e `lti_lancamento` (a entrada pelo Moodle), `token_mcp` (o acesso por MCP), `configuracao_ia` (a troca do provedor de IA por instituição) e `imagem_instituicao` (a aparência da instituição). Em `instituicao`, as 11 colunas de aparência (nome curto, cor, textos de entrada e do assistente e contato) também ficam de fora. A tabela `usuario_papel` é legada: o código ainda a declara, mas a API não a lê nem a grava. Todas estão fora do recorte do MVP e serão descritas no anexo "Além do MVP", que o fechamento da documentação cria.

As fontes editáveis dos diagramas, em PlantUML, ficam em `src/diagramas/`: `classes-acesso-e-cadastros.puml`, `classes-conversa-e-chamado.puml`, `classes-conhecimento-e-fluxos.puml`, `modelo-conceitual-acesso-e-cadastros.puml`, `modelo-conceitual-conversa-e-chamado.puml`, `modelo-conceitual-conhecimento-e-fluxos.puml`, `modelo-logico-acesso-e-cadastros.puml`, `modelo-logico-conversa-e-chamado.puml` e `modelo-logico-conhecimento-e-fluxos.puml`, com os PNG de mesmo nome em `docs/diagramas/`.

## Tecnologias utilizadas

O Quadro 5.2 lista as tecnologias do protótipo visual, as do produto implementado e as ferramentas de documentação. As versões do produto são as dos arquivos `Esclari.Api.csproj`, `Esclari.Api.Tests.csproj`, `web/package.json`, `docker-compose.yml` e `Dockerfile` do repositório do produto, no *commit* `65fa99d`. Só entram tecnologias que o código usa.

Quadro 5.2 — Tecnologias utilizadas

| Camada | Tecnologia | Uso |
| --- | --- | --- |
| Protótipo visual | HTML5 semântico | Estrutura das telas |
| Protótipo visual | CSS3 | *Design tokens*, temas claro e escuro e *layout* responsivo |
| Protótipo visual | JavaScript ES6+, com módulos nativos e sem *framework* | Navegação, regras simuladas e dados no `localStorage` do navegador |
| Protótipo visual | Bootstrap 5.3.3 e Bootstrap Icons 1.11.3, em arquivos locais | Componentes e ícones; o protótipo funciona *offline*, sem CDN |
| Testes do protótipo | Node.js (só a biblioteca padrão) e Google Chrome em modo *headless* | Testes unitários, de integração, de navegação, ponta a ponta, de console e de acessibilidade |
| Front-end | React 19.3.1, TypeScript 6.0.3 e Vite 8.3.5 | SPA/PWA instalável (RNF-01) |
| Front-end (PWA) | vite-plugin-pwa 2.0.0 e Workbox 7.4.1 (core, precaching e routing) | Manifesto e *service worker* próprio (`sw.ts`, modo `injectManifest`) |
| Front-end (dados e rotas) | TanStack Query 5.105.3, TanStack Table 8.21.3, React Router 8.5.1, React Hook Form 7.91.0 e Zod 4.6.7 | Consultas à API, tabelas, rotas e validação de formulários |
| Front-end (interface) | Tailwind CSS 4.3.4, Radix UI 1.8.1, lucide-react 1.66.0 e Tiptap 3.32.2 | Estilo, componentes acessíveis, ícones e editor de texto dos artigos |
| Front-end (tempo real) | @microsoft/signalr 10.0.11 | Cliente do canal de tempo real |
| Back-end | ASP.NET Core Web API, C# e .NET 10 (`net10.0`) | API com *minimal APIs* em fatias; o código fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari) |
| Back-end (mediação) | Mediator 3.0.2 (Mediator.Abstractions e Mediator.SourceGenerator) | Casos de uso como comandos e consultas, ligados em tempo de compilação |
| Back-end (dados) | Npgsql.EntityFrameworkCore.PostgreSQL 10.0.3, Pgvector.EntityFrameworkCore 0.3.0 e Microsoft.EntityFrameworkCore.Design 10.0.4 | Acesso ao PostgreSQL, busca vetorial e migrações |
| Banco de dados | PostgreSQL 18, com a extensão pgvector 0.8.7 (imagem `pgvector/pgvector:0.8.7-pg18-trixie`) | Persistência do modelo lógico e busca por similaridade dos trechos das fontes |
| Armazenamento | MinIO, em imagem Chainguard fixada por *digest*, e AWSSDK.S3 4.0.104.8 | Arquivos dos anexos, compatíveis com o protocolo S3 |
| E-mail | MailKit 4.18.2 (SMTP); Mailpit no desenvolvimento | Envio dos avisos ao aluno, com fila e tentativas (RNF-09) |
| Web Push | Lib.Net.Http.WebPush 3.3.1 | Notificações do navegador, com chaves VAPID (RNF-09) |
| Leitura de PDF | PdfPig 0.1.16; docling-serve-cpu v1.40.0, opcional | Texto dos documentos PDF da base de conhecimento |
| Serviço externo | Provedor de IA: OpenAI (`gpt-6-luna` e `text-embedding-3-small`) ou Google (`gemini-3.1-flash-lite` e `gemini-embedding-001`), pela configuração | Conversa do assistente e *embeddings* (RNF-03) |
| Testes do produto | xUnit v3 3.2.2 e Microsoft.NET.Test.Sdk 18.11.0; Vitest 5.0.5, Testing Library (react 16.3.3, user-event 14.6.8 e jest-dom 7.0.1), jsdom 30.1.3 e Playwright 1.64.1 | Testes do back-end e do front-end |
| Build e contêineres | Node 24 (Alpine), SDK .NET 10 e ASP.NET 10, em um Dockerfile de três estágios; Docker Compose | Compilação e execução local |
| Documentação e diagramas | Markdown e PlantUML | Documentos e diagramas, com a fonte de cada diagrama em `src/diagramas/` |
| Versionamento e publicação | Git, GitHub, GitHub Actions e GitHub Pages | Repositórios públicos (RNF-10) e publicação do protótipo |
| Ambiente de desenvolvimento | Kiro IDE | Desenvolvimento do protótipo visual |

Fonte: elaborado pelos autores (2026).

A escolha do ASP.NET Core se apoia na seção 2.1.4 do Manual do PEI, que aceita outras tecnologias além de PHP, Java e Node.js (UNIVAG, 2026). O PostgreSQL é um banco relacional, e isso combina com o modelo de dados do Esclari. As tabelas têm muitas relações entre si, e várias regras dos requisitos ficam garantidas por recursos do banco: chaves estrangeiras e únicas, o contador por instituição do número ESC-NNNNNN e a versão do registro (`xmin`) que detecta a edição simultânea de um chamado. A extensão pgvector põe a busca por similaridade no mesmo banco, sem um serviço à parte. Na aula de 06/10, o professor lembrou que o banco relacional é o mais indicado quando os dados mudam com frequência e há relações entre vários registros.

## API e tempo real

A API do produto expõe 88 rotas do MVP, em 22 grupos de prefixo, todas sob `/api`. O Quadro 5.3 resume os grupos por fatia: o prefixo, o número de rotas, quem as chama, o limite de requisições por minuto (RNF-19) e os casos de uso que elas atendem. Toda rota exige sessão (RNF-05), menos as de entrada e a consulta pública da instituição, e o servidor confere a função da pessoa em cada requisição, e não só a interface (RNF-13). As funções entre parênteses são os códigos do sistema de permissões.

Quadro 5.3 — Rotas da API por fatia

| Fatia | Prefixo | Rotas | Quem chama | Limite por minuto | UC |
| --- | --- | --- | --- | --- | --- |
| Acesso | `/api/auth` | 10 | Qualquer pessoa, nas 5 rotas anônimas (entrar, primeiro acesso, definir a senha, código e sair); o usuário com sessão, nas demais | `auth`: 5 por IP, em 6 rotas (entrar, primeiro acesso, definir a senha, código, ativar e desativar a verificação em duas etapas) | UC-101, UC-102, UC-103 |
| Instituições | `/api/instituicoes` | 3 | Qualquer pessoa, sem sessão (lista, dados e manifesto da instituição) | `instituicoes`: 60 por IP, na lista | UC-101 |
| Assistente | `/api/conversas` | 8 | Aluno com matrícula ativa (`assistente.usar`) | `mensagens`: 10 por usuário, em 2 rotas; `acoes`: 30 por usuário, em 1 rota (transferir) | UC-201 a UC-205 |
| Assistente | `/api/atendimento-direto` | 1 | Aluno com matrícula ativa (`assistente.usar`) | `mensagens`: 10 por usuário | UC-203 |
| Chamados | `/api/chamados` | 16 | O aluno, nos seus chamados; a equipe, nos dos seus setores (`fila.atender`); quem tem `chamados.ver_todos` ou `chamados.intervir` | `acoes`: 30 por usuário, em 10 rotas; `exportar`: 5 por usuário, em 1 rota | UC-206 a UC-209, UC-301 a UC-310, UC-510 |
| Chamados | `/api/respostas-prontas` | 1 | Equipe (`fila.atender`) | Sem limite próprio | UC-303 |
| Chamados | `/api/anexos` | 1 | Quem pode ver o chamado | Sem limite próprio | UC-207, UC-303 |
| Chamados | `/api/push` | 3 | Usuário com sessão | Sem limite próprio | — |
| Conhecimento | `/api/artigos` | 1 | Gestor do conhecimento (`conhecimento.gerenciar`) e equipe (`fila.atender`) | Sem limite próprio | — |
| Conhecimento | `/api/documentos` | 2 | Gestor do conhecimento (`conhecimento.gerenciar`) e equipe (`fila.atender`) | Sem limite próprio | — |
| Conhecimento | `/api/admin/artigos` | 6 | Gestor do conhecimento (`conhecimento.gerenciar`) | Sem limite próprio | UC-401, UC-402, UC-403 |
| Conhecimento | `/api/admin/documentos` | 5 | Gestor do conhecimento (`conhecimento.gerenciar`) | Sem limite próprio | UC-403, UC-404 |
| Administração | `/api/admin/usuarios` | 5 | Gestor (`usuarios.gerenciar`) | Sem limite próprio | UC-501, UC-502 |
| Administração | `/api/admin/tipos` | 4 | Gestor (`tipos.gerenciar`; a lista também aceita `usuarios.gerenciar`) | Sem limite próprio | UC-503 |
| Administração | `/api/admin/matriculas` | 1 | Gestor (`matriculas.importar`) | Sem limite próprio | UC-504 |
| Administração | `/api/admin/setores` | 3 | Gestor (`cadastros.gerenciar`) | Sem limite próprio | UC-505 |
| Administração | `/api/admin/categorias` | 3 | Gestor (`cadastros.gerenciar`) | Sem limite próprio | UC-505 |
| Administração | `/api/admin/cursos` | 3 | Gestor (`cadastros.gerenciar`) | Sem limite próprio | UC-505 |
| Administração | `/api/admin/respostas-prontas` | 3 | Gestor (`cadastros.gerenciar`) | Sem limite próprio | UC-505 |
| Administração | `/api/admin/fluxos` | 6 | Gestor (`cadastros.gerenciar`) | Sem limite próprio | UC-506, UC-507, UC-508 |
| Indicadores | `/api/indicadores` | 2 | Quem tem `indicadores.ver` | Sem limite próprio | UC-509 |
| Indicadores | `/api/conhecimento` | 1 | Gestor do conhecimento (`conhecimento.gerenciar`) | Sem limite próprio | UC-403 |
| Tempo real | `/api/tempo-real` (SignalR) | — | Quem enxerga o chamado e a equipe do setor (`fila.atender`) | Não se aplica | — |

Fonte: elaborado pelos autores (2026).

O canal de tempo real é um *hub* do SignalR em `/api/tempo-real`. Ele tem um grupo por chamado e um grupo por fila de setor, e a entrada em cada grupo é conferida no servidor: só entra no grupo do chamado quem pode vê-lo, e só entra no da fila a equipe com a função `fila.atender`, nos setores em que atua. Depois de gravar uma mudança, a API avisa o grupo do chamado (`ChamadoMudou`) e o da fila (`FilaMudou`), e o front-end atualiza a tela. Como a conexão pode cair, o front-end também consulta a API de reserva: a cada 15 s quando não há conexão com o *hub* e a cada 60 s quando há (RNF-09).

Das 132 rotas do código, 88 são do MVP e estão no quadro. As outras 44 ficam de fora: 24 do operador da plataforma, 5 da integração com o Moodle (RNF-08), 5 da aparência da instituição, 4 do acesso por MCP, 2 do provedor de IA por instituição, 2 de infraestrutura (a resposta 404 em JSON e a entrega da aplicação) e 2 do *hub*, que aparecem na última linha do quadro. A lista rota por rota fica no repositório do produto, em `Esclari.Api.Tests/Retratos/rotas.txt`.

## Segurança

O Quadro 5.4 lista os controles de segurança que o código aplica, com a decisão, o requisito que a exige e o arquivo da API que a faz valer. Os caminhos são relativos a `Esclari.Api/`, no repositório do produto. Os valores são os padrões do código, e o que depende de configuração do ambiente (por exemplo, as chaves do provedor de IA e do Web Push) entra só pelo nome da variável, nunca pelo valor.

Quadro 5.4 — Controles de segurança da API

| Controle | Decisão | Requisito | Onde o código a aplica |
| --- | --- | --- | --- |
| Sessão | *Cookie* `esclari.auth`, HttpOnly, sempre seguro (`Secure`) e SameSite Strict; cai após 1 hora sem uso (renovação deslizante) e 8 horas depois da entrada | RNF-15, RNF-17 | `Acesso/AcessoExtensoes.cs`, `Acesso/CookieDeSessao.cs` |
| Senha | Guardada só como *hash* (PBKDF2, pelo `PasswordHasher` do ASP.NET Core); a recusa é a mesma para CPF, senha ou conta inválidos | RNF-15, RF-101 | `Acesso/AcessoExtensoes.cs`, `Acesso/DefinirSenha.cs` |
| Verificação em duas etapas | Opcional; código TOTP do aplicativo ou código de recuperação de uso único; entre a senha e o código, um *cookie* `esclari.etapa` de 5 minutos | RNF-15 | `Acesso/SegundoFator.cs`, `Acesso/CodigoDeEntrada.cs` |
| Limite de requisições | Janela de 60 segundos, com resposta 429: `auth`, 5 por IP; `mensagens`, 10 por usuário; `acoes`, 30 por usuário; `exportar`, 5 por usuário; `instituicoes`, 60 por IP | RNF-19 | `Seguranca.cs` |
| Autorização por função | O servidor confere a função em toda requisição: os grupos `/api/admin` exigem a função do cadastro; o aluno vê só o que é seu; a equipe, só os setores em que atua | RNF-13 | `GrupoAdministrador.cs`, `PoliticaDeAcesso.cs`, `Chamados/Permissao/` |
| Canal de tempo real | A entrada nos grupos do *hub* é conferida no servidor: o grupo do chamado, só para quem o vê; o da fila, só para a equipe do setor | RNF-13 | `Chamados/TempoReal/TempoRealHub.cs` |
| Isolamento por instituição | Filtro global por instituição em toda consulta das entidades que pertencem a ela | RNF-21 | `Dados/EsclariDb.cs` |
| Anexos | PDF, JPG e PNG, com o tipo conferido pelos primeiros bytes do arquivo, até 10 MB cada e 3 por conversa | RNF-11, RF-206 | `Arquivos.cs`, `Chamados/Consulta/AnexoDeFormulario.cs`, `Assistente/Conversas/EnvioDeMensagem.cs` |
| Mascaramento antes do provedor de IA | O texto da consulta e das mensagens troca cada e-mail por "[e-mail removido]" e cada sequência de 8 ou mais dígitos por "[número removido]"; os anexos vão sem máscara | RNF-18 | `Assistente/Respostas/Conferencia.cs`, `Assistente/Respostas/MontarPrompt.cs` |
| Conferência da resposta | O texto só chega ao aluno se as fontes, os trechos, os links e os números conferem; senão a resposta vira `sem_base` | RF-202, RNF-22 | `Assistente/Respostas/ConferirResposta.cs` |
| Edição simultânea | A versão do registro (`xmin`) do chamado é conferida na gravação; quem chega depois recebe 409 e o aviso para recarregar | RNF-20 | `Dados/Mapeamento/ChamadoMapeamento.cs`, `TratamentoDeErros.cs` |
| Pedido repetido | Um índice único em `chamado.conversa_id` faz o pedido repetido devolver o mesmo chamado, até quando os pedidos chegam juntos | RF-307 | `Assistente/Conversas/TransferirConversa.cs`, `Dados/Mapeamento/ChamadoMapeamento.cs` |

Fonte: elaborado pelos autores (2026).

O acesso por MCP, que fica além do MVP, tem um limite próprio de 60 requisições por minuto por token, e por isso não entra no quadro.

## Hospedagem

O protótipo visual está publicado no GitHub Pages, em <https://bitforgee.github.io/prototipo-v1-one/>. A publicação é automática, pelo *workflow* do GitHub Actions `.github/workflows/deploy-pages.yml` do repositório `prototipo-v1-one`. Ele roda a cada *push* na branch `main` que altere a pasta `prototipo-visual/` ou o próprio *workflow*, e também pode ser disparado manualmente. Só a pasta `prototipo-visual/` é publicada; a documentação fica no repositório, mas não vira página do site. Como o protótipo não tem back-end, um serviço de arquivos estáticos como o GitHub Pages basta para ele.

O código do produto (API e front-end) fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari). Este repositório guarda a documentação e o protótipo, em `src/prototipo/` (RNF-10). O repositório `Bitforgee/prototipo-v1-one` continua no GitHub só para publicar o site do protótipo.

O produto roda em um só contêiner de aplicação, como mostra a Figura 5.2. O `Dockerfile` do repositório do produto tem três estágios: o primeiro compila o front-end com o Node 24; o segundo publica a API com o SDK do .NET 10; e a imagem final, `aspnet:10.0`, junta a API e a aplicação compilada em `wwwroot` e escuta na porta 8080. O `docker-compose.yml` sobe esse contêiner junto com o PostgreSQL, o MinIO, o Mailpit e o Docling, e serve de ambiente de desenvolvimento e de demonstração; ele não é a configuração de produção.

A produção precisa definir as variáveis de configuração que a API lê do ambiente. Os nomes são `ConnectionStrings__Esclari` (o banco), `App__UrlBase` (o endereço público), `Smtp__*` (servidor, porta, usuário, senha e remetente do e-mail), `Armazenamento__*` (endereço, *bucket* e credenciais do armazenamento S3), `Llm__*` (endereço, chave, modelo de conversa e modelo de *embeddings* do provedor de IA), `Push__*` (as chaves VAPID e o assunto do Web Push) e, para ler PDF digitalizado, `Docling__Url`. Os valores ficam fora do repositório e desta documentação. A hospedagem de produção do front-end, da API e do banco ainda não foi definida: [a preencher pelo grupo]. O marco de 20/11, em que a aplicação ficaria disponível para a banca, vem do calendário da disciplina (capítulo 03).

O código registra *logs* estruturados pelo `ILogger` (provedor, duração, *tokens* e motivo do `sem_base`), mas não tem métrica, rastreamento nem alerta; a observabilidade fica para depois do piloto.

> **Além do MVP no código.** O código do produto traz o que o MVP não usa e esta documentação não descreve: a área do operador da plataforma (`/api/plataforma`), o acesso por MCP com token pessoal, a entrada pelo Moodle (LTI 1.3), a troca do provedor de IA por instituição e a aparência da instituição (logotipo e cores). Cada item está fora do recorte do MVP (RNF-08) e será descrito no anexo "Além do MVP", que o fechamento da documentação cria.
