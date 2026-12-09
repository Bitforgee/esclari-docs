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

A Figura 5.8 mostra as classes do domínio, com seus atributos, operações e associações. A classe VinculoCurso guarda o semestre do aluno em cada curso (premissa Q19), e a classe MensagemConversa aponta para a versão do artigo que foi exibida, o que preserva o histórico mesmo quando o artigo é editado depois (RF-209). Os tipos enumerados usados nos atributos estão no Quadro 5.1.

Figura 5.8 — Diagrama de classes

![Diagrama de classes](diagramas/classes.png)

Fonte: elaborado pelos autores (2026).

Quadro 5.1 — Tipos enumerados do diagrama de classes

| Tipo | Valores |
| --- | --- |
| Papel | ALUNO, ATENDENTE, ADMINISTRADOR |
| StatusArtigo | RASCUNHO, PUBLICADO, ARQUIVADO |
| DesfechoConversa | RESOLVIDA_AUTOATENDIMENTO, ESCALADA, RECUSADA, ABANDONADA |
| EstadoChamado | ABERTO, EM_ATENDIMENTO, AGUARDANDO_ALUNO, RESOLVIDO, FECHADO |
| MotivoFechamento | CONFIRMADO, FECHADO_AUTOMATICAMENTE, CANCELADO |
| TipoMensagem | RESPOSTA_PUBLICA, NOTA_INTERNA |
| TipoDestino | SETOR_FIXO, COORDENACAO_DO_CURSO |

Fonte: elaborado pelos autores (2026).

Os atributos são privados (-) e as operações são públicas (+). Cada operação vem de um caso de uso ou de uma transição do Quadro 2.6, e por isso o diagrama mostra o comportamento do domínio, e não só a estrutura das tabelas, como o professor pediu na aula de 07/10. A classe Chamado concentra as mudanças de estado: assumir (UC-302, F2), responder e registrar nota interna (UC-207 e UC-303), resolver (UC-305, F5), confirmar ou rejeitar a resolução (UC-208, F7 e F6), cancelar (UC-209, F8), encaminhar (UC-306, F9), reclassificar (UC-308) e fechar automaticamente (UC-604). A classe Conversa recebe as mensagens do aluno, abre o chamado e registra o desfecho (UC-201, UC-203 e UC-601). A classe Artigo é editada, publicada e arquivada (UC-401 e UC-402). A classe RegraRoteamento define o setor de destino do chamado (UC-203, RF-501). A classe MensagemChamado recebe os anexos (UC-207 e UC-303), e a classe Usuario pode ser inativada (UC-502).

## Modelo conceitual

Os dois modelos de dados a seguir, o conceitual e o lógico, usam notação de ER (Chen no conceitual, pé de galinha no lógico) e não são UML; o diagrama de classes da Figura 5.8 é o desenho UML do mesmo domínio.

A Figura 5.9 traz o modelo conceitual de dados, na notação de Chen: as entidades são retângulos, os relacionamentos são losangos e o atributo identificador de cada entidade aparece sublinhado. A cardinalidade fica no formato (mínimo, máximo), junto da entidade a que se refere. Nele, cada conversa gera no máximo um chamado, cada chamado fica em exatamente um setor e cada artigo tem uma ou mais versões. Para ficar coerente com o diagrama de classes e com o modelo lógico, o modelo também registra quem atualizou cada versão de artigo (ATUALIZA), quem escreveu cada mensagem do chamado (ESCREVE), quem executou cada evento do histórico (EXECUTA) e a categoria com que o chamado foi aberto (ENQUADRA_NA_ABERTURA), que se mantém quando ele é reclassificado. Para manter a figura legível, os demais atributos aparecem no diagrama de classes (Figura 5.8) e no modelo lógico (Figura 5.10).

Figura 5.9 — Modelo conceitual de dados

![Modelo conceitual de dados na notação de Chen](diagramas/modelo-conceitual.png)

Fonte: elaborado pelos autores (2026).

## Modelo lógico

A Figura 5.10 mostra o modelo lógico para o banco de dados PostgreSQL, com as chaves primárias (PK), estrangeiras (FK) e únicas (UK). Os relacionamentos muitos-para-muitos do modelo conceitual viraram as tabelas `aluno_curso` e `atendente_setor`, e os perfis do usuário ficam na tabela `usuario_papel`. Algumas regras dos requisitos ficam garantidas pelo próprio banco. O número do chamado é único e gerado por sequência (RF-306). A chave única em `chamado.conversa_id` impede que uma conversa tenha mais de um chamado (RF-307). Um índice único parcial sobre `setor.triagem` impede que exista mais de um setor de triagem (RF-502).

Cada tabela lista as colunas com o tipo, e o asterisco marca as colunas obrigatórias (NOT NULL). Cada chave estrangeira tem a sua própria ligação, na notação pé de galinha: o lado da tabela referenciada mostra se a referência é obrigatória ou opcional, e o outro lado mostra quantas linhas podem apontar para ela. Quando duas ligações unem as mesmas tabelas, a linha traz o nome da coluna, como `solicitante_id` e `responsavel_id` ou `categoria_id` e `categoria_original_id`, em `chamado`.

Figura 5.10 — Modelo lógico de dados

![Modelo lógico de dados para o PostgreSQL, com uma ligação por chave estrangeira](diagramas/modelo-logico.png)

Fonte: elaborado pelos autores (2026).

As fontes editáveis dos diagramas, em PlantUML, ficam em `src/diagramas/`: `classes.puml`, `modelo-conceitual.puml` e `modelo-logico.puml`.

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
