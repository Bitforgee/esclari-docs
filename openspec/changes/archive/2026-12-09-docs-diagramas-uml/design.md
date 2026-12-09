# Design

## Context

Motivação, decisões do dono e recorte: ver `proposal.md`. Este design fixa o checklist UML, as exceções declaradas e a forma de cada diagrama que muda agora. Conferido em 09/12/2026, com o repositório em `32ed2ac`.

**Fonte da regra.** OMG, *Unified Modeling Language 2.5.1* (formal/17-12-05). O PDF não baixou por script (HTTP 403 em `omg.org`) e duas páginas-espelho deram 404. A coluna "Cláusula" do D2 traz, por isso, o **título** da cláusula da especificação, e não o número. As regras sobre o pseudoestado inicial (no máximo um por região; a transição que sai dele não tem gatilho nem guarda) e sobre a gramática da transição foram confirmadas em fontes secundárias e na errata UMLR-803 da própria OMG. A tarefa 1.1 pede ao dono que confira os números no PDF.

**Estado dos 16 diagramas** (lidos em 09/12/2026):

| Diagrama | Tipo UML | Conteúdo atual? | Dono da reescrita de conteúdo |
|---|---|---|---|
| `casos-de-uso-aluno`, `casos-de-uso-equipe` | Casos de uso | Sim (`d3b11ff`) | Esta change (notação) |
| `estados-chamado`, `estados-conversa`, `estados-artigo` | Máquina de estados | Sim (F1 a F13) | Esta change (notação) |
| `contexto` | Não é tipo UML | Sim | Esta change (vira casos de uso) |
| `processo-atual` | Atividades | Sim (retrato de out/2026) | Esta change (conferir) |
| `modelo-conceitual`, `modelo-logico` | ER (Chen, pé de galinha) | Não | `docs-modelo-de-dados`; **exceção declarada** |
| `classes` | Classes | Não | `docs-modelo-de-dados` |
| `arquitetura` | Componentes e implantação misturados | Não | `docs-arquitetura-e-implantacao` |
| `sequencia-login`, `-conversa`, `-chamado`, `-atendimento` | Sequência | Parcial | `docs-arquitetura-e-implantacao` |
| `fluxo-principal` | Atividades | Parcial | `docs-interface-e-template` |

## Goals / Non-Goals

**Goals:**

- Um checklist único, com a cláusula da UML, a construção PlantUML e a regra que o check consegue provar.
- Os 8 diagramas dos dois primeiros grupos da tabela (`contexto` incluído) sem desvio do checklist, ou com o desvio declarado no D3.
- As 4 changes pendentes herdam o checklist e a lista de desvios do D7, em vez de redescobri-los.

**Non-Goals:**

- Reescrever o conteúdo (entidades, rotas, componentes reais) dos diagramas do D7.
- Validar a UML por ferramenta externa. O PlantUML só confere a sintaxe dele, e não a semântica da UML; a conferência é o checklist, lido a cada diagrama.
- Mudar o texto dos quadros do capítulo 02 além do que as figuras exigem.

## Decisions

### D1. Duas camadas: notação agora, conteúdo nas changes pendentes

Esta change corrige os diagramas cujo conteúdo já está certo e entrega o checklist. Refazer os 16 agora (alternativa) duplicaria o trabalho: `classes`, `modelo-*`, `arquitetura` e as sequências vão ser redesenhados a partir do código, e a UML aplicada ao desenho antigo seria jogada fora.

### D2. Checklist UML 2.5.1

"PlantUML" é a construção que gera o desenho. Onde ela não gera o que a UML manda, o D3 registra o desvio.

