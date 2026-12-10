# Plano de testes de usabilidade

Este capítulo apresenta o plano dos testes de usabilidade do Esclari. **É um plano: nenhum teste de usabilidade foi executado até agora.** O roadmap prevê esses testes na Fase 2 (Validação), com tarefas reais e sem explicar a interface ao participante. Os testes usam o Esclari na instituição de demonstração `demo`, com dados fictícios.

## Objetivos

- Verificar se o aluno resolve uma dúvida com o assistente, sem ajuda.
- Verificar se o aluno abre um chamado quando o assistente não resolve, sem perder o contexto da conversa.
- Verificar se o atendente consegue atender e encaminhar um chamado para outro setor.
- Verificar se a coordenação consegue criar e ativar um artigo e ler os indicadores.
- Identificar barreiras de navegação e pontos de confusão na interface.
- Verificar se o aluno entende que a resposta do assistente traz a fonte e se encontra o botão "Falar com atendente" quando a resposta não resolve.

## Participantes

Os participantes representam os três perfis do Esclari, como mostra o Quadro 10.1. O modelo da PUC Minas recomenda no mínimo 5 participantes.

Quadro 10.1 — Participantes previstos

| Grupo | Perfil no Esclari | Cenários | Quantidade |
| --- | --- | --- | --- |
| Alunos de ADS | Aluno | C1, C2 | [a preencher pelo grupo] |
| Atendentes dos setores | Atendente | C3 | [a preencher pelo grupo] |
| Coordenação dos cursos de tecnologia | Gestor | C4, C5 | [a preencher pelo grupo] |

Fonte: elaborado pelos autores (2026).

Duas perguntas do roadmap ainda estão abertas e podem mudar este quadro: se a coordenação é um setor de atendimento (Q11) e quem vê o painel de indicadores (Q12).

## Ambiente e procedimento

- **Aplicação**: o Esclari, aberto no navegador, em computador ou celular, na instituição de demonstração `demo`. O capítulo 7, em "Instruções de acesso", diz como subir o sistema.
- **Dados**: a `demo` só tem contas, matrículas, artigos e chamados fictícios. Nenhum dado real de aluno, de atendente ou de gestor entra no teste. Antes de cada sessão, o moderador deixa a `demo` com os dados de partida do cenário (por exemplo, o chamado na fila do setor, no C3). Como restaurar a `demo` entre as sessões: [a preencher pelo grupo].
- **Acesso**: cada participante entra com uma conta fictícia da `demo`, do perfil do cenário, informando instituição, CPF e senha (RF-101). Como não há autocadastro (RNF-12), o moderador deixa as contas prontas antes da sessão.
- **Condução**: o moderador lê a tarefa e não explica a interface. Ele só ajuda se o participante pedir, e registra o pedido.
- **Dispositivo e local de cada sessão**: [a preencher pelo grupo].

## Cenários de teste

Os cinco cenários seguem o fluxo principal do Esclari: perguntar, tentar resolver, registrar, direcionar, atender, resolver e medir. Os requisitos citados são os da especificação do projeto.

Quadro 10.2 — Cenário C1: perguntar ao assistente

| Item | Descrição |
| --- | --- |
| Perfil | Aluno |
| Objetivo | Avaliar se o aluno encontra uma resposta pelo assistente, sem ajuda. |
| Contexto | O aluno precisa de um atestado de escolaridade e não sabe como emitir. |
| Tarefa | "Descubra como emitir seu atestado de escolaridade." |
| Critério de sucesso | O participante abre o assistente, faz a pergunta, lê a resposta e responde Sim ou Não em "Isso resolveu?". |
| Requisitos | RF-201, RF-202, RF-207 |

Fonte: elaborado pelos autores (2026).

Quadro 10.3 — Cenário C2: abrir chamado

