# Design

## Context

Motivação e recorte: ver `proposal.md`. Este design fixa a numeração, o mapa de IDs e a ordem do trabalho, e registra o que a leitura do código mostrou de diferente do proposal. Conferido em 09/12/2026, com o repositório do código em `39b9d70` (5 commits depois de `ed89170`, o commit citado no capítulo 01; só mudam telas do editor de fluxos e documentos).

**Alcance dos IDs.** Além dos capítulos que o proposal listava, citam IDs o capítulo 10, os casos de uso do próprio capítulo 02 (linha 271 em diante) e seis fontes PlantUML: `casos-de-uso`, `fluxo-principal`, `sequencia-atendimento`, `sequencia-chamado`, `sequencia-conversa` e `sequencia-login`. O `README.md` não cita nenhum. O RNF-16 cita a BR-A8, que não existe no Quadro 2.5.

**O que o código faz e o capítulo 02 não diz:**

| Ponto | Comportamento em `39b9d70` | Fonte |
|---|---|---|
| Resolver | Vale em Aberto, Em atendimento e Aguardando aluno, e não só em Em atendimento | `PermissoesChamado.cs` |
| Resposta da equipe | Pode levar de Aberto direto a Aguardando aluno; sem a marca "aguardando", tira o chamado de Aguardando aluno | `Chamado.ResponderComoEquipe` |
| Resposta do aluno em Resolvido | É tratada como rejeição da resolução, com o mesmo prazo | `ResponderChamado.cs` |
| Responsável desativado | O chamado não fechado perde o responsável. De Em atendimento ou Aguardando aluno, volta a Aberto; em Resolvido, o estado não muda | `Chamado.DevolverAFila` |
| Encaminhar e reclassificar | Tiram o chamado do fluxo: ele deixa de subir de etapa | `Chamado.Encaminhar`, `Reclassificar` |
| Artigo | Arquivado pode voltar a ativo, e rascunho pode ser arquivado. Documento só tem ativo e arquivado | `Artigo.cs`, `Documento.cs` |
| Validade | É calculada na leitura, nunca gravada. O item vencido continua ativo, mas o assistente não o usa | AD-069, `Validade.cs` |
| Anexos e IA | Os anexos da conversa vão para o provedor; os do chamado, não. O RNF-03 atual diz que nenhum vai | `MontarPrompt.cs` |
| Autenticação | Sessão por cookie. Do Identity, o código usa só o `PasswordHasher` | `Acesso/` |
| Tipo de usuário | Cada usuário tem um único tipo. A escolha de perfil do RNF-16 não existe | AD-076 |
| Tempo de resolução | Desconta o tempo em Aguardando aluno, e os duplicados saem dos indicadores | `CalculoIndicadores.cs`, `LeitorIndicadores.cs` |
| Indicadores | Além dos 14 do painel, há mediana e P90, percentual no prazo, atraso atual e categoria certa na abertura | `CalculoDetalhe.cs`, `ClassificacaoNaAbertura.cs` |

## Goals / Non-Goals

**Goals:**

- Nenhum ID de RF novo coincide com um antigo, e o check do repositório prova isso a cada turno.
- Cada regra do capítulo 02 pode ser conferida em um arquivo ou teste do código.
- Os quadros 2.1 a 2.8 mantêm o número, porque as propostas das changes 3 a 6 os citam.

**Non-Goals:**

- Reescrever a prosa dos capítulos 04, 05, 07, 08 e 10 ou o conteúdo dos casos de uso. Até as changes 3 a 7, eles têm IDs novos e texto antigo.
- Trocar IDs em `src/prototipo/`, `docs/pesquisas/`, `docs/requisitos-abnt-v1/`, `docs/relatorios-periodicos/`, `docs/acompanhamento/` e `presentation/`, que são registro histórico.
- Alterar o código do produto. Uma divergência entre código e decisão vira nota no capítulo, e não correção.

## Decisions

### D1. RF em série por grupo, com três dígitos

Decisão do dono em 09/12/2026. A centena indica o grupo, e um número removido não é reutilizado.

