# Documentação do Esclari (BitForge)

Documentação do Projeto Extensionista Integrador IV, organizada como o template de projeto da PUC Minas (`ICEI-PUC-Minas-PMV-ADS/IntApplicationProject-Template`), com as correções pedidas pelo professor nas aulas. Os arquivos estão em Markdown; o documento final nas normas da ABNT será montado a partir deles, na estrutura do Apêndice D.5 do manual do PEI (tabela no fim desta página). O código do produto fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari); o protótipo e as fontes dos diagramas, em [`src/`](../src/README.md); e as apresentações em [`presentation/`](../presentation/README.md).

**Entrega atual:** [Relatório periódico 3 (RP3)](relatorios-periodicos/rp3.md).

## Capítulos

1. [Glossário](00-glossario.md)
2. [Documentação de contexto](01-documentacao-de-contexto.md)
3. [Especificação do projeto](02-especificacao-do-projeto.md): requisitos, regras de negócio, diagrama e especificações de casos de uso
4. [Metodologia](03-metodologia.md)
5. [Projeto de interface](04-projeto-de-interface.md): fluxo principal e telas do protótipo
6. [Arquitetura da solução](05-arquitetura-da-solucao.md): arquitetura, diagrama de classes, modelos conceitual e lógico
7. [Template padrão da aplicação](06-template-padrao-da-aplicacao.md)
8. [Programação de funcionalidades](07-programacao-de-funcionalidades.md): o que está implementado e como acessar
9. [Plano de testes de software](08-plano-de-testes-de-software.md)
10. [Registro de testes de software](09-registro-de-testes-de-software.md)
11. [Plano de testes de usabilidade](10-plano-de-testes-de-usabilidade.md)
12. [Registro de testes de usabilidade](11-registro-de-testes-de-usabilidade.md)
13. [Apresentação do projeto](12-apresentacao-do-projeto.md)
14. [Referências](13-referencias.md)

## Outras pastas

| Pasta | O que guarda |
| --- | --- |
| `diagramas/` | Imagens PNG dos diagramas; a fonte editável de cada uma, em PlantUML (`.puml`), fica em `src/diagramas/` |
| `figuras/` | Telas do protótipo, em `figuras/telas/` |
| `pesquisas/` | Visão do produto, pesquisa de mercado, refinamento do nome, roteiro da entrevista e *roadmap*, copiados sem alteração do repositório do protótipo |
| `acompanhamento/` | [Feedback do cliente](acompanhamento/feedback-cliente.md), atas (`atas/`, modelo em `modelo-ata.md`) e relatórios semanais (`relatorios-semanais/`); cópias nomeadas `AAAA-MM-DD.md` |
| `relatorios-periodicos/` | Relatórios periódicos enviados pelo AVA |
| `requisitos-abnt-v1/` | [Documento de requisitos em ABNT, versão 1](requisitos-abnt-v1/README.md) (02/10/2026), em `.docx` e `.pdf`, com o gerador; superado por estes capítulos |

Todos os diagramas são feitos em PlantUML. Para gerar o PNG de um `.puml`, renderize o arquivo em um servidor PlantUML ou rode `java -jar plantuml.jar -tpng src/diagramas/<arquivo>.puml` com o Graphviz instalado, e coloque o PNG gerado em `docs/diagramas/`. As imagens atuais foram geradas pelo servidor PlantUML 1.2026.9, com Graphviz, e cada PNG guarda uma cópia da fonte de onde saiu.

## Padrão dos diagramas (UML 2.5.1)

Os diagramas seguem a UML 2.5.1 (OMG, formal/17-12-05). O checklist completo, com a regra, o título da cláusula da especificação e a construção do PlantUML que a desenha, está no D2 do `design.md` da change `docs-diagramas-uml`. Os números das cláusulas ainda não foram conferidos no PDF da especificação; a coluna traz só o título e a nota "número a conferir". O resumo por tipo de diagrama:

