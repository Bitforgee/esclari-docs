# Glossário

O glossário vem antes dos outros capítulos para que o leitor não precise sair do texto para entender um termo ou uma sigla.

O Quadro 0.1 traz os termos do domínio, e o Quadro 0.2, as siglas usadas na documentação. Os termos do sistema seguem o glossário e as decisões registradas no repositório do código, [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari), conferido no código em `ed89170`.

Quadro 0.1 — Termos do domínio

| Termo | Significado |
| --- | --- |
| Administrador | Ver Gestor. |
| Aluno | Tipo de usuário que faz as perguntas ao assistente e é dono dos seus chamados |
| Artigo | Texto da base de conhecimento que o assistente usa como fonte; o aluno vê a resposta do assistente, e não o artigo |
| Assistente | Parte do Esclari que entende perguntas em linguagem natural e só responde com base nos artigos e documentos da instituição, depois de o servidor conferir o trecho citado |
| Atendente | Tipo de usuário que atende os chamados dos setores a que pertence |
| Atraso | Marca calculada de um chamado Aberto ou Em atendimento que passou da meta de primeira resposta (24 horas) ou de resolução (120 horas) |
| Autoatendimento | Resolução da dúvida pela resposta do assistente, sem atendimento humano; só conta quando o aluno responde "Sim" à pergunta "Isso resolveu?" |
| Base de conhecimento | Conjunto de artigos e documentos mantido pela instituição, de onde o assistente tira as respostas |
| Caminho | Uma das alternativas ordenadas de um fluxo (de 1 a 10), com condições sobre curso, semestre, turno e modalidade e uma cadeia de 1 a 5 etapas; vale o primeiro que casa com a matrícula, e o último, "Para os demais alunos", não tem condição |
| Chamado | Pedido rastreável, com protocolo, criado a partir de uma conversa com o assistente ou do atendimento direto; para o aluno, aparece como solicitação |
| Conversa | Troca entre o aluno e o assistente, da primeira mensagem até o desfecho |
| Desfecho | Resultado de uma conversa, sempre um só: resolvida pelo autoatendimento, transferida (virou chamado), encerrada pelo aluno ou abandonada (30 minutos sem mensagem nova) |
| Documento | PDF da instituição que o assistente também usa como fonte, com versões e validade |
| Duplicado | Chamado que a equipe marca como repetição de outro do mesmo aluno; é fechado e sai dos indicadores |
| Encaminhar | Mover o chamado para a fila de outro setor, por decisão de quem atende; é diferente da subida |
| Etapa | Posição da cadeia de um caminho, com um destino (um setor, a coordenação do curso ou a liderança da turma) e um prazo opcional; a última etapa não tem prazo |
| Fluxo | Configuração que define o atendimento de uma categoria, no máximo um por categoria, com caminhos ordenados; a versão publicada não muda |
| Função | Permissão de um catálogo fechado do sistema, como usar o assistente, atender a fila ou ver indicadores, atribuída a um tipo de usuário |
| Gestor | Tipo de usuário que configura a instituição (usuários, tipos, setores, categorias, fluxos e base de conhecimento) e consulta os indicadores |
| Histórico | Registro de cada passo do chamado, com autor, data e hora; só recebe acréscimos |
| Líder de semestre | Aluno que atende os chamados da liderança da própria turma; ver também Representante de turma |
| Liderança | Setor de uma turma (um curso e um semestre), no máximo um ativo por turma; só pode ser a primeira etapa de um caminho e nunca a última. Quem decide se o chamado passa por ela é o fluxo, e o aluno só é avisado antes de enviar. O líder vê o nome, o curso, o semestre e o resumo, e nunca a transcrição, o número da matrícula nem os anexos da conversa |
| Linha de base | Valores do atendimento atual, informados pela coordenação, usados como referência para comparar o piloto |
| Motivo de fechamento | Razão registrada no chamado fechado: confirmado pelo aluno, cancelado, duplicado ou fechado automaticamente |
| Nota interna | Mensagem do chamado que só a equipe do setor vê |
| Operador da plataforma | Pessoa da equipe do produto, de fora da instituição, que cria instituições e altera os parâmetros de cada uma, como os prazos; entra por um console próprio e não é um tipo de usuário da instituição |
| Papel no chamado | Posição de uma pessoa em um chamado, calculada a cada consulta: aluno (o solicitante), atendente ou líder (tem a função de atender e está no setor do chamado; líder quando o setor é de liderança de semestre) ou leitura (vê todos os chamados, sem ser parte); é diferente do tipo de usuário |
| Piloto | Primeiro uso do Esclari com usuários reais, em escala pequena: uma instituição, uma coordenação, os alunos de ADS, até três setores e de dez a trinta artigos |
| Portal do Aluno | Sistema da instituição em que o aluno já resolve serviços como o boleto do semestre e o atestado de escolaridade |
| Protocolo | Número do chamado no formato `ESC-NNNNNN`, com um contador por instituição (por exemplo, `ESC-000123`) |
| Representante de turma | Aluno que serve de filtro entre a turma e a coordenação, para que só os assuntos importantes cheguem à coordenadora; é um papel do processo atual, e não do sistema (ver Líder de semestre) |
| Resposta pronta | Texto cadastrado para um setor, que o atendente insere, ajusta e envia |
| Resposta pública | Mensagem do chamado que o aluno vê |
| Roteamento | Escolha do setor que recebe o chamado, feita pelo fluxo da categoria |
| Setor | Unidade da instituição com uma fila própria de chamados, como uma coordenação de curso ou a CAE |
| Setor de triagem | Setor "Triagem", criado junto com a instituição, que por padrão recebe, pelo fluxo "Não classificado", os chamados de categoria sem fluxo publicado; o gestor pode mudar esse fluxo |
| Solicitação | Ver Chamado. |
| Subida | Passagem do chamado à etapa seguinte do próprio caminho, por quem atende ou pelo prazo da etapa; não conta como encaminhamento |
| Tipo de usuário | Conjunto de funções dado a um usuário, que tem exatamente um tipo; Aluno, Atendente e Gestor vêm com o sistema, e a instituição pode criar outros |
| Validade | Prazo de um artigo ou documento, de 12 meses por padrão, contado da criação, da nova versão ou da renovação; vencido, o assistente deixa de usá-lo até ser renovado |

