# Documentação do Esclari (BitForge)

Documentação do Projeto Extensionista Integrador IV, organizada como o template de projeto da PUC Minas (`ICEI-PUC-Minas-PMV-ADS/IntApplicationProject-Template`), com as correções pedidas pelo professor nas aulas. Os arquivos estão em Markdown; o documento final nas normas da ABNT será montado a partir deles, na estrutura do Apêndice D.5 do manual do PEI (tabela no fim desta página). O código do produto fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari); o protótipo e as fontes dos diagramas, em [`src/`](../src/README.md); e as apresentações em [`presentation/`](../presentation/README.md).

**Entrega atual:** [Relatório periódico 3 (RP3)](relatorios-periodicos/rp3.md).

## Capítulos

1. [Glossário](00-glossario.md)
2. [Documentação de contexto](01-documentacao-de-contexto.md)
3. [Especificação do projeto](02-especificacao-do-projeto.md): requisitos, regras de negócio, diagrama e especificações de casos de uso
4. [Metodologia](03-metodologia.md)
5. [Projeto de interface](04-projeto-de-interface.md): fluxo principal e telas do produto
6. [Arquitetura da solução](05-arquitetura-da-solucao.md): arquitetura, diagrama de classes, modelos conceitual e lógico
7. [Template padrão da aplicação](06-template-padrao-da-aplicacao.md)
8. [Programação de funcionalidades](07-programacao-de-funcionalidades.md): o que está implementado e como acessar
9. [Plano de testes de software](08-plano-de-testes-de-software.md)
10. [Registro de testes de software](09-registro-de-testes-de-software.md)
11. [Plano de testes de usabilidade](10-plano-de-testes-de-usabilidade.md)
12. [Registro de testes de usabilidade](11-registro-de-testes-de-usabilidade.md)
13. [Apresentação do projeto](12-apresentacao-do-projeto.md)
14. [Referências](13-referencias.md)
15. [Apêndice A: Além do MVP](apendice-a-alem-do-mvp.md): o que o código traz e o produto mínimo viável não usa

## Outras pastas

| Pasta | O que guarda |
| --- | --- |
| `diagramas/` | Imagens PNG dos diagramas; a fonte editável de cada uma, em PlantUML (`.puml`), fica em `src/diagramas/` |
| `figuras/` | `figuras/sistema/`: capturas de tela do produto, na instituição `demo`, em 09/12/2026, citadas nos capítulos 04 e 06; `figuras/telas/`: telas do protótipo, histórico (nenhum capítulo a cita) |
| `pesquisas/` | Visão do produto, pesquisa de mercado, refinamento do nome, roteiro da entrevista e *roadmap*, copiados sem alteração do repositório do protótipo |
| `acompanhamento/` | [Feedback do cliente](acompanhamento/feedback-cliente.md), atas (`atas/`, modelo em `modelo-ata.md`) e relatórios semanais (`relatorios-semanais/`); cópias nomeadas `AAAA-MM-DD.md` |
| `relatorios-periodicos/` | Relatórios periódicos enviados pelo AVA |
| `requisitos-abnt-v1/` | [Documento de requisitos em ABNT, versão 1](requisitos-abnt-v1/README.md) (02/10/2026), em `.docx` e `.pdf`, com o gerador; superado por estes capítulos |

Todos os diagramas são feitos em PlantUML, e o PNG de cada um fica em `docs/diagramas/`, com o mesmo nome da fonte. O PNG não se edita à mão: muda-se o `.puml` e gera-se o PNG de novo. O PlantUML roda em um contêiner Docker local, em `http://localhost:8085`, e o PNG se gera de duas formas: pelo servidor MCP `plantuml` ou por `curl`, que precisa do cabeçalho com `charset=utf-8` para os acentos saírem certos:

```bash
curl -X POST --data-binary @src/diagramas/<nome>.puml -H "Content-Type: text/plain; charset=utf-8" http://localhost:8085/png -o docs/diagramas/<nome>.png
```

Com um `.puml` alterado, o check do repositório (`node .claude/scripts/check-docs.mjs`) precisa desse servidor no ar.

## Lista de figuras

Toda figura dos capítulos está em um destes dois grupos. Os diagramas têm a fonte em `src/diagramas/` e o PNG de mesmo nome em `diagramas/`; as capturas de tela do produto ficam em `figuras/sistema/`.

### Diagramas

