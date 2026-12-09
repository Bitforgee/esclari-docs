# Registro do apply — docs-arquitetura-e-implantacao

## 1.1 Fonte e ponto de partida (09/12/2026)

- Repositório do produto: `D:\Repos\esclari`, branch `main`, `git rev-parse --short HEAD` = `65fa99d` (árvore limpa). Igual ao do design, então o `git diff --stat 65fa99d HEAD` não se aplica e o D2 e o D10 seguem como estão.
- Última migration: `20261206025627_CategoriaDescritaEAlternativas`.
- Legendas do capítulo 05 antes do apply (`grep -n '^Figura 5\.\|^Quadro 5\.' docs/05-arquitetura-da-solucao.md`): Figuras 5.1 a 5.8 (5.1 arquitetura; 5.2 a 5.5 sequências; 5.6 classes; 5.7 conceitual; 5.8 lógico) e Quadros 5.1 e 5.2. `grep -c '^Figura 5\.\(9\|1[0-6]\)'` = 0, então a `docs-modelo-de-dados` ainda não aplicou a 6.1.
- PlantUML local: o `curl` do `AGENTS.md` com um `A -> B` respondeu `http=200` e `file` reconheceu o resultado como `PNG image data, 77 x 114`.

## 1.2 Extração de rotas e versões (09/12/2026)

Script descartável `extrair.mjs` (em `$CLAUDE_JOB_DIR/tmp`, fora do repositório). Saída, fonte `65fa99d`:

```
total 132, excluidas 44, mvp 88
excluidas por motivo: mcp 4, moodle 5, aparencia 5, tempo-real 2, ia 2, plataforma 24, capturas 2
grupos: 22 (primeiro nivel 12, admin 10); soma 88
  auth 10 · instituicoes 3 · conversas 8 · atendimento-direto 1 · chamados 16 · respostas-prontas 1 · anexos 1
  artigos 1 · documentos 2 · indicadores 2 · push 3 · conhecimento 1
  admin/artigos 6 · admin/documentos 5 · admin/usuarios 5 · admin/matriculas 1 · admin/setores 3
  admin/categorias 3 · admin/cursos 3 · admin/respostas-prontas 3 · admin/fluxos 6 · admin/tipos 4
```

Os números batem com o D2 (0 de diferença). Versões lidas (só o que o Quadro 5.2 usa): `net10.0`; `Mediator.Abstractions 3.0.2`; `Npgsql.EntityFrameworkCore.PostgreSQL 10.0.3`; `Microsoft.EntityFrameworkCore.Design 10.0.4`; `Pgvector.EntityFrameworkCore 0.3.0`; `AWSSDK.S3 4.0.104.8`; `MailKit 4.18.2`; `Lib.Net.Http.WebPush 3.3.1`; `PdfPig 0.1.16`; `react 19.3.1`; `react-router 8.5.1`; `@tanstack/react-query 5.105.3`; `@microsoft/signalr 10.0.11`; `tailwindcss 4.3.4`; `radix-ui 1.8.1`; `workbox-* 7.4.1`; `vite 8.3.5`; `vite-plugin-pwa 2.0.0`; `typescript 6.0.3`; `vitest 5.0.5`; `@playwright/test 1.64.1`; imagens `pgvector/pgvector:0.8.7-pg18-trixie`, `quay.io/docling-project/docling-serve-cpu:v1.40.0`, `axllent/mailpit` (sem etiqueta), MinIO por digest (sem número de versão), `node:24-alpine`, `mcr.microsoft.com/dotnet/sdk:10.0` e `aspnet:10.0`.

## 1.3 Conferências do D10 (09/12/2026, fonte `65fa99d`)

Caminhos relativos a `Esclari.Api/` do produto, salvo `web/`. Cada linha foi lida no arquivo indicado.