| Série | Grupo | Requisitos previstos |
|---|---|---|
| RF-1xx | Acesso | 101 entrar com CPF e senha · 102 primeiro acesso por link · 103 ativar e desativar a verificação em duas etapas · 104 trocar a senha |
| RF-2xx | Assistente | 201 conversar · 202 responder só com base nas fontes vigentes · 203 fazer pergunta de esclarecimento · 204 avisar que não há base · 205 recusar assunto fora do escopo · 206 anexar arquivo à conversa · 207 perguntar "Isso resolveu?" · 208 encerrar com um desfecho · 209 guardar as citações e a versão |
| RF-3xx | Abertura do chamado | 301 falar com atendente · 302 escolher o assunto · 303 escolher a matrícula · 304 definir a categoria e a origem · 305 preencher o chamado · 306 gerar o protocolo · 307 um chamado por conversa · 308 pedir atendimento direto |
| RF-4xx | Atendimento | 401 controlar os estados · 402 fechado é final · 403 um setor por chamado e fila do setor · 404 assumir · 405 responder e registrar nota · 406 mensagens imutáveis · 407 anexar ao chamado · 408 resolver, confirmar e rejeitar · 409 cancelar · 410 encaminhar · 411 subir de etapa · 412 reclassificar · 413 marcar como duplicado · 414 usar resposta pronta · 415 intervir · 416 avisar o aluno · 417 manter o histórico · 418 lembrar, resolver e fechar por prazo · 419 calcular e avisar o atraso |
| RF-5xx | Fluxos | 501 rotear pelo caminho · 502 fluxo de "Não classificado" · 503 editar o rascunho · 504 testar · 505 publicar versão · 506 subir por prazo |
| RF-6xx | Conhecimento | 601 manter artigos · 602 ativar e arquivar · 603 versionar · 604 manter documentos PDF · 605 controlar e renovar a validade · 606 avisar o vencimento · 607 criar artigo a partir de chamado |
| RF-7xx | Administração | 701 cadastrar usuário · 702 gerenciar tipos e funções · 703 importar matrículas · 704 desativar usuário · 705 manter setores, categorias, cursos e respostas prontas |
| RF-8xx | Indicadores e consulta | 801 painel · 802 prazos e distribuição dos tempos · 803 categoria certa na abertura · 804 buscar chamados · 805 exportar CSV |

Alternativas: manter os números e continuar do RF-31 (a lista deixa de seguir os grupos); renumerar de RF-01 em diante (o ID novo se confunde com o antigo, e nenhuma busca prova a troca).

### D2. RNF, BR e F mantêm o número quando o tema continua

Nesses três casos não há renumeração, só reescrita, acréscimo no fim e remoção sem reuso.

- **RNF-01 a RNF-16** ficam. O RNF-16 passa a dizer que cada usuário tem um único tipo e que as funções só são conhecidas depois do login. Novos: RNF-17 sessão (1 h sem uso, 8 h no máximo); RNF-18 mascaramento de e-mail e números antes do envio à IA; RNF-19 limites por minuto (acesso 5 por IP; mensagens 10, ações no chamado 30 e exportação 5 por usuário); RNF-20 concorrência por versão do chamado; RNF-21 isolamento por instituição; RNF-22 falha do provedor de IA vira `sem_base`.
- **BR**: saem BR-E2, BR-E3 e BR-E4 (regra de roteamento e setor de triagem), substituídas por BR-E6 em diante. A BR-A8 é escrita pela primeira vez, com o conteúdo do RNF-16. As regras novas entram no fim do grupo (A, B, C, D, E, G), e os prazos ganham o grupo J.
- **F1 a F9** ficam, com origem e destino corrigidos pela tabela do Context. Novas: F10 subir de etapa; F11 marcar como duplicado; F12 resolução automática por falta de resposta; F13 responsável desativado. A rejeição sem responsável ativo, que leva a Aberto, é variação da F6.

### D3. Cada ID antigo tem um só destino para a troca mecânica

O Quadro 2.3 mostra todos os destinos; a troca usa o principal.

| Antigo | Novo | Antigo | Novo | Antigo | Novo |
|---|---|---|---|---|---|
| RF-01 | RF-201 | RF-11 | RF-403 | RF-21 | RF-407 |
| RF-02 | RF-202 | RF-12 | RF-501 | RF-22 | RF-416 |
| RF-03 | RF-207 | RF-13 | RF-502 | RF-23 | RF-417 |
| RF-04 | RF-204 | RF-14 | RF-412 | RF-24 | RF-601 |
| RF-05 | RF-208 | RF-15 | RF-401 | RF-25 | RF-602 |
| RF-06 | RF-209 | RF-16 | RF-402 | RF-26 | RF-603 |
| RF-07 | RF-307 | RF-17 | RF-404 | RF-27 | RF-801 |
| RF-08 | RF-301 | RF-18 | RF-405 | RF-28 | RF-701 |
| RF-09 | RF-305 | RF-19 | RF-406 | RF-29 | RF-702 |
| RF-10 | RF-306 | RF-20 | RF-410 | RF-30 | RF-704 |

Destinos secundários, só no Quadro 2.3: RF-04 → RF-301; RF-09 → RF-304; RF-15 → RF-408, RF-409 e RF-418; RF-25 → RF-605.

- A troca é feita em **uma só passagem**, com uma expressão regular e uma função que consulta o mapa. Assim, nenhum ID é trocado duas vezes.
- **Faixas são expandidas antes da troca**: "RF-07 a RF-10" vira "RF-307, RF-301, RF-305 e RF-306", porque a ordem nova não é contínua. Faixas de RNF e de BR ficam como estão, se todos os IDs existirem.
- Citação a BR-E2, BR-E3 ou BR-E4 vira a regra nova do mesmo assunto, trocada à mão.
- O script da troca é descartável e não entra no repositório. O mapa fica no Quadro 2.3.

### D4. O Quadro 2.3 é o único lugar com IDs antigos