| # | Regra | Cláusula (título) | PlantUML | Diagramas |
|---|---|---|---|---|
| UC1 | O sujeito é um retângulo com o nome; só casos de uso ficam dentro, e os atores ficam fora. Pacote não se desenha dentro do sujeito | Use Cases: Subject, UseCase e Actor (número a conferir) | `rectangle "Esclari" { usecase ... }` | `casos-de-uso-*`, `contexto` |
| UC2 | Ator liga a caso de uso por linha simples (associação), sem seta de fluxo de dados, e nunca direto ao sujeito | Use Cases: Actor, Association (número a conferir) | `Ator -- UC` | idem |
| UC3 | `extend`: seta tracejada de ponta aberta, de quem estende para o estendido, com «extend». A condição vai em nota; o ponto de extensão, no estendido | Use Cases: Extend, ExtensionPoint (número a conferir) | `UC2 .> UC1 : <<extend>>` e `note` | `casos-de-uso-*` |
| UC4 | Generalização de ator: triângulo vazado, do especializado para o geral | Use Cases: Actor; Classification: Generalization (número a conferir) | `Geral <\|-- Especial` | idem |
| ST1 | Uma região tem no máximo um pseudoestado inicial | StateMachines: Region (restrição do vértice inicial) (número a conferir) | um `[*] -->` por nível de chave | `estados-*` |
| ST2 | A transição que sai do inicial não tem gatilho nem guarda; pode ter efeito | StateMachines: Pseudostate (initial), Transition (número a conferir) | rótulo `/ efeito`, ou sem rótulo | `estados-*` |
| ST3 | Transição é `gatilho [guarda] / efeito`, com no máximo uma guarda | StateMachines: Transition (notação) (número a conferir) | `A --> B : gatilho [guarda] / efeito` | `estados-*` |
| ST4 | Transições do mesmo estado, com o mesmo gatilho, têm guardas que se excluem; senão, usa-se um pseudoestado de escolha. `[else]` é a guarda predefinida da UML para a saída que sobra | StateMachines: Transition; Pseudostate (choice) (número a conferir) | `state c <<choice>>` | `estados-*` |
| ST5 | Prazo é evento de tempo relativo, escrito `after(<tempo>)` | StateMachines: TimeEvent (número a conferir) | gatilho `after(7 dias)` | `estados-chamado`, `estados-conversa` |
| ST6 | Transição sem gatilho é de conclusão: dispara assim que o estado conclui. Um estado terminal que continua existindo não tem seta de saída | StateMachines: Completion events (número a conferir) | sem `--> [*]` no estado persistente | `estados-*` |
| ST7 | O cronômetro do `after` conta da entrada no estado; reiniciá-lo exige sair e voltar (autotransição externa) | StateMachines: TimeEvent, Transition (external) (número a conferir) | `A --> A : gatilho` | `estados-conversa` |
| AT1 | Início, fim de atividade e fim de fluxo são nós diferentes | Activities: InitialNode, ActivityFinalNode, FlowFinalNode (número a conferir) | `start`, `stop`, `detach` ou `kill` | `processo-atual`, `fluxo-principal` |
| AT2 | Decisão com guardas entre colchetes que se excluem; fluxos que se reencontram passam por um nó de junção | Activities: DecisionNode, MergeNode (número a conferir) | `if/else`, `repeat` | idem |
| AT3 | A UML não tem conector de página (`(A)`); o retorno é um fluxo | Activities: ActivityEdge (número a conferir) | `repeat`/`backward`, sem `(A)` | `fluxo-principal` |
| AT4 | Raia é partição de atividade | Activities: ActivityPartition (número a conferir) | `\|Raia\|` | idem |
| SQ1 | A linha de vida se escreve `nome:Tipo` | Interactions: Lifeline (número a conferir) | `participant "a:Api"` | sequências |
| SQ2 | Chamada síncrona: ponta cheia, com resposta tracejada. Assíncrona (e-mail, push): ponta aberta | Interactions: Message (número a conferir) | `->`, `-->`, `->>` | sequências |
| SQ3 | O nome da mensagem é operação ou sinal, com argumentos | Interactions: Message (notação) (número a conferir) | `confirmar(chamado)` | sequências |
| SQ4 | Fragmento combinado com guarda entre colchetes | Interactions: CombinedFragment, InteractionConstraint (número a conferir) | `alt`, `opt`, `loop` | sequências |
| CL1 | Tipos primitivos da UML: `Boolean`, `Integer`, `String`, `UnlimitedNatural`, `Real`. Os demais (`DateTime`) são declarados como «dataType» ou «enumeration» | PrimitiveTypes; Classification: DataType, Enumeration (número a conferir) | `class DateTime <<dataType>>`, `enum` | `classes` |
| CL2 | Multiplicidade em colchetes depois do tipo, e nas pontas da associação | Classification: MultiplicityElement (número a conferir) | `: Papel [1..*]`, `"0..1"` | `classes` |
| CL3 | O rótulo de uma ponta é o **papel** (nome da extremidade), e o de uma associação é o nome dela | Classification: Association, Property (número a conferir) | `"papel"` na ponta | `classes` |
| CL4 | Associação com atributos próprios é classe de associação | Classification: AssociationClass (número a conferir) | `(A, B) .. C` | `classes` |
| CL5 | Atributo que repete uma associação não se desenha na classe | Classification: Property (ponta de associação) (número a conferir) | n/a | `classes` |
| CL6 | `void` não é tipo UML; operação sem retorno não leva tipo | Classification: Operation (número a conferir) | `+f()` | `classes` |
| CP1 | Componente leva «component»; a interface fornecida é o pirulito e a requerida é o soquete; a dependência é tracejada | StructuredClasses: Component, Interface (número a conferir) | `component`, `() -`, `..>` | `arquitetura` |
| DP1 | Nó, ambiente de execução e artefato são do diagrama de implantação; o componente não fica dentro do nó, e sim o artefato que o manifesta. O caminho entre nós leva o protocolo | Deployments: Node, Artifact, CommunicationPath (número a conferir) | `node`, `artifact`, `--` | `arquitetura` |
| DP2 | `cloud` e `database` não são elementos UML; usa-se `node` ou `artifact` com estereótipo | Deployments; Profiles: Stereotype (número a conferir) | `node "X" <<database>>` | `arquitetura` |
| GE1 | Todo diagrama tem nome e tipo (moldura `uc`, `stm`, `act`, `sd`, `cmp`, `class`) | Diagrams: Frame (número a conferir) | `title` | todos |

