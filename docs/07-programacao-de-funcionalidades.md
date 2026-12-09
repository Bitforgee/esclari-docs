# Programação de funcionalidades

Este capítulo mostra o que já funciona no protótipo visual, que simula o fluxo completo no navegador. O código do produto (API e front-end) fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari). Os requisitos citados usam a numeração nova do capítulo de especificação do projeto.

## Funcionalidades do protótipo

O Quadro 7.1 lista as funcionalidades do protótipo visual e os requisitos funcionais que cada uma cobre. Todas rodam só no navegador, com dados fictícios. Nenhuma delas tem back-end.

Quadro 7.1 — Funcionalidades do protótipo visual

| Funcionalidade | Perfil | RFs cobertos (novos IDs) | Situação |
| --- | --- | --- | --- |
| Login demonstrativo: o usuário escolhe um perfil, sem senha | Aluno, Atendente, Administrador | Nenhum (a autenticação é o RNF-15; a escolha de perfil do RNF-16 é só simulada: qualquer pessoa escolhe qualquer perfil, sem conta nem senha) | Simulado no protótipo (sem back-end) |
| Assistente acadêmico em chat: responde só com artigos publicados, mostra o artigo usado, pergunta "Isso resolveu?" com Sim e Não, avisa quando não há artigo e oferece abrir solicitação | Aluno | RF-201, RF-202, RF-207, RF-204, RF-208, RF-209, RF-307 | Simulado no protótipo (sem back-end) |
| Consulta à base de conhecimento: busca por palavra-chave, filtro por categoria e leitura do artigo | Aluno, Atendente | RF-601, RF-602 | Simulado no protótipo (sem back-end) |
| Gestão da base de conhecimento: criar, editar, publicar e arquivar artigos nas situações rascunho, publicado e arquivado, com nova versão ao editar um artigo publicado | Administrador | RF-601, RF-602, RF-603 | Simulado no protótipo (sem back-end) |
| Criação de solicitação: a partir da conversa ou do "Novo atendimento", com confirmação, contexto da conversa e protocolo `ONE-n` sequencial | Aluno | RF-301, RF-305, RF-306 | Simulado no protótipo (sem back-end) | <!-- nome-antigo: histórico -->
| Classificação e roteamento: setor definido pela categoria ou pela coordenação do curso, com setor de triagem quando não há regra | Aluno (automático na criação) | RF-403, RF-501 | Simulado no protótipo (sem back-end) |
| Minhas solicitações: lista com busca e filtros; detalhe com histórico, resposta do aluno, confirmação ou rejeição da resolução e cancelamento | Aluno | RF-306, RF-401, RF-405 | Simulado no protótipo (sem back-end) |
| Fila do setor e visões por estado: em atendimento, aguardando aluno e resolvidos | Atendente | RF-403, RF-401 | Simulado no protótipo (sem back-end) |
| Atendimento: assumir, resposta pública, nota interna invisível ao aluno e aguardar aluno; mensagens enviadas não podem ser editadas | Atendente | RF-401, RF-405, RF-406 | Simulado no protótipo (sem back-end) |
| Encaminhamento para um setor diferente, com motivo obrigatório | Atendente | RF-410 | Simulado no protótipo (sem back-end) |
| Resolução com texto e confirmação pelo aluno; o chamado fechado não aceita mudanças | Atendente, Aluno | RF-401, RF-402 | Simulado no protótipo (sem back-end) |
| Histórico do chamado em linha do tempo, só com acréscimos | Aluno, Atendente, Administrador | RF-417 | Simulado no protótipo (sem back-end) |
| Indicadores com gráficos SVG próprios, de barras e de rosca | Administrador | RF-801 (parcial) | Simulado no protótipo (sem back-end) |
| Lista de todos os chamados | Administrador | Nenhum (a visibilidade por perfil é o RNF-13) | Simulado no protótipo (sem back-end) |
| Consulta de usuários, cursos, setores, categorias e regras de encaminhamento, só para leitura | Administrador | Nenhum (RF-701, RF-702 e RF-704 ainda não cobertos) | Simulado no protótipo (sem back-end) |
| Tema claro e tema escuro salvos no navegador, e layout responsivo do computador ao celular | Aluno, Atendente, Administrador | Nenhum (compatibilidade é o RNF-02) | Simulado no protótipo (sem back-end) |

Fonte: elaborado pelos autores (2026), com base no README e no relatório de homologação do protótipo.

Algumas regras aparecem só em parte no protótipo, porque dependem de back-end:

- RF-208: o desfecho "abandonada" depende de uma janela de inatividade. O protótipo não tem esse controle por tempo.
- RF-502: os dados de demonstração têm um setor de triagem marcado. Como os cadastros são só para leitura, a recusa de configuração sem triagem não é exercitada.
- RF-412: a reclassificação existe no código de serviço do protótipo, mas não tem botão na interface.
- RF-416: o envio de e-mail ao aluno não foi feito. O protótipo apenas sinaliza esse ponto.
- RF-801: o painel calcula só uma parte dos indicadores, com definições simplificadas. Faltam, por exemplo, as taxas de autoatendimento e de abandono e os tempos de primeira resposta e de resolução.
- RF-404 e RF-407: o README e o relatório de homologação do protótipo não citam a troca de responsável entre atendentes nem os anexos. A cobertura desses requisitos é [a preencher pelo grupo].

O assistente não usa inteligência artificial. Ele compara palavras-chave da pergunta com os artigos publicados. O login não é autenticação real, e as permissões são verificadas só no navegador.

O protótipo tem verificações automáticas próprias. Segundo o README e o relatório de homologação, a suíte de unidade e integração tem 67 testes, o teste de navegação tem 20 cenários e o teste ponta a ponta no navegador tem 20 verificações, todos aprovados. Esses números foram copiados dos relatórios e não foram executados de novo para este documento.

## Código do produto

O código do produto (API e front-end) fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari).

## Instruções de acesso

O protótipo publicado pode ser aberto em qualquer navegador, no computador ou no celular, sem instalar nada: <https://bitforgee.github.io/prototipo-v1-one/>. A página abre na seleção de perfis. Basta escolher Aluno, Atendente ou Administrador.

Para rodar o protótipo no próprio computador, suba um servidor estático na pasta `src/prototipo/` deste repositório. É preciso ter Node ou Python instalado:

```powershell
cd src/prototipo
node tests/static-server.mjs 4178      # ou: py -m http.server 4178
```

Depois, abra `http://localhost:4178` e escolha um perfil. Para voltar aos dados iniciais, use o menu do usuário e a opção **Restaurar dados demonstrativos**. O parâmetro `?theme=dark` ou `?theme=light` força o tema.

Com o servidor ativo, os testes do protótipo rodam a partir de `src/prototipo/`:

```powershell
node tests/run-headless.mjs    # unidade e integração
node tests/smoke-app.mjs       # navegação
node tests/console-check.mjs   # erros de JavaScript
node tests/a11y-check.mjs      # acessibilidade estrutural
node tests/e2e.mjs             # ponta a ponta no navegador
```

Para rodar a API e o front-end do produto, siga o README do repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari).

## Repositório

A documentação e o protótipo ficam neste repositório, e o código do produto fica em [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari). As instruções de execução do protótipo estão em [`src/README.md`](../src/README.md). O repositório `Bitforgee/prototipo-v1-one` continua no GitHub só para publicar o protótipo no GitHub Pages.