Fonte: elaborado pelos autores (2026).

Quadro 0.2 — Siglas

| Sigla | Significado |
| --- | --- |
| 2FA | Verificação em duas etapas (do inglês *two-factor authentication*) |
| ABNT | Associação Brasileira de Normas Técnicas |
| ADS | Análise e Desenvolvimento de Sistemas |
| API | Interface de programação de aplicações |
| AVA | Ambiente virtual de aprendizagem |
| CAE | Central de Atendimento ao Estudante |
| CPF | Cadastro de Pessoas Físicas |
| CSV | Arquivo de valores separados por vírgula (do inglês *comma-separated values*) |
| IA | Inteligência artificial |
| INEP | Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira |
| LGPD | Lei Geral de Proteção de Dados Pessoais |
| LTI | Padrão de integração entre ferramentas e ambientes de aprendizagem (do inglês *Learning Tools Interoperability*) |
| MCP | Protocolo que dá a assistentes de IA acesso a dados e ferramentas (do inglês *Model Context Protocol*) |
| MEC | Ministério da Educação |
| MVP | Produto mínimo viável (do inglês *minimum viable product*) |
| OCR | Reconhecimento óptico de caracteres (do inglês *optical character recognition*) |
| PEI | Projeto Extensionista Integrador |
| PWA | Aplicação web progressiva (do inglês *progressive web app*) |
| RAG | Geração de respostas apoiada em trechos recuperados de uma base (do inglês *retrieval-augmented generation*) |
| REST | Estilo de arquitetura para serviços web baseado em recursos e no protocolo HTTP |
| RF | Requisito funcional |
| RNF | Requisito não funcional |
| SLA | Acordo de nível de serviço (do inglês *service level agreement*) |
| SMTP | Protocolo de envio de e-mail (do inglês *Simple Mail Transfer Protocol*) |
| SPA | Aplicação de página única (do inglês *single page application*) |
| UC | Caso de uso |

Fonte: elaborado pelos autores (2026).