Cada regra do D2 vira um `Verificar:` nas tarefas; as que o script consegue provar viram a etapa (e) do check (D8).

### D3. Exceções declaradas

O que a UML manda e o PlantUML não desenha, ou que o dono decidiu manter, fica registrado aqui e em `docs/README.md`.

| Desvio | Motivo | Onde se declara |
|---|---|---|
| `modelo-conceitual` em notação de Chen e `modelo-logico` em pé de galinha | Não são notações UML; o curso espera modelos ER | Frase no capítulo 05, antes das duas figuras |
| Cores e legenda de status dos casos de uso | Cor não tem semântica UML; é a decisão D6 da change arquivada `docs-casos-de-uso` | Texto da seção "Diagrama de casos de uso" |
| Moldura com cabeçalho (`uc [...]`, `stm [...]`) | O PlantUML não desenha o cabeçalho da moldura; o título e a legenda da figura o substituem (GE1) | `docs/README.md` |
| Compartimento "extension points" do caso de uso | O PlantUML não desenha o compartimento; o ponto de extensão vai na nota da relação (UC3) | `docs/README.md` |
| Código F1 a F13 antes do gatilho da transição, **exceto** na seta do estado inicial (ST2: só efeito; o F1 vai na nota da seta) | Liga a seta ao Quadro 2.6; a gramática da transição não tem nome. Decisão do dono em 09/12/2026 | Parágrafo da Figura 2.1 e `docs/README.md` |
| Numeração das mensagens nas sequências, se mantida | É notação de diagrama de comunicação (pergunta 2 da proposta; decidida nas changes pendentes) | A change que redesenhar a sequência |