| # | Fato | Arquivo:linha | O que o capítulo pode dizer |
|---|---|---|---|
| 1 | O mascaramento do RNF-18 acontece antes do pedido. O nome no código é `Mascara.Aplicar`, não `Conferencia.Aplicar` (corrigido no D10) | `Assistente/Respostas/MontarPrompt.cs:35` (consulta do embedding), `:66` (histórico enviado ao provedor); definição em `Assistente/Respostas/Conferencia.cs:46-52` | O texto da consulta e das mensagens é mascarado (e-mail e sequência de 8 ou mais dígitos) antes de ir ao provedor; os anexos vão sem máscara |
| 2 | A transferência é idempotente (RF-307) | `Assistente/Conversas/TransferirConversa.cs:27` (conversa já encerrada com chamado devolve o mesmo), `:36-39` (colisão simultânea devolve o chamado existente); `Dados/Mapeamento/ChamadoMapeamento.cs:12`; `Dados/Migracoes/EsclariDbModelSnapshot.cs:565-567` (`ix_chamado_conversa_id`, único) | Repetir o pedido devolve o mesmo chamado, e o índice único garante isso até em pedidos simultâneos |
| 3 | O conflito de `xmin` vira 409 com o aviso para recarregar (RNF-20) | `Dados/Mapeamento/ChamadoMapeamento.cs:24` (`Xmin.IsRowVersion`), `Problemas.cs:8` (texto), `:10-11` (`Conflito`), `TratamentoDeErros.cs:12` e `:17` (409) | Duas pessoas no mesmo chamado: uma é aceita e a outra recebe 409 "alterado por outra pessoa… recarregue" |
| 4 | A sessão tem teto de 8 h e cai após 1 h sem uso (RNF-17) | `Acesso/CookieDeSessao.cs:16` (`SemUso` 1 h; aplicado em `Acesso/AcessoExtensoes.cs:24-25`, `ExpireTimeSpan` com `SlidingExpiration`), `:17` (`Maxima` 8 h), `:38` (rejeita se `agora - inicio > Maxima`) | Sessão de 1 h sem uso e 8 h no máximo |
| 5 | Sem `Docling__Url`, o PDF da base é lido só pelo PdfPig e, se não tiver texto, é recusado (400); o Docling só entra para PDF sem texto (OCR) | `Conhecimento/Documentos/ConversorDePdf.cs:10` (`Ligado`), `:62-64` (Docling só se sem texto, legível e dentro de `MaxPaginas`), `LeitorDePdf.cs:17` (recusa "O PDF não tem texto"); anexo da conversa em `Assistente/Respostas/LerAnexosDaJanela.cs:25-26` (só o provedor `google` lê o PDF como texto; sem texto vira `sem_base`) | O Docling é opcional: sem ele, PDF digitalizado é recusado na base; com ele, vira texto por OCR |
| 6 | Grupos do hub e autorização de entrada | `Chamados/TempoReal/TempoRealGrupos.cs:5-6` (`chamado:{inst}:{numero}`, `fila:{inst}:{setor}`), `TempoRealHub.cs:11-17` (só quem enxerga o chamado), `:25-32` (só a função `fila.atender`, nos setores do atendente), `Chamados/ChamadosExtensoes.cs:47` (hub em `/api/tempo-real`) | O hub tem um grupo por chamado e um por fila de setor, e a entrada é conferida no servidor |
| 7 | Consulta de reserva do front-end (RNF-09) | `web/src/chamado.ts:77` (`IntervaloAtualizacao` 15 000 ms), `:78` (`IntervaloComConexao` 60 000 ms), `:89` | 15 s sem conexão com o hub e 60 s com conexão |
| 8 | E-mail e push são enfileirados na mesma gravação do evento, **mas só em resposta pública, duplicado, resolução e lembrete**. A abertura do chamado **não** enfileira e-mail nem push (corrigido no D4) | `Chamados/Permissao/AgirNoChamado.cs:33-35` (um `SaveChangesAsync` depois da ação), `Chamados/Acoes/ResolverChamado.cs:27`, `ResponderChamado.cs:66`, `MarcarDuplicado.cs:28`, `Chamados/Tarefas/LembrarAguardando.cs:28`, `Chamados/Avisos.cs:15,18`; `Chamados/Acoes/AbrirChamado.cs` não chama `Avisos` | A fila de e-mail e de push nasce na mesma gravação da resposta pública, do duplicado, da resolução e do lembrete; na abertura só o tempo real avisa a fila do setor |
| 9 | Mapa do agendador (ciclo de 60 s, `MaxTentativas` = 5) para os UC 601 a 607 | `Agendador.cs:24` e `:33`; tarefas em `Assistente/Conversas/AbandonarConversas.cs` (UC-601), `Chamados/Tarefas/LembrarAguardando.cs` (UC-602), `ResolverSemResposta.cs` (UC-603), `FecharResolvidos.cs` (UC-604), `SubirPorPrazo.cs` (UC-605), `AvisarAtrasos.cs` (UC-606), `Conhecimento/AvisarValidade.cs` (UC-607). Sem UC próprio: `EnviarEmails.cs`, `EnviarPushes.cs` (entrega das filas, RNF-09), `Assistente/Busca/IndexarTrechos.cs` (embeddings) e `Acesso/ApagarLancamentos.cs` (LTI, além do MVP) | As sete rotinas dos UC 601 a 607 e as três de apoio (e-mail, push, indexação) rodam no mesmo agendador |
| 10 | A resposta do assistente é gravada antes de ir ao front-end (RF-209) | `Assistente/Conversas/EnvioDeMensagem.cs:55-56` (mensagem do aluno gravada antes de chamar o assistente), `:57-59` (resposta registrada e gravada), `NovaMensagem.cs:42-43` (só então a resposta HTTP) | A mensagem do aluno e a cópia da resposta exibida ficam gravadas antes de a resposta chegar à tela |
| 11 | A indexação de trechos tenta até 5 vezes, com espera crescente | `Assistente/Busca/IndexarTrechos.cs:19` (`Tentativas < Agendador.MaxTentativas`), `:68` (próxima tentativa em 2^n minutos), `Agendador.cs:24` | O embedding dos trechos é gerado pelo agendador, com até 5 tentativas |
| 12 | Cinco tipos finais e os motivos de rebaixamento do assistente | `Assistente/Respostas/Assistente.cs:36-40` (busca), `:47-51` (anexo), `:55` (provedor), `ConferirResposta.cs:13` (código vira `fora_do_escopo`), `:20-31` (tipos), `:39-45` (fonte, texto, trecho, link, número); provedor com 20 s em `Assistente/Busca/Embeddings.cs:10` e `Respostas/ChamarProvedor.cs:14` | Os cinco tipos e os rebaixamentos de `sem_base` do D4 estão certos |
| 13 | A busca de fontes: K = 5 (`Rag:K`), só a versão atual de artigo ativo dentro da visibilidade e da validade, ou de documento ativo dentro da validade, e só trechos com embedding do provedor ativo; a instituição entra pelo filtro global (RNF-21). Duas chamadas ao provedor: embeddings da consulta mascarada e depois `chat/completions` | `Conhecimento/BuscarFontes.cs:26-34` (vigência), `:42-49` (embedding do provedor ativo, distância de cosseno, `Take(k)`), `Assistente/Respostas/Assistente.cs:18-24` (`Rag:K` = 5, `hoje` no fuso da instituição) e `:34` (embedding antes da busca), `:54` (chat) | A busca devolve até 5 trechos de fontes vigentes; o anexo da conversa vem do armazenamento de objetos (`LerAnexosDaJanela.cs:41-42`) |
| 14 | O roteamento é assimétrico: o fluxo da categoria tenta só o caminho escolhido (não cai no padrão dele); o fluxo geral de "Não classificado" tenta o escolhido, depois o padrão, depois o último setor do padrão (sem fluxo); sem fluxo geral, erro. A subida por prazo usa o contexto sem semestre e sem conversa, então pula liderança; só dispara se a equipe não deu resposta pública desde o início da etapa, e nada faz sem etapa seguinte | `Chamados/Consulta/ConsultasDeFluxo.cs:41-43` (categoria), `:47-56` (geral), `:59-66` (`Seguinte`: `comLideranca=false`), `Chamados/Tarefas/SubirPorPrazo.cs:24`, `:36-41`; `Dados/Fluxos/RoteamentoDeFluxo.cs:48-66` (passo pulado) | Bate com RF-501, RF-502 e RF-506 |