| Item | Descrição |
| --- | --- |
| Perfil | Aluno |
| Objetivo | Avaliar se o aluno transforma a conversa em chamado e o encontra depois. |
| Contexto | A resposta do assistente não resolveu o problema do aluno. |
| Tarefa | "A resposta não resolveu. Peça ajuda à equipe e depois encontre o seu pedido." |
| Critério de sucesso | O participante responde Não, confirma a abertura do chamado, vê o protocolo no formato ESC-NNNNNN e encontra o chamado em "Minhas solicitações". |
| Requisitos | RF-301, RF-305, RF-306 |

Fonte: elaborado pelos autores (2026).

Quadro 10.4 — Cenário C3: atender e encaminhar

| Item | Descrição |
| --- | --- |
| Perfil | Atendente |
| Objetivo | Avaliar se o atendente assume, responde e encaminha um chamado. |
| Contexto | Um chamado chegou à fila do setor do atendente, mas o assunto é de outro setor. |
| Tarefa | "Assuma o chamado indicado, responda ao aluno e encaminhe o chamado para o setor certo." |
| Critério de sucesso | O participante assume o chamado, envia uma resposta pública e o encaminha para outro setor com o motivo registrado. O chamado sai da fila do setor de origem. |
| Requisitos | RF-401, RF-405, RF-410 |

Fonte: elaborado pelos autores (2026).

Quadro 10.5 — Cenário C4: ativar artigo

| Item | Descrição |
| --- | --- |
| Perfil | Gestor |
| Objetivo | Avaliar se a coordenação cria e ativa um artigo na base de conhecimento. |
| Contexto | Uma dúvida frequente dos alunos ainda não tem artigo. |
| Tarefa | "Crie um artigo com a resposta para esta dúvida e deixe-o disponível para o assistente usar." |
| Critério de sucesso | O participante cria o artigo e o ativa. O artigo aparece com a situação ativo (RF-602). |
| Requisitos | RF-601, RF-602 |

Fonte: elaborado pelos autores (2026).

Quadro 10.6 — Cenário C5: consultar indicadores

| Item | Descrição |
| --- | --- |
| Perfil | Gestor |
| Objetivo | Avaliar se a coordenação lê os indicadores sem ajuda. |
| Contexto | A coordenação quer saber quais assuntos geram mais chamados. |
| Tarefa | "Descubra qual categoria tem mais chamados." |
| Critério de sucesso | O participante abre os indicadores e responde a categoria certa. |
| Requisitos | RF-801 |

Fonte: elaborado pelos autores (2026).

Tempo máximo esperado para cada cenário: [a preencher pelo grupo].

Texto da dúvida usada no cenário C4: [a preencher pelo grupo].

## Métodos de coleta de dados

O moderador observa cada sessão e registra as métricas do Quadro 10.7.

Quadro 10.7 — Métricas coletadas por cenário

| Métrica | Tipo | Como coletar |
| --- | --- | --- |
| Conclusão da tarefa | Quantitativa | Sim ou não, pelo critério de sucesso do cenário |
| Tempo | Quantitativa | Segundos entre o fim da leitura da tarefa e a conclusão ou a desistência |
| Erros | Quantitativa | Número de caminhos errados ou ações desfeitas |
| Pedidos de ajuda | Quantitativa | Número de vezes que o participante pediu ajuda ao moderador |
| Comentários e dificuldades | Qualitativa | Anotações do moderador e falas do participante |

Fonte: elaborado pelos autores (2026).

Ao final, o participante responde a um questionário curto:

1. A interface foi fácil de entender?
2. Em qual etapa você teve dificuldade?
3. O que você mudaria?

Para atender à LGPD, os participantes são identificados só como P1, P2 e assim por diante. Nenhum dado que identifique a pessoa entra no registro. Termo de consentimento: [a preencher pelo grupo].

## Cronograma

Datas das sessões de teste: [a preencher pelo grupo].

Os resultados serão registrados no capítulo de registro de testes de usabilidade.