| Tipo | Regras principais |
| --- | --- |
| Casos de uso | O sujeito Esclari é um retângulo que contém só casos de uso, sem pacote dentro; os atores ficam fora, ligados por linha simples, sem seta de fluxo de dados e sem ligar ao sujeito. A extensão é uma seta tracejada de ponta aberta, de quem estende para o estendido, com «extend»; a condição e o ponto de extensão vão numa nota. A generalização de ator é um triângulo vazado, do especializado para o geral. Um diagrama por pacote. |
| Estados | Um só estado inicial por região, e a seta que sai dele só tem efeito (sem gatilho nem guarda). A transição é `gatilho [guarda] / efeito`, com no máximo uma guarda. Transições do mesmo estado e do mesmo gatilho têm guardas que se excluem, ou passam por um pseudoestado de escolha, com `[else]` na saída que sobra. Prazo é `after(tempo)`, e o cronômetro só reinicia ao sair do estado e voltar. O estado em que o elemento fica não tem seta de saída. |
| Atividades | Início, fim de atividade e fim de fluxo são nós diferentes. A decisão tem guardas entre colchetes que se excluem, e fluxos que se reencontram passam por uma junção. Não há conector de página: o retorno é um fluxo. A raia é uma partição de atividade. |
| Sequência | A linha de vida se escreve `nome:Tipo`. A chamada síncrona tem ponta cheia e resposta tracejada; a assíncrona (e-mail, push) tem ponta aberta. O nome da mensagem é uma operação ou um sinal, com argumentos. O fragmento combinado tem guarda entre colchetes. |
| Classes | Os tipos primitivos são `Boolean`, `Integer`, `String`, `UnlimitedNatural` e `Real`; os demais (como `DateTime`) são declarados como «dataType» ou «enumeration». A multiplicidade vai entre colchetes depois do tipo e nas pontas da associação, e o rótulo da ponta é o papel. Associação com atributos é classe de associação, e atributo que repete uma associação não se desenha. Operação sem retorno não leva tipo. |
| Componentes | O componente leva «component»; a interface fornecida é o pirulito e a requerida é o soquete; a dependência é tracejada. |
| Implantação | Nó, ambiente de execução e artefato; o artefato que manifesta o componente fica dentro do nó, e não o componente. O caminho entre nós leva o protocolo. `cloud` e `database` não são elementos UML: usa-se `node` ou `artifact` com estereótipo. |
| Todos | Nome e tipo do diagrama (`uc`, `stm`, `act`, `sd`, `cmp`, `dep` e `class`), no título; o tipo `dep` é o da implantação, a conferir no Anexo A da especificação. |

O que a UML manda e o PlantUML não desenha, ou o que o grupo decidiu manter, está registrado neste quadro:

| Desvio | Motivo | Onde se declara |
| --- | --- | --- |
| `modelo-conceitual-*` em notação de Chen e `modelo-logico-*` em pé de galinha | Não são notações UML; o curso espera modelos ER | Frase no capítulo 05, antes das duas figuras |
| Cores e legenda de status dos casos de uso | A cor não tem semântica na UML; é uma anotação do projeto | Texto da seção "Diagrama de casos de uso" do capítulo 02 |
| Moldura com cabeçalho (`uc [...]`, `stm [...]`, `act [...]`, `sd [...]`, `cmp [...]` e `dep [...]`) | O PlantUML não desenha o cabeçalho da moldura; o título do diagrama e a legenda da figura o substituem | Este quadro |
| Compartimento "extension points" do caso de uso | O PlantUML não desenha o compartimento; o ponto de extensão vai na nota da relação | Este quadro |
| Código F1 a F13 antes do gatilho da transição, exceto na seta do estado inicial, que só leva efeito (o F1 vai numa nota) | Liga a seta ao Quadro 2.6; a gramática da transição não tem lugar para o código | Texto da Figura 2.1 no capítulo 02 |
| Ambiente de execução e artefato no diagrama de implantação | O PlantUML não tem o elemento «executionEnvironment» nem o artefato que manifesta o componente; o ambiente é um `node` aninhado, com o estereótipo, e o artefato fica dentro do nó | Este quadro |
| Evento de tempo no diagrama de atividades | O PlantUML não desenha o evento de tempo (a ampulheta); o prazo da etapa é uma ação chamada "Esperar o fim do prazo da etapa" | Este quadro |
| Papel da ponta como nome da associação, na Figura 5.9 | O PlantUML sobrepõe os rótulos de ponta quando várias associações chegam à mesma classe (Usuario e Categoria no Chamado); o papel vai como nome da associação, no meio da linha | Texto da Figura 5.9 no capítulo 05 |

## Correspondência com o documento final (Apêndice D.5)

| Elemento do Apêndice D.5 | Onde está |
| --- | --- |
| Capa, folha de rosto, resumo e palavras-chave | Feitos na montagem do documento ABNT; o resumo é escrito por último |
| Sumário | Gerado automaticamente na montagem |
| Introdução: propósito, escopo, premissas | [Documentação de contexto](01-documentacao-de-contexto.md) |
| Introdução: convenções, termos e abreviações | [Glossário](00-glossario.md) |
| Fundamentação teórica: PWAs e frameworks | [a preencher pelo grupo] |
| Visão geral: produto, usuários, soluções similares, suposições | [Documentação de contexto](01-documentacao-de-contexto.md), [Especificação do projeto](02-especificacao-do-projeto.md) (perfis) e [pesquisa de mercado](pesquisas/One_Pesquisa_Mercado_Helpdesks.md) |
| Requisitos funcionais e não funcionais | [Especificação do projeto](02-especificacao-do-projeto.md) |
| Casos de uso: diagrama e especificações | [Especificação do projeto](02-especificacao-do-projeto.md) |
| Diagrama de classes, modelos conceitual e lógico | [Arquitetura da solução](05-arquitetura-da-solucao.md) |
| Funcionalidades desenvolvidas: telas | [Projeto de interface](04-projeto-de-interface.md) e [Programação de funcionalidades](07-programacao-de-funcionalidades.md) |
| Considerações finais | [a preencher pelo grupo] |
| Referências | [Referências](13-referencias.md) |
| Apêndices e anexos | Metodologia, template, testes, apresentação, `acompanhamento/` e `pesquisas/` |