### D4. Casos de uso: seis diagramas, um por pacote

**Decisão (dono, 09/12/2026).** Cada pacote do capítulo 02 vira um diagrama: sujeito Esclari com só os casos de uso dele, e os atores que os usam fora do retângulo. A legenda de status (D3) continua em cada um.

| Figura | Arquivo | UC |
|---|---|---|
| 2.4 | `casos-de-uso-acesso` | UC-101 a UC-104 |
| 2.5 | `casos-de-uso-atendimento-aluno` | UC-201 a UC-209 |
| 2.6 | `casos-de-uso-atendimento-setores` | UC-301 a UC-310 |
| 2.7 | `casos-de-uso-conhecimento` | UC-401 a UC-404 |
| 2.8 | `casos-de-uso-administracao` | UC-501 a UC-510 |
| 2.9 | `casos-de-uso-rotinas` | UC-601 a UC-607 |

Todas as relações `extend` (UC-202, 203, 204, 205, 304 e 507) ficam dentro de um único pacote, então a divisão não corta nenhuma.

**Notação.**

- A relação `extend` leva a condição numa nota ligada à seta. A condição vem do texto do UC no capítulo 02: por exemplo, UC-204 estende UC-203 "quando há dúvida entre assuntos" e UC-205 "quando o aluno tem mais de uma matrícula ativa".
- O ponto de extensão vai na mesma nota.
- Os atores repetem em cada diagrama que os usa, com a generalização `Usuário <|-- tipo` que existe hoje.
- O Líder de semestre é especialização do Usuário (como no capítulo 02), e não do Aluno (como o `contexto` desenhava).

**Alternativa recusada: dois diagramas, sem pacotes.** Mantém as Figuras 2.4 e 2.5 e o texto, mas o equipe teria 31 casos de uso sem agrupamento, e a série do ID (UC-3xx, 4xx, 5xx, 6xx) seria a única pista do pacote.

### D5. `contexto` como diagrama de casos de uso de resumo

**Decisão.** Esclari é o sujeito, e dentro dele há seis casos de uso de resumo, um por pacote. Os atores são o Usuário (com Aluno, Atendente, Líder e Gestor), o Sistema (agendador), como nos diagramas do capítulo 02, e os três sistemas externos (provedor de IA, SMTP, Web Push). As ligações vêm das colunas de atores do Quadro 2.12 (conferido em 09/12/2026: os 44 UC batem com os diagramas atuais).

| Caso de uso de resumo | Pacote | Atores ligados |
|---|---|---|
| Entrar e cuidar do acesso | UC-1xx | Usuário; SMTP |
| Tirar dúvidas e pedir atendimento | UC-2xx | Aluno; provedor de IA |
| Atender chamados | UC-3xx | Atendente, Líder; SMTP; Web Push |
| Manter a base de conhecimento | UC-4xx | Gestor; provedor de IA |
| Administrar e acompanhar o atendimento | UC-5xx | Gestor, Atendente |
| Cumprir prazos e avisos | UC-6xx | Sistema (agendador); SMTP; Web Push |

Os casos de uso de resumo não têm ID `UC-xxx`; o nome do pacote e a série fazem a ligação com os 44 do capítulo 02.

**Saem da figura:**

- as setas de fluxo de dados e seus rótulos ("login com CPF e senha", "resposta, protocolo ESC-NNNNNN"), que passam para o texto do capítulo 01;
- os seis sistemas "além do MVP" e "fora do MVP" (Moodle, MCP, WhatsApp, sistema acadêmico, Portal do Aluno, financeiro), que o capítulo 01 já lista na seção "Fora do escopo" e no Quadro 1.3.

**Alternativa: diagrama de componentes** com interfaces entre o Esclari e os sistemas externos. Foi oferecida ao dono, que escolheu casos de uso (09/12/2026).

