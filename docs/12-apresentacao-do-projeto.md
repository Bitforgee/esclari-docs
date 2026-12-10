# Apresentação do projeto

Este capítulo reúne o título do projeto, o pitch da ideia inicial, o retorno do professor orientador ao pitch, as apresentações e os materiais da feira.

## Título do projeto

O título do projeto é **Esclari (BitForge)**.

O nome segue a regra que o professor orientador deu em aula, em 01/09/2026: o nome do produto fica fora dos parênteses, e o nome do grupo fica dentro. Esclari é o produto. BitForge é o grupo. O código do produto está em [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari).

Até 15/11/2026, quando o produto mudou de nome, o título apresentado em aula era Univag One (BitForge). <!-- nome-antigo: histórico -->

## Pitch

O grupo apresentou o pitch da ideia inicial em aula, em 02/09/2026. O professor pediu que cada pitch mostrasse quem é o cliente, qual é o principal problema, como o grupo pretende resolvê-lo, qual ODS tem mais relação com o projeto e como medir a contribuição do projeto. O texto abaixo resume o que o grupo disse, segundo a transcrição da aula.

O grupo apresentou o Univag One como "tudo que o aluno precisa em um só lugar". <!-- nome-antigo: histórico -->

**Cliente.** O grupo foi buscar o problema na coordenação dos cursos de tecnologia do Univag.

**Problema.** Segundo o grupo:

- a coordenadora atendia os alunos pelo WhatsApp. As mensagens mais antigas iam ficando para baixo, e muitas dúvidas ficavam sem resposta;
- a coordenação tentou dividir o atendimento entre os representantes de turma e o e-mail;
- não existe um histórico oficial e rastreável das conversas;
- demandas simples chegam direto à coordenadora, como "como emito meu boleto" e "como peço o atestado de escolaridade". O próprio aluno resolveria isso no portal, mas os alunos novos não sabem onde encontrar;
- o atendimento é só a ponta do iceberg: a coordenadora também faz a gestão dos professores e organiza provas, horários, eventos, protocolos e processos institucionais;
- o grupo contou que os alunos às vezes esperavam 3 horas ou mais por uma resposta, porque a coordenadora estava muito ocupada.

Esse foi o único número citado no pitch. Os números de volume e de tempo vieram depois, na entrevista com a coordenação (ver `acompanhamento/feedback-cliente.md`).

**Solução.** O grupo propôs reorganizar o fluxo de atendimento:

- o aluno entra em uma plataforma única e conversa com um agente inteligente;
- o agente consulta uma base de conhecimento cadastrada pela coordenação e pelos professores e responde na hora as dúvidas recorrentes. Por exemplo, mostra em que aba do portal o aluno emite o boleto;
- se o agente não resolve, abre um chamado (*ticket*);
- o chamado vai para o representante de turma ou para o setor responsável e sobe para a coordenação só quando necessário;
- o histórico fica registrado, com categorização automática e encaminhamento para o destino certo;
- os dados dos atendimentos mostram os temas mais recorrentes e ajudam a coordenação a decidir onde agir.

O grupo resumiu a proposta assim: "a gente não substitui as pessoas, a gente apenas organiza o fluxo para que cada nível atue onde gera mais valor". O lema apresentado foi "a demanda certa para a pessoa certa no momento certo", com "menos ruído, mais registro e um melhor atendimento".

**ODS.** A transcrição da aula não registra nenhum ODS no pitch do grupo. ODS do projeto: [a preencher pelo grupo].

**Indicadores.** Para medir a contribuição do projeto, o grupo citou:

- o tempo médio até a primeira resposta;
- o tempo de resolução;
- os assuntos mais recorrentes na semana;
- a porcentagem de dúvidas resolvidas automaticamente.

O grupo disse que pensava em incluir outros indicadores além desses.

## Retorno do professor ao pitch

O professor orientador comentou o pitch na mesma aula, em 02/09/2026:

- muitos *call centers* usam uma solução parecida, com um *chatbot* como primeira camada de atendimento. O *chatbot* pode ser alimentado com o histórico que já existe, com o manual do aluno e com outros documentos. Ele sugeriu as Gems do Google Gemini, que os alunos podem usar de graça por um ano, ou outros modelos de *machine learning*;
- o *chatbot* deve sempre dar uma opção para o aluno deixar uma mensagem para que uma pessoa leia. O *chatbot* pode não saber responder ou se perder, e isso gera frustração. Mesmo que seja só no final da conversa, o aluno deve poder deixar um *feedback* ou uma reclamação, e alguém deve olhar isso de vez em quando;
- a proposta ficou boa, mas vai dar trabalho. O grupo deve priorizar o que tem mais impacto até o fim do semestre. Talvez não o conjunto todo com o *chatbot*, mas a triagem que encaminha a demanda ao representante de turma e depois à coordenação;
- o grupo deve definir o conjunto de funcionalidades essenciais que dá para entregar até mais ou menos a metade de novembro, porque depois disso começam as provas.