### Correções feitas por esta leitura

1. **D10, linha 1**: o nome é `Mascara.Aplicar` (em `Conferencia.cs`), não `Conferencia.Aplicar`. O mascaramento troca e-mail por "[e-mail removido]" e sequência de 8 ou mais dígitos por "[número removido]" (igual ao RNF-18).
2. **D4, `sequencia-chamado`**: a abertura do chamado não enfileira e-mail nem push (linha 8). O design e a tarefa 4.1 diziam "fila de e-mail e de push"; o diagrama mostra, no lugar, o aviso de tempo real da fila do setor (`FilaMudou`) enviado ao hub depois do `commit`, em chamada assíncrona. O e-mail e o push aparecem na `sequencia-atendimento`.

## 2.1 a 2.3 Arquitetura e implantação (09/12/2026)

- `arquitetura.puml` (`title cmp Arquitetura`): sondado antes no PlantUML; `() "..." as I` desenha o pirulito, `A -( I` o soquete, `A ..> I` a dependência. Saída: 2 interfaces fornecidas (HTTP/JSON, tempo real) e 6 requeridas (SQL, S3, SMTP, Web Push, provedor de IA, conversão de PDF); as 7 fatias e o `Dados` dentro do componente `Esclari.Api`; sem `Plataforma` nem `Mcp`. Greps: proibidos = nada; `title cmp` = 1; ligações de interface = 14 (mínimo 8); dependência tracejada = 2. PNG 1061 x 938 aberto e conferido.
- `implantacao.puml` (`title dep Implantação`): `node` com `<<device>>`, `<<container>>`, `<<executionEnvironment>>` (aninhado) e `<<desenvolvimento>>`, `artifact` dentro do nó, todos os caminhos com protocolo e porta; `WebPush -[norank]-> Nav` para a notificação não alargar o desenho. Greps: `cloud|database|autonumber` = nada; `executionEnvironment` = 1; `title dep` = 1; ligação sem rótulo = nada; credencial = nada. PNG 1308 x 1177 aberto e conferido. O contêiner `api` escuta em HTTP 8080 (`ASPNETCORE_URLS`, `Dockerfile`); o rótulo diz "HTTP 8080", e o HTTPS aparece no texto, como responsabilidade da hospedagem (o cookie é sempre `Secure`).
- Desvios que o PlantUML impõe e vão para o quadro do README na tarefa 6.5: a moldura com cabeçalho (`dep [...]`, `cmp [...]`) não é desenhada (o título `dep ...`/`cmp ...` a substitui); o ambiente de execução é um `node` aninhado com o estereótipo `<<executionEnvironment>>`, e o artefato fica dentro dele.
- Capítulo 05, seções "Arquitetura atual e proposta" e "Visão geral da arquitetura" reescritas. Conferência de IDs relida no capítulo 02: RNF-01 (PWA instalável, manifesto, *service worker*, React 19, .NET 10, PostgreSQL 18 com pgvector, S3, SMTP), RNF-02 (layout de 360 a 1920 px), RNF-03 (aviso; mensagens e anexos da conversa vão ao provedor), RNF-05 (autenticação em toda rota, com exceções), RNF-06 (sem alterar nem apagar; armazenamento com versões), RNF-07 (português), RNF-09 (e-mail SMTP com fila e 5 tentativas, Web Push VAPID, tempo real com reserva de 15 s e 60 s), RNF-13 (visibilidade no servidor), RNF-15 (cookie HttpOnly, seguro e SameSite Strict), RNF-18 (máscara de e-mail e de 8 ou mais dígitos), RNF-21 (isolamento por instituição), RNF-22 (falha do provedor); RF-202, RF-209, RF-416, RF-501 e UC-601 a UC-607 (nomes em `docs/02`, linhas 547 a 553).
- Grep de frases proibidas (`nunca são enviados|Não há notificações|Identity|triagem|Figura 5.8|a preencher pelo grupo`) no trecho entre "Arquitetura atual e proposta" e "Diagramas de sequência": nada achado (a frase "Não há triagem dos pedidos", do processo atual, foi reescrita para "Os pedidos não são separados por assunto" por causa do grep).

## 3.1 a 3.2 Sequências de entrada e de conversa (09/12/2026)