### D6. Estados: forma nova dos três diagramas

Regras de ST1 a ST7, aplicadas assim:

- **Estado inicial.** Um só por região, e a seta que sai dele leva só efeito.
  - `estados-chamado`: `[*] --> Aberto : / sem responsável`, com nota na seta ("F1: nasce quando o aluno transfere a conversa ou pede atendimento direto"). O gatilho e o código F não podem ficar na transição inicial (ST2).
  - `estados-artigo`: `[*] --> Rascunho : / criar o artigo`.
  - `estados-conversa`: `[*]` leva a uma escolha (`<<choice>>`): `[atendimento direto] --> Transferida`, `[else] --> Aberta`. Hoje há dois `[*] -->`.
- **Estado terminal.** `Fechado` (chamado) e os quatro desfechos da conversa são estados persistentes: ficam sem seta de saída. Hoje `Fechado --> [*]` é uma transição de conclusão (ST6), que disparia na hora e faria de `Fechado` um estado que nunca se observa.
- **Gatilhos de tempo.** `after(7 dias)` na confirmação do resolvido (F7) e na resolução sem resposta (F12); `after(prazo da etapa)` na subida por prazo (F10); `after(30 minutos)` na conversa. A conversa ganha a autotransição `Aberta --> Aberta : mensagem do aluno`, que reinicia o prazo (ST7).
- **Guardas que se excluem.**
  - F2 passa a `responder [sem a marca "aguardando"]`, e F3, a `responder [com a marca "aguardando"]`. Hoje as duas saem de Aberto com o mesmo gatilho e só F3 tem guarda.
  - F6 (rejeitar) vai a um `<<choice>>`: `[há responsável ativo] --> Em atendimento`, `[else] --> Aberto`.
- **Duas guardas na mesma seta.** Sai o `[em andamento]` redundante do F5, F8, F9, F10 e F11 (a seta já sai do estado composto, que só vale em andamento), e a guarda que sobra fica sozinha.
- **Triggers conjugados.** F7 vira duas setas: `F7: confirmar / motivo = confirmado` e `F7: after(7 dias) / motivo = fechado automaticamente`. F10 vira duas: `subir` (de qualquer estado em andamento) e `after(prazo da etapa)` (só de Aberto e Em atendimento, como diz o Quadro 2.6).
- **Lacuna de conteúdo.** Acrescenta-se Aguardando aluno → Em atendimento por `responder [sem a marca "aguardando"]` (F3), que o Quadro 2.6 prevê e o diagrama não tem (pergunta 5 da proposta).

### D7. Desvios dos diagramas que as changes pendentes reescrevem

Lista de partida; cada change confere o diagrama que entrega contra o checklist inteiro do D2.

| Diagrama | Change | Desvios vistos na leitura |
|---|---|---|
| `classes` | `docs-modelo-de-dados` | CL1 (`string`, `bool`, `int`, `DateTime`); enumerações citadas e não declaradas (CL1); CL3 ("responsável", "solicitante", "categoria atual" são papéis, mas aparecem como nome de associação); CL4 (`VinculoCurso`); CL5 (`Usuario.papeis`); CL6 (`: void`) |
| `arquitetura` | `docs-arquitetura-e-implantacao` | CP1 (sem interfaces; `componentStyle rectangle` esconde «component»); DP1 e DP2 (`node` com `component`, `cloud`, `database`); ator no diagrama de componentes |
| `sequencia-*` (4) | `docs-arquitetura-e-implantacao` | SQ1 (linhas de vida sem `:Tipo`); SQ2 (sem resposta nas chamadas síncronas; e-mail e push como síncronos); SQ3 (mensagens em frase); `database` como ícone; `autonumber` |
| `fluxo-principal` | `docs-interface-e-template` | AT3 (conectores `(A)` e `detach`) |
| `modelo-*` | `docs-modelo-de-dados` | Exceção do D3; só confirmar que a nota do capítulo 05 existe |