| Fonte | PNG | Capítulo | Figura |
| --- | --- | --- | --- |
| [`src/diagramas/processo-atual.puml`](../src/diagramas/processo-atual.puml) | [`diagramas/processo-atual.png`](diagramas/processo-atual.png) | [01-documentacao-de-contexto.md](01-documentacao-de-contexto.md) | Figura 1.1: Processo atual de atendimento |
| [`src/diagramas/contexto.puml`](../src/diagramas/contexto.puml) | [`diagramas/contexto.png`](diagramas/contexto.png) | [01-documentacao-de-contexto.md](01-documentacao-de-contexto.md) | Figura 1.2: Contexto do Esclari: diagrama de casos de uso de resumo |
| [`src/diagramas/estados-chamado.puml`](../src/diagramas/estados-chamado.puml) | [`diagramas/estados-chamado.png`](diagramas/estados-chamado.png) | [02-especificacao-do-projeto.md](02-especificacao-do-projeto.md) | Figura 2.1: Diagrama de estados do chamado |
| [`src/diagramas/estados-conversa.puml`](../src/diagramas/estados-conversa.puml) | [`diagramas/estados-conversa.png`](diagramas/estados-conversa.png) | [02-especificacao-do-projeto.md](02-especificacao-do-projeto.md) | Figura 2.2: Diagrama de estados da conversa |
| [`src/diagramas/estados-artigo.puml`](../src/diagramas/estados-artigo.puml) | [`diagramas/estados-artigo.png`](diagramas/estados-artigo.png) | [02-especificacao-do-projeto.md](02-especificacao-do-projeto.md) | Figura 2.3: Diagrama de estados do artigo |
| [`src/diagramas/casos-de-uso-acesso.puml`](../src/diagramas/casos-de-uso-acesso.puml) | [`diagramas/casos-de-uso-acesso.png`](diagramas/casos-de-uso-acesso.png) | [02-especificacao-do-projeto.md](02-especificacao-do-projeto.md) | Figura 2.4: Diagrama de casos de uso: acesso |
| [`src/diagramas/casos-de-uso-atendimento-aluno.puml`](../src/diagramas/casos-de-uso-atendimento-aluno.puml) | [`diagramas/casos-de-uso-atendimento-aluno.png`](diagramas/casos-de-uso-atendimento-aluno.png) | [02-especificacao-do-projeto.md](02-especificacao-do-projeto.md) | Figura 2.5: Diagrama de casos de uso: atendimento ao aluno |
| [`src/diagramas/casos-de-uso-atendimento-setores.puml`](../src/diagramas/casos-de-uso-atendimento-setores.puml) | [`diagramas/casos-de-uso-atendimento-setores.png`](diagramas/casos-de-uso-atendimento-setores.png) | [02-especificacao-do-projeto.md](02-especificacao-do-projeto.md) | Figura 2.6: Diagrama de casos de uso: atendimento pelos setores |
| [`src/diagramas/casos-de-uso-conhecimento.puml`](../src/diagramas/casos-de-uso-conhecimento.puml) | [`diagramas/casos-de-uso-conhecimento.png`](diagramas/casos-de-uso-conhecimento.png) | [02-especificacao-do-projeto.md](02-especificacao-do-projeto.md) | Figura 2.7: Diagrama de casos de uso: base de conhecimento |
| [`src/diagramas/casos-de-uso-administracao.puml`](../src/diagramas/casos-de-uso-administracao.puml) | [`diagramas/casos-de-uso-administracao.png`](diagramas/casos-de-uso-administracao.png) | [02-especificacao-do-projeto.md](02-especificacao-do-projeto.md) | Figura 2.8: Diagrama de casos de uso: administração |
| [`src/diagramas/casos-de-uso-rotinas.puml`](../src/diagramas/casos-de-uso-rotinas.puml) | [`diagramas/casos-de-uso-rotinas.png`](diagramas/casos-de-uso-rotinas.png) | [02-especificacao-do-projeto.md](02-especificacao-do-projeto.md) | Figura 2.9: Diagrama de casos de uso: rotinas automáticas |
| [`src/diagramas/fluxo-principal.puml`](../src/diagramas/fluxo-principal.puml) | [`diagramas/fluxo-principal.png`](diagramas/fluxo-principal.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.1: Diagrama de atividades do fluxo principal |
| [`src/diagramas/arquitetura.puml`](../src/diagramas/arquitetura.puml) | [`diagramas/arquitetura.png`](diagramas/arquitetura.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.1: Diagrama de componentes do Esclari |
| [`src/diagramas/implantacao.puml`](../src/diagramas/implantacao.puml) | [`diagramas/implantacao.png`](diagramas/implantacao.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.2: Diagrama de implantação do Esclari |
| [`src/diagramas/sequencia-login.puml`](../src/diagramas/sequencia-login.puml) | [`diagramas/sequencia-login.png`](diagramas/sequencia-login.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.3: Diagrama de sequência de Entrar no Esclari |
| [`src/diagramas/sequencia-rag.puml`](../src/diagramas/sequencia-rag.puml) | [`diagramas/sequencia-rag.png`](diagramas/sequencia-rag.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.4: Diagrama de sequência de Conversar com o assistente |
| [`src/diagramas/sequencia-chamado.puml`](../src/diagramas/sequencia-chamado.puml) | [`diagramas/sequencia-chamado.png`](diagramas/sequencia-chamado.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.5: Diagrama de sequência de Falar com atendente |
| [`src/diagramas/sequencia-atendimento.puml`](../src/diagramas/sequencia-atendimento.puml) | [`diagramas/sequencia-atendimento.png`](diagramas/sequencia-atendimento.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.6: Diagrama de sequência de Atender o chamado |
| [`src/diagramas/roteamento-por-fluxo.puml`](../src/diagramas/roteamento-por-fluxo.puml) | [`diagramas/roteamento-por-fluxo.png`](diagramas/roteamento-por-fluxo.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.7: Diagrama de atividades do roteamento por fluxo |
| [`src/diagramas/classes-acesso-e-cadastros.puml`](../src/diagramas/classes-acesso-e-cadastros.puml) | [`diagramas/classes-acesso-e-cadastros.png`](diagramas/classes-acesso-e-cadastros.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.8: Diagrama de classes: acesso e cadastros |
| [`src/diagramas/classes-conversa-e-chamado.puml`](../src/diagramas/classes-conversa-e-chamado.puml) | [`diagramas/classes-conversa-e-chamado.png`](diagramas/classes-conversa-e-chamado.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.9: Diagrama de classes: conversa, chamado e envio |
| [`src/diagramas/classes-conhecimento-e-fluxos.puml`](../src/diagramas/classes-conhecimento-e-fluxos.puml) | [`diagramas/classes-conhecimento-e-fluxos.png`](diagramas/classes-conhecimento-e-fluxos.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.10: Diagrama de classes: conhecimento e fluxos |
| [`src/diagramas/modelo-conceitual-acesso-e-cadastros.puml`](../src/diagramas/modelo-conceitual-acesso-e-cadastros.puml) | [`diagramas/modelo-conceitual-acesso-e-cadastros.png`](diagramas/modelo-conceitual-acesso-e-cadastros.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.11: Modelo conceitual de dados: acesso e cadastros |
| [`src/diagramas/modelo-conceitual-conversa-e-chamado.puml`](../src/diagramas/modelo-conceitual-conversa-e-chamado.puml) | [`diagramas/modelo-conceitual-conversa-e-chamado.png`](diagramas/modelo-conceitual-conversa-e-chamado.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.12: Modelo conceitual de dados: conversa, chamado e envio |
| [`src/diagramas/modelo-conceitual-conhecimento-e-fluxos.puml`](../src/diagramas/modelo-conceitual-conhecimento-e-fluxos.puml) | [`diagramas/modelo-conceitual-conhecimento-e-fluxos.png`](diagramas/modelo-conceitual-conhecimento-e-fluxos.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.13: Modelo conceitual de dados: conhecimento e fluxos |
| [`src/diagramas/modelo-logico-acesso-e-cadastros.puml`](../src/diagramas/modelo-logico-acesso-e-cadastros.puml) | [`diagramas/modelo-logico-acesso-e-cadastros.png`](diagramas/modelo-logico-acesso-e-cadastros.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.14: Modelo lógico de dados: acesso e cadastros |
| [`src/diagramas/modelo-logico-conversa-e-chamado.puml`](../src/diagramas/modelo-logico-conversa-e-chamado.puml) | [`diagramas/modelo-logico-conversa-e-chamado.png`](diagramas/modelo-logico-conversa-e-chamado.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.15: Modelo lógico de dados: conversa, chamado e envio |
| [`src/diagramas/modelo-logico-conhecimento-e-fluxos.puml`](../src/diagramas/modelo-logico-conhecimento-e-fluxos.puml) | [`diagramas/modelo-logico-conhecimento-e-fluxos.png`](diagramas/modelo-logico-conhecimento-e-fluxos.png) | [05-arquitetura-da-solucao.md](05-arquitetura-da-solucao.md) | Figura 5.16: Modelo lógico de dados: conhecimento e fluxos |
| [`src/diagramas/plataforma-multi-instituicao.puml`](../src/diagramas/plataforma-multi-instituicao.puml) | [`diagramas/plataforma-multi-instituicao.png`](diagramas/plataforma-multi-instituicao.png) | [apendice-a-alem-do-mvp.md](apendice-a-alem-do-mvp.md) | Figura A.1: Plataforma multi-instituição |

### Capturas de tela do produto

Capturas do Esclari na instituição `demo`, em 09/12/2026. A pasta `figuras/telas/`, com as telas do protótipo, é histórica e nenhum capítulo a cita.

| Arquivo | Capítulo | Figura |
| --- | --- | --- |
| [`figuras/sistema/escolher-instituicao.png`](figuras/sistema/escolher-instituicao.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.2: Escolha da instituição |
| [`figuras/sistema/entrar.png`](figuras/sistema/entrar.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.3: Entrada com CPF e senha |
| [`figuras/sistema/primeiro-acesso.png`](figuras/sistema/primeiro-acesso.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.4: Primeiro acesso |
| [`figuras/sistema/tutorial-boas-vindas.png`](figuras/sistema/tutorial-boas-vindas.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.5: Tutorial de primeiro acesso |
| [`figuras/sistema/assistente-inicio.png`](figuras/sistema/assistente-inicio.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.6: Assistente, início da conversa |
| [`figuras/sistema/assistente-resposta.png`](figuras/sistema/assistente-resposta.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.7: Resposta do assistente e pergunta "Isso resolveu?" |
| [`figuras/sistema/assistente-apos-nao.png`](figuras/sistema/assistente-apos-nao.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.8: Conversa depois do Não |
| [`figuras/sistema/assistente-sem-resposta.png`](figuras/sistema/assistente-sem-resposta.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.9: Pergunta sem base para responder |
| [`figuras/sistema/falar-com-atendente.png`](figuras/sistema/falar-com-atendente.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.10: Diálogo para falar com um atendente |
| [`figuras/sistema/assistente-chamado-aberto.png`](figuras/sistema/assistente-chamado-aberto.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.11: Chamado aberto a partir da conversa |
| [`figuras/sistema/minhas-solicitacoes.png`](figuras/sistema/minhas-solicitacoes.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.12: Minhas solicitações |
| [`figuras/sistema/chamado-aluno.png`](figuras/sistema/chamado-aluno.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.13: Detalhe do chamado visto pelo aluno |
| [`figuras/sistema/assistente-celular.png`](figuras/sistema/assistente-celular.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.14: Assistente no celular |
| [`figuras/sistema/solicitacoes-celular.png`](figuras/sistema/solicitacoes-celular.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.15: Minhas solicitações no celular |
| [`figuras/sistema/chamado-aluno-celular.png`](figuras/sistema/chamado-aluno-celular.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.16: Detalhe do chamado no celular |
| [`figuras/sistema/fila.png`](figuras/sistema/fila.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.17: Fila do setor |
| [`figuras/sistema/chamado-equipe.png`](figuras/sistema/chamado-equipe.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.18: Detalhe do chamado visto pela equipe |
| [`figuras/sistema/fila-celular.png`](figuras/sistema/fila-celular.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.19: Fila do setor no celular |
| [`figuras/sistema/chamado-equipe-celular.png`](figuras/sistema/chamado-equipe-celular.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.20: Detalhe do chamado pela equipe no celular |
| [`figuras/sistema/menu-atendente-e-gestor.png`](figuras/sistema/menu-atendente-e-gestor.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.21: Menus do atendente e do gestor |
| [`figuras/sistema/indicadores.png`](figuras/sistema/indicadores.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.22: Indicadores |
| [`figuras/sistema/chamados-gestor.png`](figuras/sistema/chamados-gestor.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.23: Chamados de todos os setores |
| [`figuras/sistema/artigos.png`](figuras/sistema/artigos.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.24: Artigos da base de conhecimento |
| [`figuras/sistema/documentos.png`](figuras/sistema/documentos.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.25: Documentos da base de conhecimento |
| [`figuras/sistema/usuarios.png`](figuras/sistema/usuarios.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.26: Usuários |
| [`figuras/sistema/tipos.png`](figuras/sistema/tipos.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.27: Tipos de usuário |
| [`figuras/sistema/matriculas.png`](figuras/sistema/matriculas.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.28: Importação de matrículas |
| [`figuras/sistema/cadastros.png`](figuras/sistema/cadastros.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.29: Cadastros |
| [`figuras/sistema/editor-de-fluxos.png`](figuras/sistema/editor-de-fluxos.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.30: Editor de fluxos |
| [`figuras/sistema/testar-o-fluxo-dialogo.png`](figuras/sistema/testar-o-fluxo-dialogo.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.31: Diálogo para testar um fluxo |
| [`figuras/sistema/testar-o-fluxo.png`](figuras/sistema/testar-o-fluxo.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.32: Resultado do teste de um fluxo |
| [`figuras/sistema/gerir-celular.png`](figuras/sistema/gerir-celular.png) | [04-projeto-de-interface.md](04-projeto-de-interface.md) | Figura 4.33: Menu "Gerir" no celular |
| [`figuras/sistema/tema-claro.png`](figuras/sistema/tema-claro.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.1: Fila do atendente no tema claro |
| [`figuras/sistema/tema-escuro.png`](figuras/sistema/tema-escuro.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.2: Fila do atendente no tema escuro |
| [`figuras/sistema/tema-preto.png`](figuras/sistema/tema-preto.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.3: Fila do atendente no tema preto |
| [`figuras/sistema/escolha-do-tema.png`](figuras/sistema/escolha-do-tema.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.4: Escolha do tema |
| [`figuras/sistema/barra-lateral-recolhida.png`](figuras/sistema/barra-lateral-recolhida.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.5: Barra lateral recolhida |
| [`figuras/sistema/barra-lateral-768.png`](figuras/sistema/barra-lateral-768.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.6: Fila com 768 px de largura |
| [`figuras/sistema/barra-inferior-767.png`](figuras/sistema/barra-inferior-767.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.7: Fila com 767 px de largura |
| [`figuras/sistema/tutorial-passo-assistente.png`](figuras/sistema/tutorial-passo-assistente.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.8: Passo do tutorial que aponta o item "Assistente" |
| [`figuras/sistema/tutorial-celular.png`](figuras/sistema/tutorial-celular.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.9: Primeiro passo do tutorial no celular |
| [`figuras/sistema/pular-para-o-conteudo.png`](figuras/sistema/pular-para-o-conteudo.png) | [06-template-padrao-da-aplicacao.md](06-template-padrao-da-aplicacao.md) | Figura 6.10: Link "Pular para o conteúdo" com o foco |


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
| Todos | Nome e tipo do diagrama (`uc`, `stm`, `act`, `sd`, `cmp`, `dep` e `class`), no título; o tipo `dep` é o da implantação, a conferir no Anexo A da especificação da UML. |

O que a UML manda e o PlantUML não desenha, ou o que o grupo decidiu manter, está registrado neste quadro:

| Desvio | Motivo | Onde se declara |
| --- | --- | --- |
| `modelo-conceitual-*` em notação de Chen e `modelo-logico-*` em pé de galinha | Não são notações UML; o curso espera modelos ER | Frase no capítulo 05, antes das duas figuras |
| Cores e legenda de status dos casos de uso | A cor não tem semântica na UML; é uma anotação do projeto | Texto da seção "Diagrama de casos de uso" do capítulo 02 |
| Moldura com cabeçalho (`uc [...]`, `stm [...]`, `act [...]`, `sd [...]`, `cmp [...]` e `dep [...]`) | O PlantUML não desenha o cabeçalho da moldura; o título do diagrama e a legenda da figura o substituem | Este quadro |
| Compartimento "extension points" do caso de uso | O PlantUML não desenha o compartimento; o ponto de extensão vai na nota da relação | Este quadro |
| Código F1 a F13 antes do gatilho da transição, exceto na seta do estado inicial, que só leva efeito (o F1 vai numa nota) | Liga a seta ao Quadro 2.6; a gramática da transição não tem lugar para o código | Texto da Figura 2.1 no capítulo 02 |
| Ambiente de execução e artefato no diagrama de implantação | O PlantUML não tem o elemento «executionEnvironment» nem o artefato que manifesta o componente; o ambiente é um `node` aninhado, com o estereótipo, e o artefato fica dentro do nó | Este quadro |
| Evento de tempo no diagrama de atividades | O PlantUML não desenha o evento de tempo (a ampulheta); no `roteamento-por-fluxo`, o prazo da etapa é uma ação chamada "Esperar o fim do prazo da etapa", e no `fluxo-principal` os prazos vão em uma nota ao lado de "Fechar o chamado" | Este quadro |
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
| Apêndices e anexos | [Apêndice A, Além do MVP](apendice-a-alem-do-mvp.md); metodologia, template, testes, apresentação, `acompanhamento/` e `pesquisas/` |
