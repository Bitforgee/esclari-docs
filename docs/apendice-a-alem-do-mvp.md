# Apêndice A — Além do MVP

Este apêndice descreve o que o código do Esclari já entrega e o produto mínimo viável (MVP) não usa. O recorte está no Quadro 1.3 da [Documentação de contexto](01-documentacao-de-contexto.md#escopo). A [Especificação do projeto](02-especificacao-do-projeto.md) cobre só o MVP, e por isso este apêndice **não define requisito novo**: onde um requisito, uma regra ou uma função do capítulo 2 já trata do assunto, o texto só remete a ele. Os fatos foram conferidos no código do produto, no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari), no commit `41ec0bc` de 09/12/2026, e cada um cita a decisão (`AD-NNN`, em `openspec/decisoes.md` daquele repositório) que o registra.

Nenhum destes recursos é necessário para o aluno conversar com o assistente nem para a equipe atender os chamados. Os três de integração (Moodle, MCP e Google) são **opcionais**: só funcionam depois que alguém os configura, e sem eles o produto segue igual.

## A.1 Quadro-resumo

O Quadro A.1 lista cada recurso, o motivo de ele estar fora do MVP e a situação dele no código. "Situação" diz o que o código e os testes provam no commit fixado; não mede uso. O Quadro A.6 traz os testes de cada área.

Quadro A.1 — Recursos além do MVP

| Recurso | Por que fica fora do MVP | Situação no código | Remete a | Decisão |
| --- | --- | --- | --- | --- |
| Multi-instituição: endereço `/{slug}` e isolamento por `instituicao_id` | O MVP descreve uma instituição; o isolamento é arquitetura do MVP, e operar várias é trabalho do operador | Construído e testado; a UNIVAG é a primeira instituição | RNF-21 | AD-008, AD-073 |
| Console do operador da plataforma | Quem administra instituições é a equipe do produto, e não uma instituição; o MVP não tem esse ator | Construído e testado (Quadro A.6) | RNF-05, RNF-17, RNF-19 | AD-073 |
| Implantação e modelos de carga | O MVP supõe a instituição já criada; aqui o operador a cria e a deixa pronta sem acesso ao servidor | Construído e testado (Quadro A.6) | RNF-21 | AD-074 |
| Equipe inicial por convite | Só existe porque o operador cria o primeiro gestor e os primeiros atendentes de uma instituição | Construído e testado (Quadro A.6) | Quadro 2.9 | AD-074, AD-081 |
| Parâmetros por instituição | O MVP usa os sete valores padrão do Quadro 2.11 | Construído e testado (Quadro A.6) | BR-J8, Quadro 2.11 | AD-075 |
| Auditoria da plataforma | Só há o que auditar porque há operador | Construído e testado (Quadro A.6) | — | AD-073, AD-074, AD-075 |
| Aparência por instituição | O MVP usa a marca padrão do Esclari | Construído e testado (Quadro A.6); a identidade da UNIVAG está sendo preparada com ela (seção A.4) | `aparencia.gerenciar` (Quadro 2.9) | AD-032 |
| Moodle (LTI 1.3) | O MVP não deve depender do Moodle | Construído e testado (Quadro A.6); só funciona com o Moodle da instituição cadastrado | RNF-05, RNF-08 | AD-048 |
| Servidor MCP somente leitura | Atende quem quer consultar o Esclari pela própria ferramenta de IA, o que o MVP não exige | Construído e testado (Quadro A.6); só funciona com token pessoal | `integracoes.gerenciar`, `mcp.usar` (Quadro 2.9), RNF-05, RNF-19 | AD-049 |
| Google Gemini por instituição | O provedor padrão do MVP é a OpenAI | Construído e testado (Quadro A.6); a chamada real ao Google só se prova pelo comando manual `ia provar-google` | RNF-03, RNF-18, RNF-22 | AD-089, AD-090, AD-091 |

Fonte: elaborado pelos autores (2026), com base no código do produto no commit `41ec0bc`.

## A.2 Plataforma multi-instituição

O Esclari atende várias instituições em uma só instalação e em um só banco (AD-008). A instituição vem do endereço: `/{slug}` na tela, e a sessão do usuário a carrega. A Figura A.1 mostra o arranjo.

Figura A.1 — Plataforma multi-instituição

![Diagrama de componentes da plataforma multi-instituição: o console da plataforma e a aplicação da instituição falam com a API por interfaces diferentes, a API grava no PostgreSQL por um componente de dados que filtra por instituição, e a tabela das instituições e as tabelas da plataforma ficam fora do filtro](diagramas/plataforma-multi-instituicao.png)

Fonte: elaborado pelos autores (2026), com base no código do produto no commit `41ec0bc`.

A figura é um diagrama de componentes da UML 2.5.1. O operador não aparece como ator, porque o diagrama mostra software: ele é representado pelo console, que fala com a API por uma interface própria. As instituições também não são componentes, e sim dados: cada uma é uma linha da tabela `instituicao`, e todas usam o mesmo contêiner e o mesmo banco.

**Isolamento por `instituicao_id`.** Quarenta entidades do domínio implementam a interface `IDaInstituicao` e levam `instituicao_id` não nulo. O filtro global do EF Core compara esse campo com a instituição da sessão em toda consulta, e o `SaveChanges` carimba a instituição em toda linha nova e recusa a entidade de outra instituição (RNF-21). Os arquivos ficam em pastas prefixadas pela instituição. Três tabelas ficam fora do filtro: `instituicao`, `operador_plataforma` e `auditoria_plataforma` (AD-073 emenda o AD-008). O isolamento é feito pela aplicação; o banco não tem segurança em nível de linha. A instituição de cada requisição autenticada vem da sessão (`Acesso/CookieDeSessao.cs`). Fora dela, o código define a instituição em outros lugares, cada um com a sua fonte: as rotas de entrada e de consulta pública (`Acesso/`, pelo endereço `/{slug}`), o Moodle e o servidor MCP (pelo token), a fatia da plataforma (pelo endereço da rota), o agendador, o canal de tempo real, as rotas públicas de imagem e de manifesto da aparência (pelo endereço) e os comandos de linha de carga e de avaliação da busca (pela instituição do arquivo).

**O operador não é usuário de instituição.** O Quadro A.2 separa os dois. A separação é de tabela, de cookie, de caminho e de segundo fator.

Quadro A.2 — Operador da plataforma e usuário da instituição

| Aspecto | Operador da plataforma | Usuário da instituição |
| --- | --- | --- |
| Onde fica | `operador_plataforma`, sem `instituicao_id`; e-mail único | `usuario`, com `instituicao_id`; CPF único por instituição (AD-009) |
| Entrada | `/plataforma`, em duas etapas: e-mail e senha, depois o código do aplicativo autenticador (TOTP), em até 5 minutos | `/{slug}`: CPF e senha |
| Segundo fator | Obrigatório: no primeiro acesso o operador cadastra o aplicativo, e todo acesso pede o código | Opcional, com 10 códigos de recuperação (AD-081) |
| Cookie de sessão | `esclari_plataforma`, restrito ao caminho `/api/plataforma`, `HttpOnly`, `SameSite=Strict`; `Secure` só quando a requisição chega por HTTPS | `esclari.auth`, `HttpOnly`, `Secure` sempre, `SameSite=Strict` (RNF-15) |
| Duração da sessão | 30 minutos sem uso, no máximo 8 horas | 1 hora sem uso, no máximo 8 horas (RNF-17) |
| Limite de tentativas | 5 por minuto por IP nas rotas de entrada (RNF-19) | O mesmo |
| Como nasce | Só pelo comando de linha da API `plataforma operador --email --nome`, que gera um link para criar a senha, válido por 60 minutos | Importação de matrículas (RF-703), cadastro pelo gestor (RF-701) ou convite do operador, no caso da equipe inicial |
| O que enxerga | Instituições, a equipe delas, as cargas, os parâmetros e a auditoria; do aluno, só contagens | Os dados da própria instituição, conforme as funções do tipo de usuário (Quadro 2.9) |
| Rotas | `/api/plataforma/*` (24 rotas) | As demais rotas de `/api` |

Fonte: elaborado pelos autores (2026), com base no código do produto no commit `41ec0bc`.

## A.3 Console do operador

O console é a fatia `plataforma` do front-end, com cinco endereços. `/plataforma` é a entrada, nas duas etapas do Quadro A.2; `/plataforma/definir-senha` é onde o operador convidado cria a senha; `/plataforma/instituicoes` lista as instituições e cria uma nova; `/plataforma/instituicoes/:slug` abre o detalhe, com as abas "Implantação" e "Parâmetros"; e `/plataforma/auditoria` lista as ações registradas. O endereço `plataforma` é reservado e nenhuma instituição pode usá-lo.

**Implantação.** O operador deixa uma instituição pronta sem entrar no servidor, em quatro passos.

1. **Criar a instituição**: nome, endereço (`slug`, de 3 a 30 letras minúsculas, dígitos e hífen), fuso horário IANA e o primeiro administrador (CPF, nome e e-mail). A criação grava, em uma transação, a instituição, o setor "Triagem" com a categoria e o fluxo gerais, os três tipos de sistema (Aluno, Gestor e Atendente) e o administrador, que recebe o link de primeiro acesso.
2. **Aplicar uma carga**: um modelo da plataforma ou um arquivo JSON com setores, cursos, categorias, regras e artigos. O modelo `padrao-esclari` cria três setores (Secretaria Acadêmica, Financeiro e Coordenação de Curso), seis categorias (boleto e mensalidade, matrícula e rematrícula, documentos e declarações, calendário e provas, estágio e TCC, ouvidoria) e, para cada categoria, um fluxo publicado com uma etapa no setor indicado; não cria artigos, porque quem publica é a instituição. A simulação (`?simular=true`) devolve as contagens sem gravar, e carregar de novo ignora o que já existe pelo nome. A carga não leva dado de aluno.
3. **Cadastrar a equipe inicial**: o operador cria um gestor ou um atendente (CPF, nome, e-mail, tipo e setores). A pessoa nasce sem senha e recebe, na fila de e-mail da própria instituição, um link de uso único, válido por 60 minutos, para criar a senha. O operador pode reenviar o convite, desativar e reativar o membro. Ele só gerencia os tipos Gestor e Atendente, nunca define a senha de ninguém e não cria nem vê alunos. O segundo fator da equipe é opcional e do próprio usuário (AD-081): o que é obrigatório é o do operador.
4. **Conferir a prontidão**: quatro itens, calculados a cada leitura: um administrador com senha criada; um gestor ou atendente ativo ligado a um setor; uma categoria própria, com fluxo; e um artigo ativo e dentro da validade (os artigos são da instituição: o modelo de carga não os cria).

**Situação da instituição.** O console mostra uma de quatro situações. Elas **não são estados gravados**: o código as calcula a cada leitura, e a única coluna é `ativa`. As transições gravadas são "desativar" e "reativar". O Quadro A.3 traz a regra de cada situação, na ordem em que o código as testa: desativada, aguardando o primeiro acesso, ativa e, por exclusão, configurando.

Quadro A.3 — Situação da instituição no console

| Situação | Regra | O que muda para os usuários |
| --- | --- | --- |
| Desativada (`DESATIVADA`) | `ativa` é falso (o operador informou um motivo de 3 a 200 caracteres) | Ninguém entra: o login, o primeiro acesso, a definição de senha, a consulta pública, o Moodle e o MCP recusam, e as sessões abertas caem; nenhum dado é apagado |
| Aguardando primeiro acesso (`AGUARDANDO_PRIMEIRO_ACESSO`) | Está ativa, tem administrador ativo e nenhum deles criou a senha | A instituição responde, e o administrador ainda precisa criar a senha pelo link do convite |
| Ativa (`ATIVA`) | Está ativa, não cai na situação anterior e os quatro itens da prontidão estão completos | Funciona |
| Configurando (`CONFIGURANDO`) | Está ativa, não cai nas situações anteriores e a prontidão tem item pendente | Funciona como as demais; o console mostra o que falta |

Fonte: elaborado pelos autores (2026), com base no código do produto no commit `41ec0bc` (`Plataforma/ConsultaDasInstituicoes.cs`).

A lista de instituições também mostra a saúde de cada uma (última atividade, chamados abertos e o mais antigo, conversas e respostas dos últimos 30 dias, taxa de "não encontrei", alunos ativos, equipe ativa, e-mails com falha e conteúdo vencido) e marcas de atenção: parada (14 dias sem atividade), muitos "não encontrei" (ao menos 20 respostas e mais de um terço sem base), e-mails falhando, conteúdo vencido e fila antiga (chamado aberto há mais dias que a meta de resolução).

**Parâmetros.** O operador pode sobrescrever, para cada instituição, os sete prazos do Quadro 2.11 do capítulo 2, com as mesmas faixas e as verificações da BR-J8; o campo vazio herda o valor padrão da plataforma. O console mostra, para cada prazo, o valor próprio, o padrão e o efetivo. A validade do conhecimento só muda para o que nasce depois da alteração.

**Auditoria.** Toda ação do operador que muda algo, e também a entrada dele no console, grava uma linha em `auditoria_plataforma`, na mesma gravação da ação: se a ação falha, a linha não fica. São onze ações fechadas, e o resumo tem até 200 caracteres e não leva dado pessoal. A tela lista 50 linhas por página, da mais nova para a mais antiga, com filtro por instituição. O código só inclui: nenhum método do tipo altera uma linha, o que o teste `Auditoria_so_inclusao` confere. Ao contrário do histórico do chamado (RNF-06), não há gatilho no banco que recuse a alteração. O Quadro A.4 liga cada operação do console à rota e à ação de auditoria.

Quadro A.4 — Operações do console, rotas e auditoria

| Operação | Rota (em `/api/plataforma`) | Ação de auditoria |
| --- | --- | --- |
| Entrar: e-mail e senha, depois o código | `POST /auth/entrar`, `POST /auth/codigo` | `OPERADOR_ENTROU`, ao validar o código |
| Criar a senha pelo convite | `POST /auth/definir-senha` | — |
| Sair e ver quem está na sessão | `POST /auth/sair`, `GET /eu` | — |
| Listar e ver instituições | `GET /instituicoes`, `GET /instituicoes/{slug}` | — |
| Criar a instituição e o primeiro administrador | `POST /instituicoes` | `INSTITUICAO_CRIADA` |
| Editar nome e fuso | `PUT /instituicoes/{slug}` | `INSTITUICAO_ALTERADA` |
| Desativar, com motivo | `POST /instituicoes/{slug}/desativar` | `INSTITUICAO_DESATIVADA` |
| Reativar | `POST /instituicoes/{slug}/reativar` | `INSTITUICAO_REATIVADA` |
| Reenviar o acesso do administrador | `POST /instituicoes/{slug}/reenviar-acesso` | `ACESSO_REENVIADO` |
| Listar os modelos de carga | `GET /modelos-de-carga` | — |
| Aplicar um modelo de carga | `POST /instituicoes/{slug}/carga/modelo/{id}` | `CARGA_IMPORTADA` |
| Enviar um arquivo de carga, ou simular | `POST /instituicoes/{slug}/carga` (com `?simular=true` não grava) | `CARGA_IMPORTADA` |
| Listar os setores e a equipe | `GET /instituicoes/{slug}/setores`, `GET /instituicoes/{slug}/equipe` | — |
| Criar um membro da equipe | `POST /instituicoes/{slug}/equipe` | `USUARIO_CRIADO` |
| Reenviar o convite, desativar e reativar um membro | `POST /instituicoes/{slug}/equipe/{id}/convite`, `.../desativar`, `.../reativar` | `USUARIO_ALTERADO` |
| Ver e alterar os parâmetros | `GET` e `PUT /instituicoes/{slug}/parametros` | `PARAMETROS_ALTERADOS` na alteração |
| Ver a auditoria | `GET /auditoria` | — |
| Criar, desativar, reativar ou redefinir um operador (só por comando de linha) | — | `OPERADOR_ALTERADO` |

Fonte: elaborado pelos autores (2026), com base no código do produto no commit `41ec0bc` (`Plataforma/PlataformaExtensoes.cs` e `Dados/Operadores/AcoesDaPlataforma.cs`).

## A.4 Aparência por instituição

O gestor, com a função `aparencia.gerenciar` (Quadro 2.9), personaliza a instituição na tela `/{slug}/aparencia`, com pré-visualização:

- **o nome curto**, de até 12 caracteres;
- **uma cor de ação** (`#rrggbb`), que o servidor recusa se o texto branco sobre ela tiver contraste menor que 4,5:1;
- **a tela de entrada**: título (até 60 caracteres), frase (até 160) e até 3 itens;
- **o assistente**: nome (até 40), boas-vindas (até 300) e até 4 perguntas sugeridas;
- **o contato**: horário, telefone e e-mail;
- **quatro imagens**, `logo`, `icone`, `login` e `assistente`; o ícone do aplicativo precisa ser quadrado, em PNG ou JPEG, com ao menos 512 pixels.

Os textos são onze colunas anuláveis de `instituicao`; as imagens ficam na tabela `imagem_instituicao` e no armazenamento de objetos, e são servidas por endereços públicos. As rotas do gestor são `GET` e `PUT /api/admin/aparencia` e `POST` e `DELETE /api/admin/aparencia/imagens/{tipo}`; a tela de entrada lê o nome, as cores e os textos de `GET /api/instituicoes/{slug}`, as imagens de `GET /api/instituicoes/{slug}/imagens/{tipo}` e o manifesto do aplicativo de `GET /api/instituicoes/{slug}/manifest.webmanifest`, que troca o nome e o ícone do aplicativo instalável. Os e-mails da instituição levam cabeçalho na cor dela e o logotipo. A aparência é opcional: sem personalização, a instituição mostra a marca padrão do Esclari (`marca-padrao-esclari`, AD-072).

O repositório do código registra que a mudança `marca-univag-na-producao`, ainda aberta naquele commit, prepara com esta tela a identidade da UNIVAG para a apresentação de 09/12/2026.

## A.5 Integrações opcionais

As três integrações têm a mesma forma: o gestor as liga na tela `/{slug}/integracoes`, com a função `integracoes.gerenciar` (Quadro 2.9), e sem a configuração o produto se comporta como no MVP.

### A.5.1 Moodle (LTI 1.3)

O aluno abre o Esclari a partir do Moodle da instituição, como uma ferramenta externa, em outra janela, pelo padrão LTI 1.3 (IMS GLOBAL LEARNING CONSORTIUM, 2019), em que o Moodle é a plataforma e o Esclari é a ferramenta. O Esclari continua sendo um aplicativo próprio, e a entrada por CPF e senha continua sendo o acesso principal (AD-048).

- **Como é opcional**: sem o cadastro do Moodle (`plataforma_moodle`), o início do login recusa a chamada com 400, e o login por CPF e senha segue como o acesso.
- **Quem configura**: o gestor, em `GET` e `PUT /api/admin/moodle`, com o emissor, o `client_id`, o `deployment_id` e os endereços de autenticação e de chaves do Moodle. A tela mostra os três endereços do Esclari que o Moodle precisa conhecer: `/api/moodle/{slug}/login`, `/api/moodle/{slug}/lancamento` e `/api/moodle/{slug}/jwks`.
- **Como funciona**: o Moodle chama o início do login; o Esclari grava um `state` e um `nonce` na tabela `lti_lancamento` (uso único, válido por 10 minutos), e não em cookie, porque o cookie da sessão é `SameSite=Strict`; o Moodle devolve um token assinado em RS256, que o Esclari valida contra as chaves públicas do Moodle (emissor, audiência, validade, `nonce`, `deployment_id`, tipo de mensagem e versão 1.3.0).
- **Quem entra**: só quem tem o tipo de sistema Aluno. O primeiro clique vincula o identificador do Moodle (`sub`) ao aluno pelo nome de usuário do Moodle, que na instituição piloto é o CPF; os cliques seguintes usam só o vínculo (tabela `vinculo_moodle`). O Esclari não cria usuário nem sincroniza matrículas pelo Moodle.
- **Limite de segurança**: as rotas de entrada têm o limite de 5 por minuto por IP (RNF-19) e são públicas (RNF-05).
- **Quando falha**: sem cadastro, aluno inativo ou usuário que não é aluno, o Esclari devolve o usuário ao login com um motivo (`?moodle=sem-cadastro`, `inativo` ou `use-senha`); token inválido ou `state` vencido ou repetido responde 400. O MVP não depende dele (RNF-08).

### A.5.2 Servidor MCP somente leitura

O Esclari expõe um servidor do Model Context Protocol em `POST /api/mcp/{slug}`, para que a pessoa consulte o Esclari pela própria ferramenta de IA (MODEL CONTEXT PROTOCOL, 2026). O servidor usa o transporte HTTP, sem estado, pelo pacote oficial `ModelContextProtocol.AspNetCore` (AD-049).

- **Como é opcional**: sem um token ativo, ninguém acessa o servidor, e nada no resto do produto depende dele.
- **Ferramentas**: quatro, todas marcadas como somente leitura: `listar_chamados` (a fila ou os chamados da pessoa, até 50), `ver_chamado` (um chamado pelo número, sem anexos e sem a matrícula do aluno), `buscar_conhecimento` (os trechos mais próximos da consulta, de 1 a 10) e `ver_indicadores` (o período e o setor). Elas reutilizam as regras de visibilidade do sistema: a pessoa vê os mesmos dados que veria na tela.
- **Quem configura**: o gestor gera o token na aba MCP de Integrações (`GET /api/admin/mcp`, `POST /api/admin/mcp/tokens`, `DELETE /api/admin/mcp/tokens/{id}`). O token é pessoal, com validade de 30, 90 ou 365 dias, no máximo 5 ativos por pessoa; só o hash fica guardado, na tabela `token_mcp`, e o texto do token aparece uma vez, na criação.
- **Limite de segurança**: o acesso exige o token no cabeçalho `Authorization: Bearer`, uma instituição ativa e uma pessoa ativa, com a função `mcp.usar` (Quadro 2.9) e sem troca de senha pendente; o limite é de 60 requisições por minuto por token (RNF-19). Nenhuma ferramenta grava.
- **Quando falha**: token inexistente, vencido, revogado ou de outra instituição responde 401, e o excesso de requisições responde 429.

### A.5.3 Google Gemini por instituição

O provedor padrão é a OpenAI (AD-015). A instituição pode ligar o Google (Gemini) como o provedor dela, para o chat e para os *embeddings*, com a chave de API dela (AD-089).

- **Como é opcional**: sem a configuração, a instituição usa o provedor padrão da plataforma (OpenAI), e voltar a ele apaga a chave guardada.
- **Quem configura**: o gestor, em `GET` e `PUT /api/admin/ia`, com o provedor e a chave. Os modelos são fixos da plataforma (AD-090): a instituição escolhe só o provedor e a chave.
- **Como funciona**: a chave é cifrada em `configuracao_ia` e nunca volta nas respostas. Ao receber uma chave nova, o servidor a prova com um pedido de *embedding* e recusa a que falhar. Trocar de provedor apaga e refaz os vetores da instituição, marcados pelo provedor que os gerou, e a busca lê só os vetores do provedor ativo.
- **Limite de segurança**: não há troca automática de provedor quando um falha, por causa da LGPD (BRASIL, 2018, art. 33), que condiciona a transferência internacional de dados pessoais. O mascaramento do texto antes do envio e o aviso ao aluno valem para os dois provedores (RNF-03, RNF-18).
- **Quando falha**: o provedor que falha, demora mais de 20 segundos ou devolve um tipo desconhecido rebaixa a resposta para "não encontrei" (RNF-22). A chamada real ao endpoint do Google não entra em teste automático: prova-se só pelo comando manual `ia provar-google`, com a chave em variável de ambiente (AD-091, AD-093).

## A.6 Cenários de uso

O Quadro A.5 resume seis cenários. Eles não são casos de uso especificados: o capítulo 2 especifica os do MVP, e estes só remetem aos requisitos, às regras e às funções que já valem.

Quadro A.5 — Cenários de uso além do MVP

| Cenário | Ator | Objetivo | Resumo do fluxo | Remete a |
| --- | --- | --- | --- | --- |
| Implantar uma instituição | Operador da plataforma | Deixar uma instituição pronta para o primeiro atendimento | Entra no console (e-mail, senha e código); cria a instituição e o administrador; aplica o modelo `padrao-esclari`; convida a equipe; acompanha a prontidão até a situação "Ativa" | RNF-19, RNF-21, Quadro 2.9 |
| Desativar uma instituição | Operador da plataforma | Impedir o acesso de uma instituição sem apagar dados | Informa o motivo; a situação vira "Desativada"; reativar devolve o acesso | RNF-17, RNF-21 |
| Ligar o Google como provedor de IA | Gestor | Usar a chave e o contrato próprios da instituição | Informa o provedor e a chave; o servidor prova a chave e refaz os vetores | RNF-03, RNF-18, RNF-22 |
| Emitir um token MCP | Gestor | Consultar o Esclari pela própria ferramenta de IA | Gera o token, escolhe a validade e o copia na hora; pode revogá-lo a qualquer momento | `integracoes.gerenciar`, `mcp.usar`, RNF-19 |
| Entrar pelo Moodle | Aluno | Abrir o Esclari sem digitar a senha | Clica na ferramenta no Moodle; o Esclari valida o token e vincula o aluno no primeiro clique | RNF-05, RNF-08 |
| Mudar a aparência | Gestor | Mostrar a identidade da instituição | Edita cor, textos e imagens com pré-visualização e salva; o servidor recusa a cor de baixo contraste | `aparencia.gerenciar` |

Fonte: elaborado pelos autores (2026), com base no código do produto no commit `41ec0bc`.

## A.7 Testes

O Quadro A.6 conta os testes de cada área no commit fixado. A coluna da API conta os métodos marcados `[Fact]` ou `[Theory]` (um `[Theory]` conta como um, mesmo com várias linhas de dados); as colunas de tela e de e2e contam as chamadas `it(` ou `test(` dos arquivos de teste do front-end (`web/src`) e dos cenários de `web/e2e`, e os caminhos da tabela são relativos a `web/src`, salvo os `.spec.ts`, que são de `web/e2e`. As chamadas `it.each(` e os `test(` dentro de laço contam uma vez cada, mesmo gerando vários casos. Eles não foram executados para este apêndice: os números dizem o que existe, e a execução das suítes está no [Registro de testes de software](09-registro-de-testes-de-software.md).

Quadro A.6 — Testes das áreas além do MVP

| Área | Arquivos de teste da API | Métodos | Testes de tela (Vitest) | Testes e2e (Playwright) |
| --- | --- | --- | --- | --- |
| Console, implantação e parâmetros | `Plataforma*Tests` (7), `Implantacao*Tests` (3), `ParametrosTests`, `MigracaoOperadorTests` | 97 | `plataforma/*.test.tsx` (6 arquivos, 49) | `plataforma.spec.ts` (2) |
| Aparência | `Aparencia*Tests` (2) | 20 | `administracao/aparencia/*.test.tsx` (6 arquivos, 47) | `aparencia.spec.ts` (9) e `aparencia-real.spec.ts` (1) |
| Moodle | `Moodle*Tests` (7) | 31 | `acesso/moodle.test.tsx` (2) e `administracao/integracoes/guidelinesMoodle.test.tsx` (5) | na linha da tela Integrações |
| MCP | `Mcp*Tests` (3), `TokenMcpDominioTests` | 41 | `administracao/integracoes/mcp.test.tsx` (16) | na linha da tela Integrações |
| Google (provedor de IA) | `IaAdminTests`, `ProvedorDeIaTests`, `ComandoProvarGoogleTests`, `ConfigDoGoogleTests`, `MensagemSystemDoGoogleTests` | 49 | `administracao/integracoes/ia.test.tsx` (10) | `ia.spec.ts` (3) |
| Tela Integrações, que Moodle, MCP e Google dividem | — | — | `administracao/integracoes/integracoes.test.tsx` (20) e `guidelinesCopiar.test.tsx` (1) | `integracoes.spec.ts` (13) |

Fonte: elaborado pelos autores (2026), com base em `Esclari.Api.Tests` e `web/` no commit `41ec0bc`.