- `sequencia-login.puml` (PNG 1147 x 1076) e `sequencia-rag.puml` (PNG 1486 x 1643), os dois abertos e conferidos. As guardas do RAG foram encurtadas e as linhas de vida renomeadas (`arquivos:S3`, `provedor:ProvedorIA`) para o PNG caber melhor na página; o RAG ficou alto (1643 px), porque a ordem das chamadas é o conteúdo do diagrama.
- Buscas da 3.1, nos quatro diagramas de sequência (login, rag, chamado, atendimento): `autonumber|database` não acha nada; linhas de vida iguais às no formato `nome:Tipo` (4=4, 6=6, 5=5, 8=8); nenhuma síncrona fora do formato de operação; 0 colchetes em `alt/opt/else/loop`; toda `alt/opt` tem guarda (3 de 3, 6 de 6, 5 de 5, 4 de 4); o PNG mostra a guarda entre colchetes.
- 3.2: cada tipo aparece no `.puml` (`resposta` 3, `pergunta` 3, `transferir` 3, `fora_do_escopo` 2, `sem_base` 5). `sequencia-conversa.puml` e `sequencia-conversa.png` apagados (`ls` falha nos dois); `grep -rn 'sequencia-conversa' docs README.md` não acha nada; `grep -i 'nunca são enviados'` no capítulo não acha nada.
- IDs relidos no capítulo 02: UC-101 (Entrar no sistema; A1 é a verificação em duas etapas), UC-103, UC-201, UC-202, RF-101 (instituição, CPF e senha; recusa igual), RF-201 a RF-206 e RF-209, RNF-03, RNF-15, RNF-16, RNF-18, RNF-19 (5 por IP nas rotas de acesso, 10 mensagens por usuário), RNF-22.
- O login do produto é por instituição, CPF e senha (RF-101), e não por e-mail; o texto antigo do capítulo dizia e-mail e escolha de perfil, e os dois saíram.

## 4.1 a 4.2 Sequências do chamado e do atendimento (09/12/2026)

- `sequencia-chamado.puml` (PNG 1218 x 1528) e `sequencia-atendimento.puml` (PNG 1735 x 1891), abertos e conferidos. No chamado, o quadro `ref` remete ao "Roteamento por fluxo" (Figura 5.7); `grep` de e-mail ou push em mensagem síncrona não acha nada; `ESC-NNNNNN` aparece 2 vezes; "triagem" e "regra de roteamento" não aparecem no `.puml` nem no parágrafo (os dois acertos de "triagem" do capítulo estão nas seções "Modelo lógico" e "Tecnologias", fora desta tarefa; a segunda é reescrita na 6.1).
- No atendimento há 8 mensagens assíncronas: 4 sinais `chamadoMudou` (tempo real) e 4 de aviso (`enviarEmail`, `enviarPush`, `entregarEmail`, `entregarPush`); o conflito de versão aparece como 409 com `xmin` (5 linhas). O `hub` não é linha de vida no atendimento: o aviso de tempo real vai da API ao front-end numa seta assíncrona, para o diagrama não crescer; no chamado ele aparece, porque ali é a única notificação da abertura.
- A abertura do chamado não gera e-mail nem push (1.3, linha 8); `grep -i 'Não há notificações'` no capítulo não acha nada.
- IDs relidos no capítulo 02: UC-203, UC-204 (Escolher o assunto), UC-205 (Escolher a matrícula), UC-301, UC-302, UC-303, UC-305, UC-208, RF-301 a RF-308, RF-403, RF-404, RF-408, RF-416, RNF-13, RNF-20, F1, F2, F5, F6, F7.

## 5.1 Roteamento por fluxo (09/12/2026)

- `roteamento-por-fluxo.puml` (PNG 908 x 1532), aberto e conferido. `grep -c '^start$'` dá 1; `grep -cE '^(stop|end|kill)$'` dá 1 (o `stop`; o `end` do erro está dentro do `if`, com recuo, e `grep -cE '^ *(stop|end|kill)$'` dá 2); `grep -nE '^\(A\)|\(A\)|detach'` não acha conector; as saídas `then/else` sem colchete são 0; "triagem" não aparece.
- Sondas no PlantUML local (1.2026.10): `stop` desenha o fim de atividade (círculo com anel), `end` desenha o fim de fluxo (círculo com X) e `kill` não desenha nada visível (não foi usado). O PlantUML desenha sozinho a junção em cada `endif` e em cada laço, e os dois fluxos que se reencontram passam por ela no PNG.
- Evento de tempo: a forma `:texto<` não é um evento de tempo nesta versão (o texto da ação segue até o próximo `;`, e, seguida de `if`, dá erro 400). O prazo da etapa ficou como ação "Esperar o fim do prazo da etapa", sem ampulheta. Desvio para o quadro do README (6.5).
- Três tentativas, como o código as monta (1.3): o caminho escolhido do fluxo da categoria (sem voltar ao padrão desse fluxo), o caminho escolhido do fluxo geral e o caminho padrão do fluxo geral; depois, o último setor do caminho padrão, sem fluxo e sem etapa; sem fluxo geral, erro. A subida por prazo é a tarefa `SubirPorPrazo` do agendador; sem liderança de semestre e só com resposta pública da equipe ausente.
- IDs relidos no capítulo 02: RF-501, RF-502, RF-503, RF-505, RF-506, UC-605.

## 5.2 Legendas (09/12/2026)

- Saída de `confere-52.mjs` (compara as três seções, "Diagrama de classes", "Modelo conceitual" e "Modelo lógico", entre `HEAD` e a cópia de trabalho, trocando `[0-9]+` por `#`; a troca é de qualquer sequência de dígitos, porque `5.8` vira `5.10` e a versão `[0-9]`, de um dígito, falharia): `linhas das 3 seções: antes 53, agora 53; linhas com número trocado: 7; diferenças além de dígitos: 0`.
- `grep -n '^Figura 5\.'` lista 5.1 a 5.10 em ordem, sem repetir; `Figura 5.8`, `5.9` e `5.10` só aparecem nas três seções (legendas e menções).

## 6.1 a 6.5 Tecnologias, API, segurança, hospedagem e README (09/12/2026)