O grupo respondeu que o primeiro produto mínimo viável vai cobrir as dúvidas mais simples, que já estão mapeadas, como o pedido de atestado e outros serviços básicos do portal. Disse também que não vai construir tudo do zero, porque já existem soluções de *help desk* prontas, e que o básico do *chatbot* vem depois do *help desk* principal. O grupo pensou em usar o WhatsApp, mas isso gera custo. Por isso, a primeira versão é uma plataforma própria, e o WhatsApp fica como evolução futura.

O professor aprovou a proposta: disse que ela ficou boa e, ao encerrar a aula, que as propostas estavam ficando muito boas e que a próxima etapa é a execução.

## Slides do pitch do produto

Os slides do pitch do Esclari estão em PDF, no Drive do grupo, na pasta "0 Inbox". Há duas versões:

- `esclari-pitch.pdf`: o pitch da pré-banca, de novembro de 2026, com 11 slides. Mostra para quem é o produto (com dados do Censo da Educação Superior 2024, do Inep/MEC), a dor do aluno e a da instituição, os três passos do Esclari (o aluno pergunta, a IA responde com fonte e um atendente assume), o que o produto traz para o aluno, para a equipe e para a gestão, a comparação com WhatsApp e e-mail e com um *chatbot* genérico, as garantias de confiança, a situação do produto e o modelo de receita, que é a assinatura por instituição;
- `pitch-esclari-v3.pdf`: a terceira versão, de 09/12/2026. Parte do que a coordenação da Univag contou na entrevista (as mensagens recebidas em uma semana, por canal, e o tempo de cada demanda) e dos dados de evasão do ensino superior privado do Instituto Semesp. Compara o Esclari com o sistema de chamados e com o *chatbot* genérico, usa o caso Moffatt v. Air Canada para mostrar o risco de uma resposta errada, explica que o assistente só responde quando a fonte confere, mostra o caminho do aluno ao líder de semestre e deste à coordenação, trata de privacidade e de arquitetura e termina no próximo passo: um piloto com o curso de ADS, medindo com alunos reais. Os próprios slides dizem que ainda não há resultados de uso real.

A versão 3 diz que a Univag é a primeira instituição e que o Esclari está no ar em `esclari.com.br/univag`. Este documento registra a afirmação dos slides e não a verificou. Os PDFs não estão versionados neste repositório. Link de acesso aos slides: [a preencher — grupo]. A lista das outras apresentações do grupo fica em [`presentation/README.md`](../presentation/README.md).

## Apresentação do produto

O produto que o grupo apresenta na Feira de Projetos é o Esclari. O código está em [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari), e o que ele faz está descrito nos capítulos [Especificação do projeto](02-especificacao-do-projeto.md) e [Programação de funcionalidades](07-programacao-de-funcionalidades.md). O que o código já traz além do produto mínimo viável está no [Apêndice A](apendice-a-alem-do-mvp.md). O repositório do código registra que a Esclari é apresentada na feira em 09/12/2026 e que a mudança `marca-univag-na-producao`, ainda aberta naquele repositório, prepara para essa apresentação a identidade da UNIVAG. Segundo os slides do pitch (versão 3, de 09/12/2026), a aplicação está no ar em `esclari.com.br/univag`. Onde a aplicação roda na feira: [a preencher — grupo].

## Vídeos

O Quadro 12.1 lista os vídeos do projeto. O pitch foi apresentado em uma aula gravada. O repositório do código registra um vídeo de demonstração do produto, gerado em 03/11/2026 por um roteiro automatizado (`web/apresentacao/`); o arquivo de vídeo não está versionado.

Quadro 12.1 — Vídeos do projeto

| Vídeo | Link |
| --- | --- |
| Pitch (ideia inicial) | [a preencher — grupo] |
| Demonstração do produto (gerada pelo roteiro do repositório do código) | [a preencher — grupo] |
| Apresentação final | [a preencher — grupo] |

Fonte: elaborado pelos autores (2026).

## Materiais da feira

O Quadro 12.2 lista os materiais da Feira de Projetos.

Quadro 12.2 — Materiais da Feira de Projetos

| Material | Link ou situação |
| --- | --- |
| Banner | [a preencher — grupo] |
| Slides | `esclari-pitch.pdf` (pré-banca, novembro de 2026) e `pitch-esclari-v3.pdf` (09/12/2026), no Drive do grupo; link: [a preencher — grupo] |
| Aplicação em funcionamento | Código em [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari); no ar em `esclari.com.br/univag`, segundo o pitch v3; instalação da feira: [a preencher — grupo] |

Fonte: elaborado pelos autores (2026).