O quadro cobre RF, RNF, BR e F, com ID antigo, ID novo e situação (mantido, reescrito, renumerado ou removido). Os mantidos de RNF, BR e F ocupam uma linha por grupo, que lista cada ID. O quadro fica entre os comentários `<!-- ids-antigos: início -->` e `<!-- ids-antigos: fim -->`, que o check ignora. O mapa atual, da versão 1 para a 2, sai do texto e continua no histórico do git. Uma frase avisa que o protótipo e as pesquisas citam numerações anteriores.

### D5. Etapa (d) no `check-docs.mjs`

A etapa usa a mesma lista de exclusões do nome antigo e falha, fora do trecho do Quadro 2.3, quando acha:

1. `RF-` com dois dígitos;
2. um ID removido: BR-E2, BR-E3 ou BR-E4;
3. um RF, RNF, BR ou F que não tem linha de definição no capítulo 02.

Referências a grupo, como "BR-A a BR-I", não têm número e ficam fora da conferência. Transições F só são conferidas em `docs/` e `src/diagramas/`, com o formato `\bF\d{1,2}\b`. A etapa protege também as changes 3 a 8. Alternativa: uma busca manual, só no fim desta change; foi descartada porque as próximas changes mexem nos mesmos IDs.

### D6. Quadros novos depois do 2.8 e figuras novas depois da 2.1

- Os Quadros 2.1 a 2.8 mantêm número e tema. Uma seção nova, "Funções, permissões e prazos", entra depois de "Restrições", com o Quadro 2.9 (funções por tipo de usuário), o 2.10 (ações por papel e estado) e o 2.11 (os 7 prazos).
- Os casos de uso passam dos Quadros 2.9 a 2.31 para 2.12 a 2.34.
- A Figura 2.1 continua sendo a dos estados do chamado. Entram a Figura 2.2 (conversa) e a 2.3 (artigo), e o diagrama de casos de uso passa a ser a Figura 2.4.
- A menção "hoje Quadro 2.9" na proposta de `docs-casos-de-uso` passa a "hoje Quadro 2.12".

### D7. Funções além do MVP aparecem marcadas

O Quadro 2.9 lista as 13 funções, para bater com o código, e marca `aparencia.gerenciar`, `integracoes.gerenciar` e `mcp.usar` como "além do MVP". A `mcp.usar` continua nas colunas Atendente e Líder de semestre, que a recebem por padrão. Nenhum RF é escrito para as três.

### D8. Regra do Status

Decisão do dono em 09/12/2026. "Desenvolvido" exige implementação e ao menos um teste automatizado em `Esclari.Api.Tests` ou `web/` que exercite o requisito, em `39b9d70`. Sem teste, o status é "Em desenvolvimento". A evidência (arquivo e teste de cada RF) fica em `openspec/changes/docs-requisitos-e-regras/evidencias.md`, e não no capítulo. O texto acima do Quadro 2.2, que hoje diz que só existe o protótipo, é reescrito. A prioridade segue o recorte do capítulo 01: "Must" para o fluxo principal e "Should" para o que o piloto consegue dispensar.

### D9. Diagramas

- `estados-chamado.puml`: F1 a F13. Cancelado e duplicado aparecem como motivo do fechamento, e não como estado.
- `estados-conversa.puml`: aberta e os quatro desfechos. Responder "Não" não encerra a conversa.
- `estados-artigo.puml`: rascunho, ativo e arquivado, com a volta de arquivado a ativo. A validade entra como nota, porque é calculada.
- Cada `.puml` e o PNG dele são alterados na mesma tarefa, porque o check roda ao fim de cada turno.

### D10. Perguntas em aberto seguem os padrões já assumidos

Valem os padrões do capítulo 01 e do proposal: liderança, Web Push e tempo real entram no MVP; o prazo de retenção do MEC fica "pendente"; o aceite da UNIVAG para o uso da OpenAI é registrado no Quadro 2.8 como restrição. Uma resposta diferente vira change própria.

## Risks / Trade-offs

- [Até a change 7, os capítulos 04, 05, 07, 08 e 10 citam IDs novos com texto antigo] → É a ordem planejada. Uma nota no início do Quadro 2.2 diz que o capítulo 02 prevalece.
- [Um ID trocado pode apontar para um requisito com sentido mais amplo que o da frase] → O mapa tem um destino principal, e a revisão do diff lê cada linha alterada.
- [O quadro de RNF e BR mantém o número com texto novo, e documentos antigos passam a apontar para outra redação] → O Quadro 2.3 marca esses casos como "reescrito".
- [O repositório do código avança durante a change] → A conferência é feita em `39b9d70`, e o capítulo cita esse commit.
- [A etapa (d) pode confundir "F1" com outra sigla] → O formato é conferido só em `docs/` e `src/diagramas/`; uma ocorrência legítima é reescrita.

## Migration Plan

1. Reescrever o capítulo 02 (com o Quadro 2.3) e os três diagramas de estado.
2. Trocar os IDs no restante do repositório, em uma passagem, e gerar de novo os PNG afetados.
3. Ligar a etapa (d) do check, que só passa depois do passo 2.

Para desfazer, reverta o commit da change: nada é publicado fora do repositório, e o push depende do "ok" do dono.