- **6.1 Quadro 5.2.** O script `extrair.mjs` passou a ler também `Esclari.Api.Tests.csproj` (xUnit v3, SDK de teste). `confere-61.mjs` compara o quadro com a lista extraída: 32 versões com ponto no quadro, 72 pares extraídos, 0 falhas (cada nome do quadro tem a versão do arquivo; nenhuma versão do quadro sem origem). MinIO só com "imagem Chainguard fixada por `digest`", sem número; Mailpit sem versão (a etiqueta da imagem não a fixa). Modelos de IA padrão de `ModelosDeIa.cs`: `gpt-6-luna`, `text-embedding-3-small`, `gemini-3.1-flash-lite`, `gemini-embedding-001`. Busca de frases proibidas (`planejad|proposta|Identity|triagem|MediatR|a preencher pelo grupo`) entre "Tecnologias utilizadas" e "API e tempo real": nada. O parágrafo do PostgreSQL cita o contador por instituição, o `xmin` e o pgvector.
- **6.2 Quadro 5.3.** `confere-62.mjs`: 22 grupos no quadro e no script, soma 88, faltando [], sobrando [], contagem diferente []; linha do hub presente. "Quem chama" vem do código: `MapAdmin(Funcoes.…)` em `Administracao/AdministracaoExtensoes.cs` (usuários, tipos, matrículas, cadastros), `PoliticaDeAcesso.cs`, `Assistente/Conversas/ConversaDoAluno.cs` e `AtendimentoDireto.cs:33` (aluno com matrícula ativa), `Indicadores/LeitorIndicadores.cs:17` (`indicadores.ver`), `Indicadores/ConsultarValidade.cs:15` (`conhecimento.gerenciar`) e o grupo `/push` em `Chamados/ChamadosExtensoes.cs:43` (só sessão). Limites por grupo vêm do `rotas.txt` (`limite=`): `auth` em 6 das 10 rotas, `instituicoes` em 1 das 3, `mensagens` em 2 das 8 de `conversas`, `acoes` em 1 de `conversas` e em 10 de `chamados`, `exportar` em 1. Na seção, "plataforma", "/mcp" e "moodle" só aparecem na nota das 44 rotas fora do MVP (24 + 5 + 5 + 4 + 2 + 2 = 42, mais as 2 do hub, que têm linha própria = 44). UC conferidos no capítulo 02: UC-101 a UC-103, UC-201 a UC-205, UC-206 a UC-209, UC-301 a UC-310, UC-401 a UC-404, UC-501 a UC-510 e RNF-05, RNF-08, RNF-09, RNF-13, RNF-19. `/api/conhecimento/validade` ficou com o UC-403 (RF-605, validade); as linhas sem caso de uso próprio (`push`, `artigos`, `documentos`) levam "—".
- **6.3 Quadro 5.4.** Limites do quadro (5 por IP, 10 mensagens, 30 ações, 5 exportações, 60 por IP) iguais aos padrões de `Seguranca.cs:15-25` (`Limites:AuthPorMinuto` 5, `BuscaDeInstituicaoPorMinuto` 60, `MensagensPorMinuto` 10, `AcoesPorMinuto` 30, `ExportarPorMinuto` 5; `McpPorMinuto` 60 fica na nota) e ao RNF-19; janela fixa de 60 s, partição por IP em `auth` e `instituicoes`, e por `sub` (usuário) nas outras. Leituras novas desta tarefa (além da 1.3): `PasswordHasher<Usuario>` em `Acesso/AcessoExtensoes.cs:11`; cookie e sessão em `:20-25`; `CookieDaEtapa = "esclari.etapa"` em `Acesso/SegundoFator.cs:18`; tipo do arquivo pelos primeiros bytes em `Arquivos.cs:13-15`; 10 MB em `Chamados/Consulta/AnexoDeFormulario.cs:6`; 3 anexos por conversa em `Assistente/Conversas/EnvioDeMensagem.cs:35`; filtro global por instituição em `Dados/EsclariDb.cs:119`; `GrupoAdministrador.cs:7-9`. Os RNF da seção (RNF-11, 13, 15, 17, 18, 19, 20, 21, 22) e os RF (101, 202, 206, 307) existem no capítulo 02 (`grep -c` dá 1 em cada). Nenhum valor de credencial na seção.
- **6.4 Hospedagem.** `grep -c 'a preencher pelo grupo'` dá 1; "precisa estar disponível" sumiu (o marco de 20/11 vem do calendário do capítulo 03, linha 149); `grep -nE '[A-Za-z_]+__[A-Za-z]+ *=|[Pp]assword *[:=]'` não acha nada (as variáveis entram só pelo nome: `ConnectionStrings__Esclari`, `App__UrlBase`, `Smtp__*`, `Armazenamento__*`, `Llm__*`, `Push__*`, `Docling__Url`, conferidas nas chaves do código). A frase das fontes `.puml` fecha a subseção "Roteamento por fluxo" e cada um dos sete `.puml` e PNG existe. A nota "Além do MVP no código" fecha o capítulo e remete ao anexo da `docs-fechamento`. A frase de observabilidade (logs estruturados, sem métrica, rastreamento nem alerta) segue o D7.
- **6.5 README.** `docs/README.md`: a regra "Todos" ganhou o `dep`; a linha "Numeração das mensagens…" saiu (`grep` não acha); `grep -rn autonumber src/diagramas` não acha nada. Desvios novos no quadro, todos listados acima neste registro: moldura com cabeçalho (estendida a `act`, `sd`, `cmp` e `dep`), ambiente de execução e artefato no diagrama de implantação, evento de tempo no diagrama de atividades. A linha dos modelos ER não foi tocada.

## 7.1 Pares e referências (09/12/2026)

Saída de `confere-71.mjs` (pares das duas pastas e destino de toda imagem citada em `docs/**/*.md` e `README.md`, sem `docs/requisitos-abnt-v1/`):