### D8. Etapa (e) do check

Só as regras sem falso positivo entram em `.claude/scripts/check-docs.mjs`; o resto fica no `Verificar:` de cada tarefa e nas changes pendentes.

| Regra | O que a etapa faz |
|---|---|
| CL1 | Em `src/diagramas/classes*.puml` **alterados** (o `classes.puml` de out/2026 ainda tem os tipos antigos até a `docs-modelo-de-dados`), falha com `: string`, `: bool`, `: int`, `: float`, `: void` e `DateTime` sem declaração `<<dataType>>` no mesmo arquivo |
| ST1 | Em `src/diagramas/estados-*.puml`, falha se há mais de um `[*] -->` no mesmo nível de chaves |
| ST2 | Falha se um `[*] -->` tem rótulo que não começa com `/` (depois de tirar a marca `<back:white>`) |
| ST6 | Falha se um estado dos 3 arquivos tem `--> [*]` e também outra seta de saída. É mais estreita que a decisão do D6 (nenhum `--> [*]` nos 3 diagramas): essa é provada pelo `grep` das tarefas 4.1 a 4.3, e uma change pendente que queira um estado final de verdade o declara no D3 |

Os casos de teste da etapa (um por regra, inserido e retirado) estão na tarefa 7.1. A etapa está em `checkUml()`: imprime `(e) padrão UML: N problema(s); ...` e, a cada violação, `arquivo:linha: regra: mensagem`. A ST1 conta por bloco de chaves (dois estados compostos irmãos, cada um com um `[*]`, passam) e ignora as linhas dentro de `note ... end note`; a seta inicial sem rótulo passa na ST2.

### D9. Ordem

1. Esta change (`docs-diagramas-uml`) é aplicada e arquivada primeiro.
2. As 4 pendentes recebem, no `proposal.md`, a linha "Os diagramas seguem o checklist de `docs-diagramas-uml` (D2), e os desvios do D7 são deste diagrama".
3. Cada uma confere o diagrama que entrega contra o D2, e a etapa (e) do check pega as regras mecânicas.

## Risks / Trade-offs

- **O número da cláusula não foi conferido no PDF** → a coluna do D2 usa só o título; o dono confere os números na tarefa 1.1. As regras ST1 e ST2 vêm de fontes secundárias e da errata UMLR-803 (ver Context), e o resto do D2, do conhecimento da especificação; nenhuma linha foi lida no PDF.
- **O PlantUML pode não aceitar `after(...)` com acento no rótulo, ou `<<choice>>` dentro de estado composto** → cada diagrama é renderizado e aberto (a tarefa traz a conferência); se o PlantUML recusar, a regra vira desvio declarado no D3, e não uma gambiarra no desenho.
- **Seis diagramas de casos de uso mudam as Figuras 2.4 e 2.5 e quem as cita** → só o capítulo 02 as cita (conferido por `grep`); a tarefa 4.2 renumera e confere.
- **A etapa (e) pode recusar uma construção válida que as changes pendentes queiram usar** → ela só cobre `classes*.puml` e `estados-*.puml`; um falso positivo vira correção da regra na etapa, com o caso de teste.
- **Desvio mantido em silêncio** → todo desvio mantido está no D3 e em `docs/README.md`; o `Verificar:` de cada tarefa lista o que ainda diverge.

## Migration Plan

Só documentação. Sem migração. Reverter é `git revert` do commit, que devolve os `.puml` e os PNG antigos; os 2 PNG removidos voltam do git.

## Open Questions

As três perguntas da proposta, com os padrões assumidos (convenção do projeto: decisão de produto vira pergunta em aberto com o padrão). Nenhuma muda a divisão em tarefas; cada uma muda só o diagrama ou a frase que cita. Se o dono discordar de alguma, é `/openspec-update-change` antes do apply. O número de diagramas de casos de uso (D4) e os códigos F (D3) foram decididos pelo dono em 09/12/2026.