```
pares: 28 .puml, 28 .png; só .puml: []; só .png: []; diferenças de nomes: 0
imagens ausentes:
  docs/05-arquitetura-da-solucao.md -> diagramas/classes.png
  docs/05-arquitetura-da-solucao.md -> diagramas/modelo-conceitual.png
  docs/05-arquitetura-da-solucao.md -> diagramas/modelo-logico.png
ausentes esperadas: 3 de 3; ausentes inesperadas: 0
sequencia-conversa em .md: []; no disco: false
```

`git status --short -- docs/requisitos-abnt-v1` sai vazio. `git status --short` limitado aos arquivos desta change mostra: `M` em `arquitetura.puml`, `sequencia-login.puml`, `sequencia-chamado.puml` e `sequencia-atendimento.puml` (e nos quatro PNG de mesmo nome); `??` em `implantacao`, `sequencia-rag` e `roteamento-por-fluxo` (`.puml` e PNG); `D` em `sequencia-conversa.puml` e `sequencia-conversa.png`; `M` em `docs/05-arquitetura-da-solucao.md` e `docs/README.md`; e a pasta da change. As três imagens ausentes são as que a `docs-modelo-de-dados` apagou e só recoloca na tarefa 6.1 dela; nenhuma foi tocada aqui.

## 7.2 Legendas e IDs (09/12/2026)

Legendas do capítulo 05, na ordem em que aparecem (saída de `confere-72.mjs`):

- Figura 5.1 — Diagrama de componentes do Esclari
- Figura 5.2 — Diagrama de implantação do Esclari
- Figura 5.3 — Diagrama de sequência de Entrar no Esclari
- Figura 5.4 — Diagrama de sequência de Conversar com o assistente
- Figura 5.5 — Diagrama de sequência de Falar com atendente
- Figura 5.6 — Diagrama de sequência de Atender o chamado
- Figura 5.7 — Diagrama de atividades do roteamento por fluxo
- Figura 5.8 — Diagrama de classes
- Quadro 5.1 — Tipos enumerados do diagrama de classes
- Figura 5.9 — Modelo conceitual de dados
- Figura 5.10 — Modelo lógico de dados
- Quadro 5.2 — Tecnologias utilizadas
- Quadro 5.3 — Rotas da API por fatia
- Quadro 5.4 — Controles de segurança da API

figuras 1,2,3,4,5,6,7,8,9,10: em ordem, sem repetir; quadros 1,2,3,4: em ordem, sem repetir. As Figuras 5.8 a 5.10 são as das seções da `docs-modelo-de-dados`; os quatro quadros aparecem na ordem 5.1, 5.2, 5.3 e 5.4.

IDs citados nas seções desta change (Arquitetura atual e proposta, Visão geral da arquitetura, Diagramas de sequência, Roteamento por fluxo, Tecnologias utilizadas, API e tempo real, Segurança e Hospedagem), com o nome que cada um tem no capítulo 02. IDs citados nas seções desta change: 77 (RF/RNF/UC) + 5 (F); sem linha no capítulo 02: []

| ID | Nome no capítulo 02 |
|---|---|
| F1 | Nenhum (criação) → Aberto |
| F2 | Aberto → Em atendimento |
| F5 | Aberto, Em atendimento ou Aguardando aluno → Resolvido |
| F6 | Resolvido → Em atendimento (ou Aberto) |
| F7 | Resolvido → Fechado |
| RF-101 | O sistema deve permitir que o usuário entre com a instituição, o CPF e a senha, e recusar o acesso com a me... |
| RF-201 | O sistema deve permitir que o aluno com matrícula ativa converse com o assistente em texto livre, de 1 a 10... |
| RF-202 | O assistente deve responder somente com base nas fontes vigentes (artigos ativos e documentos PDF ativos, d... |
| RF-203 | O assistente deve poder fazer uma pergunta de esclarecimento ao aluno, com até 200 caracteres, terminada em... |
| RF-204 | Quando não houver base para responder, ou quando a conferência ou o provedor de IA falharem, o assistente d... |
| RF-205 | O assistente deve recusar, com um texto fixo, o assunto que não é da vida acadêmica do aluno na instituição... |
| RF-206 | O sistema deve permitir que o aluno anexe à mensagem até 3 arquivos por conversa, em PDF, JPG ou PNG, de at... |
| RF-209 | O sistema deve guardar, com cada resposta exibida, o texto, a categoria sugerida e as fontes citadas com os... |
| RF-301 | O sistema deve permitir que o aluno peça "Falar com atendente" a qualquer momento e só criar o chamado depo... |
| RF-302 | Quando o assistente ficar em dúvida entre assuntos, o sistema deve pedir que o aluno escolha o assunto entr... |
| RF-303 | O sistema deve pedir que o aluno escolha a matrícula quando ele tiver mais de uma ativa; o curso e o semest... |
| RF-304 | O sistema deve definir a categoria do chamado na ordem ALUNO, IA, ARTIGO e PADRAO, gravar de onde ela veio ... |
| RF-306 | O sistema deve numerar os chamados no formato ESC-NNNNNN, em sequência por instituição e sem buracos, e mos... |
| RF-307 | O sistema deve permitir no máximo um chamado por conversa; repetir o pedido devolve o mesmo chamado. |
| RF-308 | O sistema deve permitir que o aluno peça atendimento direto, sem conversa com o assistente, com uma descriç... |
| RF-403 | O sistema deve manter cada chamado em exatamente um setor e mostrar a fila de cada setor, do chamado mais a... |
| RF-404 | O sistema deve permitir que um atendente do setor assuma um chamado, inclusive o que está com outro atenden... |
| RF-408 | O sistema deve permitir que a equipe resolva o chamado com um texto de 1 a 4000 caracteres e que o aluno co... |
| RF-416 | O sistema deve avisar o aluno, por e-mail e Web Push, a cada resposta pública da equipe, na marcação de dup... |
| RF-501 | O sistema deve rotear o chamado pelo fluxo da categoria: vence o primeiro caminho cujas condições (curso, s... |
| RF-502 | O sistema deve usar o fluxo geral de "Não classificado" quando a categoria não tiver fluxo publicado ou qua... |
| RF-503 | O sistema deve permitir que o gestor edite o rascunho do fluxo de uma categoria: até 10 caminhos, de 1 a 5 ... |
| RF-505 | O sistema deve publicar o fluxo como uma versão imutável; os chamados abertos mantêm a versão e o caminho e... |
| RF-506 | O sistema deve subir o chamado para a etapa seguinte quando o prazo da etapa vencer sem resposta pública da... |
| RNF-01 | O sistema deve ser uma aplicação web progressiva (PWA) instalável, com manifesto e service worker: front-en... |
| RNF-02 | A interface deve funcionar sem rolagem horizontal em telas de 360 px a 1920 px de largura, nas 2 últimas ve... |
| RNF-03 | O sistema deve exibir ao aluno, antes da primeira mensagem, um aviso visível de que as mensagens são analis... |
| RNF-05 | Toda requisição à API deve exigir usuário autenticado; ficam de fora apenas as rotas de entrada (login, pri... |
| RNF-06 | A aplicação não deve oferecer nenhum meio de alterar ou apagar mensagens, eventos, versões e anexos: o banc... |
| RNF-07 | A interface e as mensagens do sistema devem estar em português do Brasil, com datas no formato local e no f... |
| RNF-08 | O produto mínimo viável não deve depender de integração com o sistema acadêmico, o Portal do Aluno nem o Mo... |
| RNF-09 | O sistema deve avisar o aluno por e-mail (SMTP, com fila e até 5 tentativas) e por Web Push (VAPID), e atua... |
| RNF-10 | O código-fonte deve ficar em um repositório público no GitHub, e a documentação deve seguir as normas da ABNT. |
| RNF-11 | Os anexos devem ser arquivos PDF, JPG ou PNG, com o tipo conferido pelos primeiros bytes do arquivo e com a... |
| RNF-13 | Cada usuário deve ver apenas o que lhe cabe, e o servidor deve verificar as regras em toda requisição, e nã... |
| RNF-15 | A sessão deve usar cookie HttpOnly, seguro e SameSite Strict. A senha tem de 8 a 128 caracteres e é guardad... |
| RNF-16 | Cada usuário deve ter um único tipo, que define as funções dele (13 códigos). O sistema só conhece o tipo e... |
| RNF-17 | A sessão deve cair após 1 hora sem uso e, mesmo com uso, 8 horas depois do login; trocar a senha encerra as... |
| RNF-18 | Antes de enviar o texto ao provedor de IA, o sistema deve trocar cada e-mail por "[e-mail removido]" e cada... |
| RNF-19 | O sistema deve limitar as requisições por minuto, respondendo 429: 5 por IP nas rotas de acesso; 10 mensage... |
| RNF-20 | Quando duas pessoas alterarem o mesmo chamado ao mesmo tempo, o sistema deve aceitar uma e recusar a outra ... |
| RNF-21 | Todos os dados devem ficar isolados por instituição: toda consulta é filtrada pela instituição da sessão, a... |
| RNF-22 | Quando o provedor de IA falhar (erro, tempo esgotado em 20 s, resposta inválida ou falha na busca vetorial)... |
| UC-101 | Entrar no sistema |
| UC-102 | Criar ou refazer a senha por link |
| UC-103 | Ativar e desativar a verificação em duas etapas |
| UC-201 | Conversar com o assistente |
| UC-202 | Anexar arquivo à conversa (estende o UC-201) |
| UC-203 | Falar com atendente (estende o UC-201) |
| UC-204 | Escolher o assunto (estende o UC-203) |
| UC-205 | Escolher a matrícula (estende o UC-203) |
| UC-206 | Acompanhar a solicitação |
| UC-207 | Responder ao setor |
| UC-208 | Confirmar ou rejeitar a resolução |
| UC-209 | Cancelar a solicitação |
| UC-301 | Consultar a fila do setor |
| UC-302 | Assumir o chamado |
| UC-303 | Responder ou registrar nota |
| UC-305 | Resolver o chamado |
| UC-310 | Criar artigo a partir do chamado |
| UC-401 | Cadastrar e editar artigo |
| UC-402 | Ativar e arquivar artigo |
| UC-403 | Renovar a validade |
| UC-404 | Cadastrar documento PDF |
| UC-501 | Cadastrar e editar usuário |
| UC-502 | Desativar usuário |
| UC-503 | Gerenciar tipos de usuário |
| UC-504 | Importar matrículas |
| UC-505 | Gerenciar cadastros |
| UC-506 | Editar o fluxo de atendimento |
| UC-507 | Testar o fluxo (estende o UC-506) |
| UC-508 | Publicar o fluxo |
| UC-509 | Consultar indicadores |
| UC-510 | Buscar e exportar chamados |
| UC-601 | Abandonar conversa inativa |
| UC-605 | Subir chamado por prazo |
| UC-607 | Avisar validade do conhecimento |

## 7.3 Figura × regra do checklist (09/12/2026)

Regras do D2 de `docs-diagramas-uml`. "n/a" é "não se aplica" ao tipo do diagrama. "desvio" remete a uma linha do quadro "Padrão dos diagramas" de `docs/README.md` (tarefa 6.5).

| Figura | Arquivo | SQ1 | SQ2 | SQ3 | SQ4 | CP1 | DP1 | DP2 | AT1 | AT2 | AT3 | AT4 | GE1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 5.1 | `arquitetura` | n/a | n/a | n/a | n/a | ok: 16 `<<component>>`, 8 pirulitos, 6 soquetes `-(`, 2 dependências `..>` | n/a | n/a | n/a | n/a | n/a | n/a | `title cmp Arquitetura`; desvio: sem moldura com cabeçalho |
| 5.2 | `implantacao` | n/a | n/a | n/a | n/a | n/a | ok: nós, artefatos dentro dos nós e 9 caminhos com protocolo; desvio: ambiente de execução como `node` aninhado com estereótipo | ok: nenhum `database` nem `cloud`; nós com estereótipo | n/a | n/a | n/a | n/a | `title dep Implantação`; desvio: sem moldura com cabeçalho |
| 5.3 | `sequencia-login` | ok: 4 linhas de vida `nome:Tipo` | ok: 8 `->` com 9 `-->` de resposta; sem assíncrona | ok: toda síncrona é `operacao(args)` | ok: 3 `alt`, guardas sem colchete no fonte, colchetes no PNG | n/a | n/a | n/a | n/a | n/a | n/a | n/a | `title sd Entrar no Esclari`; desvio: sem moldura |
| 5.4 | `sequencia-rag` | ok: 6 | ok: 19 `->`, 9 `-->`; nenhuma assíncrona (o provedor responde na mesma chamada) | ok | ok: 6 `alt`/`opt` | n/a | n/a | n/a | n/a | n/a | n/a | n/a | `title sd Conversar com o assistente`; desvio: sem moldura |
| 5.5 | `sequencia-chamado` | ok: 5 | ok: 18 `->`, 7 `-->`, 1 `->>` (aviso ao hub) | ok | ok: 5 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | `title sd Falar com atendente`; desvio: sem moldura |
| 5.6 | `sequencia-atendimento` | ok: 8 | ok: 19 `->`, 17 `-->`, 8 `->>` (4 de tempo real, e-mail e push enviados e entregues) | ok | ok: 4 `alt` e 1 `loop` | n/a | n/a | n/a | n/a | n/a | n/a | n/a | `title sd Atender o chamado`; desvio: sem moldura |
| 5.7 | `roteamento-por-fluxo` | n/a | n/a | n/a | n/a | n/a | n/a | n/a | ok: 1 `start`, 1 `stop` (fim de atividade), 1 `end` (fim de fluxo, no erro) | ok: 6 decisões com guardas `[sim]`/`[não]` que se excluem; as junções são desenhadas pelo PlantUML | ok: sem `(A)` nem `detach`; o retorno é laço `repeat` | n/a: sem raias | `title act Roteamento por fluxo`; desvios: sem moldura e sem o evento de tempo (ação "Esperar o fim do prazo da etapa") |

Observação sobre SQ2: as autochamadas (`Api -> Api`) e as exibições ao usuário (`Spa -> Usuário`) não têm resposta tracejada, porque não há retorno a mostrar; as demais chamadas síncronas a outra linha de vida têm resposta. Nenhuma célula "desvio" fica sem linha no quadro do README: moldura (estendida a `act`, `sd`, `cmp` e `dep`), ambiente de execução e artefato, e evento de tempo.

### Divergências entre o código e o capítulo 02 (reportadas, não corrigidas)

A leitura desta change não achou contradição entre o código do produto e os requisitos do capítulo 02 nos pontos que os diagramas e quadros usam. Achou duas nuances de escopo no RNF-19, que não o tornam falso:

1. O RNF-19 diz "10 mensagens por usuário no assistente", e o código aplica o mesmo limite `mensagens` também ao atendimento direto (`POST /api/atendimento-direto`).
2. O RNF-19 diz "5 por IP nas rotas de acesso", e o código aplica o limite `auth` também a duas rotas com sessão (ativar e desativar a verificação em duas etapas, `POST` e `DELETE /api/auth/2fa`); o limite `acoes` (30) também vale para `POST /api/conversas/{id}/transferir`, e não só para as ações do chamado.

### Linhas do `ROADMAP.md` do produto que contradizem o código (D9)

`ROADMAP.md` do repositório `Bitforgee/Esclari`, no *commit* `65fa99d`:

1. Linha 363: diz que os anexos (10 MB) e os PDFs (20 MB) ficam no PostgreSQL em `bytea`. O código usa armazenamento S3 (MinIO, `AWSSDK.S3`); o capítulo segue o código.
2. Linha 367: diz que o SignalR foi rejeitado no plano e que a tela consulta a API a cada 15 s. O código tem o *hub* em `/api/tempo-real` (`MapHub`) e o cliente `@microsoft/signalr`, e a consulta de 15 s e 60 s é só a reserva; o capítulo segue o código.

Divergência de planejamento, não do produto, também reportada: o design e a tarefa 4.1 diziam que a abertura do chamado enfileira e-mail e push; o código só avisa a fila do setor em tempo real (corrigido em `design.md` e `tasks.md`, registro 1.3, linha 8).

## 7.4 Check do repositório (09/12/2026)

`node .claude/scripts/check-docs.mjs`, com o PlantUML local em `http://localhost:8085`:

```
(a) diagramas alterados: 16
(b) nome antigo: 0 ocorrência(s) em 93 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 47 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 3 diagrama(s) de classes alterado(s)
CHECK OK
```

O check passa com as etapas (a) a (e) na saída. A etapa (c) não rodou o protótipo porque ele não mudou. As três imagens ausentes do 7.1 não quebram o check; elas voltam na `docs-modelo-de-dados`.
