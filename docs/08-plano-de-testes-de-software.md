# Plano de testes de software

Este capítulo apresenta a estratégia de testes do Esclari, as frentes de teste, a rastreabilidade entre os requisitos e os testes, os casos de borda, os controles do build, a forma de executar e o que ainda está planejado. Ele descreve os testes do produto, que ficam no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari), conferidos no commit `9a4140e`, de 09/12/2026. Os resultados da execução estão no capítulo 9. Os testes do protótipo visual deste repositório, que vieram antes do produto, ficam no final, em "Testes do protótipo (histórico)".

## Estratégia

Os testes do produto são automatizados e rodam sem pessoa no meio. Os da API usam o Postgres, o MinIO e o Mailpit reais do `docker compose`, com o relógio, o provedor de IA e o envio de push substituídos por versões falsas. A regra do projeto é nunca chamar a API real de IA nem enviar e-mail real em teste. As regras de domínio têm teste de unidade na própria entidade, e as rotas têm teste de integração pela requisição HTTP. A interface é testada em duas camadas: componentes e telas com a API simulada (Vitest) e o navegador de verdade (Playwright).

Cada resultado tem um nível de evidência, para que o leitor saiba o que foi feito e o que só foi lido:

- **Executado em 09/12/2026**: a suíte rodou para o capítulo 9 e passou (a da API e a da interface).
- **Última execução registrada**: o repositório registra o resultado de uma execução anterior, e ela não foi repetida (o e2e e a prova real do provedor Google).
- **Verificado por leitura**: o texto foi conferido contra o código ou contra o nome de um teste, sem executar. Os Quadros 8.2 a 8.9 são deste nível: cada nome de teste existe no commit `9a4140e`, e quem prova que ele passa é a execução do Quadro 9.1.
- **Sem registro** ou **planejado**: nenhum commit, mudança arquivada ou decisão registra a conclusão (seção "Testes planejados e limitações").

## Frentes de teste

O Quadro 8.1 lista as frentes de teste, o comando de cada uma e o ambiente que ela exige.

Quadro 8.1 — Frentes de teste do produto

| Frente | Ferramenta | Comando | Ambiente que exige | O que verifica |
| --- | --- | --- | --- | --- |
| Testes da API e do domínio | xUnit v3 com `WebApplicationFactory` | `dotnet test Esclari.Api.Tests --no-build -v q --nologo` | Postgres, MinIO e Mailpit do compose (`docker compose up -d postgres mailpit minio`, portas 5432, 9000 e 1025); cada classe cria o próprio banco `esclari_teste_*`; relógio, provedor de IA e push falsos | As rotas HTTP, as regras de domínio das entidades, a autorização, as tarefas agendadas e o isolamento por instituição |
| Retratos e nome do produto | `RetratoTests`, `NomeDoProdutoTests` (na mesma suíte) | o mesmo comando da API | o mesmo ambiente | Oito arquivos de `Esclari.Api.Tests/Retratos/` e a ausência do nome antigo do produto fora do histórico |
| Limite de complexidade do build | Analisador CA1502 do .NET | `dotnet build Esclari.slnx -v q -nologo` | SDK do .NET 10 | Um método com complexidade ciclomática acima de 10 quebra o build |
| Testes da interface | Vitest com jsdom e Testing Library | `npm --prefix web test` (cobertura: `npm --prefix web run coverage`) | Node 24 e `npm --prefix web ci` feito | Telas, componentes e módulos de `web/src`, com a API simulada |
| Ponta a ponta | Playwright, no Chromium, com 1 *worker* | `docker compose up -d --build`, `npm --prefix web run e2e:preparar` e `npm --prefix web run e2e` | Contêineres no ar, a aplicação em `http://localhost:8080` e as instituições `demo` e `e2e` criadas pelo `e2e:preparar` | As telas no navegador. Os specs que usam `web/e2e/simulada.ts` respondem à API no próprio navegador; os `*-real.spec.ts` usam a API de verdade |
| Prova real do provedor Google | Comando da CLI da API | `dotnet run --project Esclari.Api -- ia provar-google` | `GEMINI_CHAVE` no ambiente e `docker compose up -d postgres` | Que o corpo da requisição ao Google é aceito de verdade; manual, nunca em teste automatizado nem no CI |

Fonte: elaborado pelos autores (2026), com base no `AGENTS.md` e no `README.md` do repositório do código.

Nos specs que usam `simulada.ts`, o navegador intercepta as chamadas a `/api/**` (`page.route`) e devolve respostas montadas no teste, sem passar pelo servidor nem por um provedor de IA. Nos `*-real.spec.ts`, a API é a do contêiner, e o provedor de IA é substituído: os specs `classificacao-real.spec.ts` e `fluxos-real.spec.ts` sobem, dentro do próprio teste, um servidor HTTP que faz o papel do modelo, na porta 8090 (`E2E_LLM_PORTA`). A verificação da mudança `categoria-descrita-e-confirmada` registra a API reconstruída com um arquivo de sobreposição do compose para o modelo falso na porta 8090. Em nenhuma dessas frentes a IA real é chamada.

## Rastreabilidade entre requisitos e testes

Os Quadros 8.2 a 8.9 ligam cada um dos 63 requisitos funcionais, agrupados como no capítulo 2, aos casos de uso do Quadro 2.12 e aos grupos de teste que os cobrem. Cada requisito liga a grupos de teste conferidos por nome no commit `9a4140e`: a coluna "Testes da API" traz a classe xUnit, a coluna "Testes da interface" traz o arquivo Vitest e a coluna "E2E" traz o spec do Playwright. O número entre parênteses é a quantidade de métodos citados na classe ou no arquivo, e não o total de testes dele. Um traço quer dizer que a rastreabilidade do capítulo 2 não cita teste desse tipo para o requisito; não quer dizer que o requisito não é testado, e o e2e só aparece onde o capítulo 2 o cita. Os nomes dos métodos ficam na lista de evidências do capítulo 2, que lê os testes sem executá-los, e o Quadro 9.1 mostra que as suítes passaram.

Quadro 8.2 — Rastreabilidade dos testes: acesso (RF-101 a RF-104)

| RF | UC | Testes da API | Testes da interface (Vitest) | E2E (Playwright) |
|---|---|---|---|---|
| RF-101 | UC-101 | LoginTests (5); SegundoFatorTests (2); SessaoTests; RateLimitTests | acesso.test.tsx | — |
| RF-102 | UC-102 | PrimeiroAcessoTests (5); DefinirSenhaTests (3); SegundoFatorTests | acesso.test.tsx (2) | — |
| RF-103 | UC-103, UC-501 | SegundoFatorTests (10); TotpTests (3) | doisFatores.test.tsx (2) | — |
| RF-104 | UC-104 | SenhaTests (4); SegundoFatorTests (2) | acesso.test.tsx; doisFatores.test.tsx | — |

Fonte: elaborado pelos autores (2026), com base no código no commit `9a4140e`.

Quadro 8.3 — Rastreabilidade dos testes: assistente (RF-201 a RF-209)

| RF | UC | Testes da API | Testes da interface (Vitest) | E2E (Playwright) |
|---|---|---|---|---|
| RF-201 | UC-201 | AssistenteTests (4); ConversaTests (3); RateLimitTests; BuscaTests | conversa.test.tsx; compositor.test.tsx | — |
| RF-202 | UC-201 | ConferenciaTests (5); ConferirRespostaTests (2); AssistenteTests (5); BuscaTests (3); BuscaValidadeTests (2) | — | — |
| RF-203 | UC-201 | PerguntaTests (2); ConferirRespostaTests; AssistenteTests (3) | assistente.test.tsx | — |
| RF-204 | UC-201 | AssistenteTests (5); BuscaTests (2); AnexoConversaTests | assistente.test.tsx | — |
| RF-205 | UC-201 | ForaDoEscopoTests (6) | — | — |
| RF-206 | UC-202 | AnexoConversaTests (9) | anexos.test.tsx (3) | anexos.spec.ts |
| RF-207 | UC-201 | ConversaTests (4); ConversaDominioTests (2) | assistente.test.tsx (3); conversa.test.tsx | — |
| RF-208 | UC-201, UC-601 | ConversaTests (3); TransferenciaTests; AgendadorTests; PrazosPorInstituicaoTests; ConversaDominioTests (2) | conversa.test.tsx | — |
| RF-209 | UC-201 | AssistenteTests; BuscaTests; VersaoCitadaTests; VisibilidadeTests (2) | chamado.test.tsx | — |

Fonte: elaborado pelos autores (2026), com base no código no commit `9a4140e`.

Quadro 8.4 — Rastreabilidade dos testes: abertura do chamado (RF-301 a RF-308)

| RF | UC | Testes da API | Testes da interface (Vitest) | E2E (Playwright) |
|---|---|---|---|---|
| RF-301 | UC-203 | TransferenciaTests (2); AssistenteTests; CliquesRepetidosTests | transferencia.test.tsx (2); assistente.test.tsx (2) | — |
| RF-302 | UC-204 | OpcoesDeAssuntoTests (4); AssuntoConfirmadoTests (3); AlternativasDaIaTests | transferencia.test.tsx (2) | — |
| RF-303 | UC-205 | TransferenciaTests (2); SessaoTests | transferencia.test.tsx | — |
| RF-304 | UC-203 | TransferenciaTests (2); AssuntoConfirmadoTests (5) | — | — |
| RF-305 | UC-203 | TransferenciaTests; VisibilidadeTests (3); AnexoConversaTests | — | — |
| RF-306 | UC-203 | TransferenciaTests (4) | transferencia.test.tsx | — |
| RF-307 | UC-203 | TransferenciaTests; CliquesRepetidosTests (2); AssuntoConfirmadoTests | transferencia.test.tsx | — |
| RF-308 | UC-203 | TransferenciaTests (4); CliquesRepetidosTests (2); LiderancaDestinoTests; RateLimitTests | conversa.test.tsx | — |

Fonte: elaborado pelos autores (2026), com base no código no commit `9a4140e`.

Quadro 8.5 — Rastreabilidade dos testes: atendimento (RF-401 a RF-419)

| RF | UC | Testes da API | Testes da interface (Vitest) | E2E (Playwright) |
|---|---|---|---|---|
| RF-401 | UC-304 | ChamadoDominioTests (3); PermissoesChamadoTests; VisibilidadeTests (2) | acoes.test.tsx | — |
| RF-402 | UC-207 | ChamadoFluxoTests; ChamadoDominioTests; VisibilidadeTests; OrdemDasRecusasTests | — | — |
| RF-403 | UC-301 | ChamadoFluxoTests; VisibilidadeTests (2); TransferenciaTests; QuemRespondeTests | chamado.test.tsx | — |
| RF-404 | UC-302 | ChamadoFluxoTests (2); ChamadoDominioTests; RecusasDoDominioTests; QuemRespondeTests | — | — |
| RF-405 | UC-207, UC-303 | ChamadoFluxoTests (4); VisibilidadeTests; EmailAnexoTests | resposta.test.tsx (2) | — |
| RF-406 | UC-207, UC-303 | VisibilidadeTests (2) | — | — |
| RF-407 | UC-207, UC-303 | EmailAnexoTests (7); ArmazenamentoTests | resposta.test.tsx | — |
| RF-408 | UC-208, UC-305 | ChamadoFluxoTests (8); PrazosTests; ChamadoDominioTests | acoes.test.tsx | — |
| RF-409 | UC-209 | ChamadoFluxoTests; VisibilidadeTests (2); ChamadoDominioTests | acoes.test.tsx | — |
| RF-410 | UC-306 | VisibilidadeTests (3); ChamadoDominioTests; FluxoSubirTests; LiderVisaoTests (2) | chamado.test.tsx; acoes.test.tsx | — |
| RF-411 | UC-307 | FluxoSubirTests (7); FluxoPrazoTests (2); PermissoesChamadoTests | acoes.test.tsx | — |
| RF-412 | UC-308 | ReclassificarSaiDoFluxoTests (5); VisibilidadeTests (2); ChamadoDominioTests | — | — |
| RF-413 | UC-309 | ExtrasTests (4); PushAvisosTests; LiderVisaoTests | acoes.test.tsx | — |
| RF-414 | UC-303 | ExtrasTests (2); RespostaProntaDominioTests | resposta.test.tsx; chamado.test.tsx | — |
| RF-415 | UC-303, UC-305, UC-309 | QuemRespondeTests (8) | quemResponde.test.tsx (2) | — |
| RF-416 | UC-303, UC-305, UC-309, UC-602 | EmailAnexoTests (4); PushAvisosTests (3); TempoRealAvisosTests (2); AvisarMudancaTests; TempoRealEntradaTests | tempoReal.test.tsx; sw.test.ts | push.spec.ts |
| RF-417 | UC-206 | VisibilidadeTests (3); ChamadoDominioTests; ChamadoFluxoTests (2) | chamado.test.tsx; linhaDoTempo.test.tsx | — |
| RF-418 | UC-602, UC-603, UC-604 | AgendadorTests; ExtrasTests (3); ChamadoAgendadorDominioTests (3); PrazosTests (2); PrazosPorInstituicaoTests; AgendadorConcorrenciaTests (3); FluxoPrazoTests | — | — |
| RF-419 | UC-606 | AtrasoDoChamadoTests (5); AvisarAtrasosTests (7); QuemRespondeTests | atraso.test.tsx (2) | — |

Fonte: elaborado pelos autores (2026), com base no código no commit `9a4140e`.

Quadro 8.6 — Rastreabilidade dos testes: fluxos de atendimento (RF-501 a RF-506)

| RF | UC | Testes da API | Testes da interface (Vitest) | E2E (Playwright) |
|---|---|---|---|---|
| RF-501 | UC-203 | FluxoRoteamentoTests (3); FluxoDominioTests | fluxos.test.tsx | — |
| RF-502 | UC-203, UC-506 | NaoClassificadoTests (4); FluxoRoteamentoTests; AdminTests | fluxos.test.tsx | — |
| RF-503 | UC-506 | FluxoAdminTests (6); FluxoValidacaoDominioTests | fluxos.test.tsx | — |
| RF-504 | UC-507 | FluxoSimulacaoTests (5) | fluxos.test.tsx | — |
| RF-505 | UC-508 | FluxoAdminTests (6); FluxoDominioTests; FluxoSubirTests | — | — |
| RF-506 | UC-605 | FluxoPrazoTests (5); FluxoSubirTests (3) | — | — |

Fonte: elaborado pelos autores (2026), com base no código no commit `9a4140e`.

Quadro 8.7 — Rastreabilidade dos testes: conhecimento (RF-601 a RF-607)

| RF | UC | Testes da API | Testes da interface (Vitest) | E2E (Playwright) |
|---|---|---|---|---|
| RF-601 | UC-401 | ArtigoAdminTests (4); ArquivosDosArtigosTests | artigos.test.tsx | — |
| RF-602 | UC-402 | ArtigoDominioTests (2); ArtigoAdminTests (3) | artigos.test.tsx | — |
| RF-603 | UC-401 | ArtigoAdminTests (2); ArtigoDominioTests; VersaoCitadaTests | — | — |
| RF-604 | UC-404 | DocumentoTests (5); DocumentoDominioTests; ConversorDePdfTests; LeituraDePdfComOcrTests | documentos.test.tsx | — |
| RF-605 | UC-403, UC-607 | ValidadeConhecimentoTests (4); RenovarConhecimentoTests (2); BuscaValidadeTests (2) | validade.test.tsx | — |
| RF-606 | UC-607 | AvisarValidadeTests (8) | — | — |
| RF-607 | UC-310 | ArtigoDoChamadoTests (8) | — | — |

Fonte: elaborado pelos autores (2026), com base no código no commit `9a4140e`.

Quadro 8.8 — Rastreabilidade dos testes: cadastros (RF-701 a RF-705)

| RF | UC | Testes da API | Testes da interface (Vitest) | E2E (Playwright) |
|---|---|---|---|---|
| RF-701 | UC-501 | AdminTests (5); AtribuirTipoTests; PrimeiroAcessoTests (2) | usuarios.test.tsx | — |
| RF-702 | UC-503 | TiposDeUsuarioTests (5); FuncoesDoTipoTests (2); AutorizacaoPorFuncaoTests | tipos.test.tsx | — |
| RF-703 | UC-504 | AdminTests (5); CsvMatriculasTests (3) | — | — |
| RF-704 | UC-502 | AdminTests (5) | usuarios.test.tsx | — |
| RF-705 | UC-505 | AdminTests (4); SetorDominioTests; CursoDominioTests; CategoriaDominioTests; RespostaProntaDominioTests; CategoriasDescritasTests | — | — |

Fonte: elaborado pelos autores (2026), com base no código no commit `9a4140e`.

Quadro 8.9 — Rastreabilidade dos testes: indicadores e busca (RF-801 a RF-805)

| RF | UC | Testes da API | Testes da interface (Vitest) | E2E (Playwright) |
|---|---|---|---|---|
| RF-801 | UC-509 | IndicadoresTests (5); IndicadoresCalculoTests | resumo.test.tsx; indicadores.test.tsx | — |
| RF-802 | UC-509 | CalculoDetalheTests (5); IndicadoresDetalheTests; AtrasoDoChamadoTests (2) | prazos.test.tsx | — |
| RF-803 | UC-509 | IndicadoresCalculoTests (4); IndicadoresTests | classificacao.test.tsx (3) | — |
| RF-804 | UC-206, UC-301, UC-510 | BuscaDeChamadosTests (9) | filtros.test.tsx | — |
| RF-805 | UC-510 | ExportarChamadosTests (6); CsvDeChamadosTests; RateLimitTests | exportar.test.tsx | — |

Fonte: elaborado pelos autores (2026), com base no código no commit `9a4140e`.

## Casos de borda

O Quadro 8.10 reúne os casos de borda por dimensão: o que acontece no limite, na falha ou na concorrência, a regra do capítulo 2 que o rege e o teste que o prova. Todos os testes citados existem no commit `9a4140e` e passaram na execução do Quadro 9.1.

Quadro 8.10 — Casos de borda por dimensão

| Dimensão | Caso | Regra | Teste |
| --- | --- | --- | --- |
| Validação e limites | Anexo acima de 10 MB, quarto anexo ou tipo recusado: a resposta é recusada e nada é gravado | RF-206, RNF-11 | `AnexoConversaTests::Arquivo_acima_de_10_MB_413_sem_gravar`; `AnexoConversaTests::Quarto_anexo_400_sem_gravar`; `AnexoConversaTests::Tipo_recusado_415_sem_gravar` |
| Validação e limites | Resolver com texto vazio ou de 4001 caracteres | RF-408 | `ChamadoFluxoTests::Resolver_sem_texto_ou_4001_400` |
| Validação e limites | O semestre de uma regra de fluxo vai de 1 a 12 | RF-503 | `FluxoValidacaoDominioTests::Semestre_de_1_a_12` |
| Validação e limites | Mais mensagens ou exportações do que o limite por minuto: 429 | RNF-19 | `RateLimitTests::Onze_mensagens_em_60s_429`; `RateLimitTests::Seis_exportacoes_em_60s_429` |
| Falha parcial | Importação de CSV com uma linha inválida: nenhuma linha entra | RF-703 | `AdminTests::Linha_invalida_nada_entra`; `CsvMatriculasTests::Um_caso_por_motivo` |
| Falha parcial | O provedor de IA falha (erro, tempo esgotado, JSON inválido) ou o armazenamento de arquivos está fora: o assistente responde "não encontrei", sem inventar | RNF-22 | `ProvedorTests::Falhas_do_chat_viram_sem_base`; `BuscaTests::Embedding_da_consulta_falha_sem_base`; `AnexoConversaTests::Minio_fora_ao_ler_anexo_sem_base_sem_chamar_provedor` |
| Duplicatas | Pedir de novo a transferência ou o atendimento direto devolve o mesmo chamado | RF-307, RF-308 | `CliquesRepetidosTests::Transferir_de_novo_devolve_o_mesmo_chamado_200`; `CliquesRepetidosTests::Atendimento_direto_repetido_em_120_s_devolve_o_mesmo_200` |
| Duplicatas | Marcar um chamado como duplicado o fecha e o tira dos indicadores; o original tem de ser válido | RF-413 | `ExtrasTests::Duplicado_fecha_e_sai_dos_indicadores`; `ExtrasTests::Original_invalido_400` |
| Duplicatas | O mesmo CPF, e-mail e matrícula podem existir em duas instituições | RNF-21 | `IsolamentoTests::Mesmo_cpf_email_matricula_em_duas_instituicoes` |
| Autorização | Toda rota de administração responde 403 com o motivo, para quem não tem a função (50 rotas `/api/admin/*`) | RNF-13 | `RetratoTests::Admin_403_com_detail_em_toda_rota_admin` |
| Autorização | Cada rota libera só a sua função; sem cookie, toda rota privada responde 401 | RNF-05, RNF-16 | `AutorizacaoPorFuncaoTests::Cada_rota_libera_so_a_sua_funcao`; `SessaoTests::Sem_cookie_401_em_toda_rota_privada` |
| Autorização | O aluno não marca duplicado, e um chamado fechado não aceita a marcação | RF-413 | `ExtrasTests::Duplicado_por_aluno_403_e_em_fechado_409` |
| Autorização | Recurso de outra instituição responde 404 | RNF-21 | `IsolamentoTests::Recurso_de_outra_instituicao_404` |
| Concorrência | Duas alterações ao mesmo tempo no mesmo chamado: a segunda é recusada com 409 | RNF-20 | `VisibilidadeTests::Segunda_alteracao_simultanea_409`; `AgendadorConcorrenciaTests::Conflito_de_xmin_nao_muda_nada_e_nao_registra_erro` |
| Concorrência | Duas execuções do agendador não repetem o lembrete, a resolução nem o fechamento | RF-418 | `AgendadorConcorrenciaTests::Duas_execucoes_lembrete_um_lembrete`; `AgendadorConcorrenciaTests::Duas_execucoes_resolvido_um_fechamento` |
| Concorrência | Duas subidas simultâneas de etapa contam uma só | RF-411 | `FluxoPrazoTests::Duas_subidas_simultaneas_uma_so` |
| Ciclo de vida dos dados | O banco recusa alterar ou apagar mensagens, eventos, citações e versões | RNF-06 | `VisibilidadeTests::Trigger_recusa_update_e_delete`; `ProvedorTests::Trechos_e_versoes_append_only` |
| Ciclo de vida dos dados | Desativar o atendente devolve os chamados dele, e a sessão da conta desativada cai na requisição seguinte | RNF-14 | `AdminTests::Desativar_atendente_devolve_chamados`; `SessaoTests::Conta_desativada_401_na_proxima_requisicao` |
| Ciclo de vida dos dados | A sessão cai com 1 hora sem uso e 8 horas depois do login | RNF-17 | `SegundoFatorTests::Sessao_cai_com_1h_sem_uso`; `SegundoFatorTests::Sessao_em_uso_cai_8h_depois_do_login` |
| Ciclo de vida dos dados | O prazo de validade próprio da instituição só vale para o que nasce depois de ele ser definido | RF-605 | `PrazosPorInstituicaoTests::Validade_propria_so_no_que_nasce_depois` |
| Dependência externa | E-mail e push: o e-mail tenta de novo e desiste na 5ª tentativa; sem inscrição ou sem chaves de push, só o e-mail sai | RNF-09 | `EmailAnexoTests::Retry_2_a_n_e_desiste_em_5`; `PushAvisosTests::Sem_subscricao_ou_sem_chaves_so_email` |
| Dependência externa | Provedor de IA simulado: o corpo que o produto enviaria ao provedor é conferido no teste, sem chamar nenhum provedor; por exemplo, o nome original do anexo não vai | RNF-18 | `LlmRequisicaoTests::Nome_original_do_anexo_nao_vai_ao_provedor`; `CorpoParaProvedorTests` (retrato `provedor.txt`) |
| Dependência externa | Provedor de IA real: só o comando manual `ia provar-google` (29/11/2026, AD-091 a AD-093); o ensaio de ponta a ponta com a chave real da OpenAI está planejado, sem registro de conclusão | RNF-22 | Sem teste automatizado: comando manual (Quadro 8.1) |
| Transições de estado | Cada transição do chamado (F1 a F13) tem origem, destino e evento como no Quadro 2.6 | Quadro 2.6 | `ChamadoDominioTests::Cada_transicao_como_a_base` |
| Transições de estado | Cancelar vale nos três estados em que é permitido; rejeitar a resolução só até 7 dias | RF-409, RF-408 | `ChamadoFluxoTests::Cancelar_nos_3_estados`; `ChamadoFluxoTests::Rejeitar_ate_7_dias` |
| Transições de estado | Um artigo só muda de estado pelas transições previstas | RF-602 | `ArtigoDominioTests::Cada_transicao_como_a_base` |

Fonte: elaborado pelos autores (2026), com base nas evidências do capítulo 2 e no código no commit `9a4140e`.

## Controles do build e da arquitetura

Além dos testes de funcionalidade, o produto tem controles que quebram o build ou a suíte quando uma regra de estrutura é violada. O Quadro 8.11 os lista.

Quadro 8.11 — Controles do build e da arquitetura

| Controle | Onde | O que garante | Prova |
| --- | --- | --- | --- |
| Limite de complexidade ciclomática 10 (CA1502, AD-018) | `.editorconfig` (`dotnet_diagnostic.CA1502.severity = warning`), `WarningsAsErrors` do `Esclari.Api.csproj` (`CA1502;MSG0005`) e `CodeMetricsConfig.txt` (`CA1502(Method): 10`) | Um método da API acima de 10 quebra o build | `ArquiteturaTests::Barreira_de_complexidade_configurada`; `dotnet build Esclari.slnx -v q -nologo` com 0 avisos e 0 erros em 09/12/2026 (Quadro 9.1) |
| Regras de arquitetura da API | `Esclari.Api.Tests/ArquiteturaTests.cs` (82 testes) | Toda entidade tem instituição e filtro (`Toda_entidade_tem_instituicao_e_filtro`); um arquivo por caso de uso (`Um_arquivo_por_caso_de_uso`); fatias planas e sem referência cruzada (`Fatias_planas`, `Referencias_entre_fatias`); autorização só pela política (`Autorizacao_so_pela_politica`); relógio só pelo `TimeProvider` (`Relogio_so_pelo_TimeProvider`); domínio sem ASP.NET (`Dominio_sem_AspNetCore_Mediator_nem_fatias`); entidades sem *setter* público (`Entidade_sem_setter_publico`); arquivos de até 150 linhas (`Arquivo_ate_150_linhas`); modelo sem migração pendente (`Modelo_sem_mudanca_pendente`) | Os próprios testes, na suíte da API |
| Retratos da API | `RetratoTests` e os testes que leem `Esclari.Api.Tests/Retratos/` | Congelam o contrato: `rotas.txt` (132 rotas, 2 delas de reserva e 16 anônimas), `erros.txt` (corpos de erro), `sucessos.txt` (corpos de sucesso), `gravacoes.txt` (o que o chamado grava em cada ação), `importacao.txt` (erros da importação do CSV), `instituicao-publica.txt` (a resposta pública da instituição), `provedor.txt` (o corpo enviado ao provedor de IA, com e sem anexo) e `servicos.txt` (os serviços registrados na injeção de dependência) | `RetratoTests::Tabela_de_rotas_sem_regras_e_com_as_rotas_do_plano`, `Corpos_de_erro_iguais_aos_da_base`, `Corpos_de_sucesso_iguais_aos_da_base`, `Gravacoes_do_chamado_iguais_as_da_base`, `Erros_da_importacao_iguais_aos_da_base`; `InstituicaoPublicaTests`; `CorpoParaProvedorTests`; `ServicosTests` |
| Nome do produto | `NomeDoProdutoTests` | Nenhum arquivo rastreado cita o nome antigo fora do histórico | `NomeDoProdutoTests::Nenhum_arquivo_rastreado_cita_One_fora_do_historico` |
| Estrutura da interface | `web/src/test/estrutura.test.ts` | A interface segue a organização em fatias e a administração fica em subpastas | `estrutura.test.ts::"estrutura em fatias"`; `estrutura.test.ts::"administracao em subpastas"` |

Fonte: elaborado pelos autores (2026), com base no código no commit `9a4140e`.

O limite de complexidade 10 (CA1502) é o único portão de qualidade ativo no build. As ferramentas `crapper` (limite de CRAP) e `dryer` (código duplicado), que verificavam a interface, saíram do projeto em 30/11/2026 (AD-096), e o `mutator` (teste de mutação) está suspenso por decisão do dono desde 02/11/2026 (AD-025). O texto das regras não é citado aqui: quem quiser conferir o que cada teste de arquitetura exige o encontra no próprio `ArquiteturaTests.cs`.

## Como executar

Os comandos abaixo são os do `AGENTS.md` e do `README.md` do repositório do código, e rodam a partir da pasta dele:

```bash
docker compose up -d postgres mailpit minio
dotnet build Esclari.slnx -v q -nologo
dotnet test Esclari.Api.Tests --no-build -v q --nologo
npm --prefix web ci
npm --prefix web test
npm --prefix web run coverage
docker compose up -d --build
npm --prefix web run e2e:preparar
npm --prefix web run e2e
```

Duas ressalvas. A suíte da API cria bancos `esclari_teste_*` no Postgres do compose, usa um bucket próprio no MinIO e deixa os e-mails de teste na caixa do Mailpit; ela não apaga nada que seja do ambiente de desenvolvimento. E o e2e e o build com Docker (`docker compose up -d --build`) recompilam e substituem o contêiner da API que estiver rodando na máquina.

## Limitações

- Os testes da API e da interface usam provedor de IA simulado, e por isso não medem a qualidade das respostas de um provedor real. O `ROADMAP.md` registra isso como o maior risco técnico que sobrou: "os testes não medem isso".
- O e2e roda só no Chromium (`web/playwright.config.ts`). Safari, Firefox, um aparelho físico (o toque é a emulação do Chromium) e um leitor de tela real aparecem como "não verificado" nas verificações independentes de `estrutura-visual` (05/11/2026) e de `editor-de-fluxos-minimalista` (07/12/2026).
- A conformidade completa com a WCAG 2.2 AA exige teste manual com tecnologia assistiva, que as verificações automáticas não cobrem.
- Não há teste de carga nem de desempenho: as mudanças que tratam do tema o deixam fora do escopo (`tipos-de-usuario` e `cliques-repetidos`).

## Testes planejados

O Quadro 8.12 lista o que está planejado e ainda não tem registro de conclusão. A data é a da fonte; o estado "sem registro" quer dizer que nenhum commit até `9a4140e`, mudança arquivada ou decisão registra a conclusão.

Quadro 8.12 — Testes planejados

| Item | Estado | Fonte e data |
| --- | --- | --- |
| Ensaio de ponta a ponta com a chave real da OpenAI: chat, busca vetorial, indexação pelo agendador e o assistente respondendo no contêiner | Planejado; sem registro | `ROADMAP.md`, Etapa 5, de 18/11/2026 |
| Medir com a OpenAI de verdade a taxa de respostas que caem em "não encontrei" e rodar `avaliar-busca` com perguntas reais; se passar de 1 em cada 3, ajustar o prompt ou a base | Planejado; sem registro de medição. O indicador por instituição (taxa de "não encontrei", no console da plataforma) existe desde 18/11/2026 (AD-073); a medição com provedor real não tem registro | `ROADMAP.md`, Etapa 5, de 18/11/2026; AD-073 |
| Reexecutar o e2e inteiro, com os specs `*-real.spec.ts`, e fechar as seis falhas que já existiam antes de 09/12/2026 | Planejado; sem data | Capítulo 9, Quadro 9.1, e `e2e-final.md` da mudança `dashboard-de-indicadores` |
| Acessibilidade conferida por pessoa com leitor de tela, Safari, Firefox e aparelho físico | Planejado; sem registro | Verificações de `estrutura-visual` (05/11/2026) e `editor-de-fluxos-minimalista` (07/12/2026) |

Fonte: elaborado pelos autores (2026), com base no `ROADMAP.md`, em `openspec/decisoes.md` e nas verificações do repositório do código. O `ROADMAP.md` tem o estado de 18/11/2026: o último commit que mexeu nas pendências é desse dia, e os de 29/11 e 30/11 só trocaram caminhos de `.specs` por OpenSpec e retiraram as ferramentas `crapper` e `dryer`.

Casos de teste complementares da interface e das funcionalidades da API, além dos citados neste capítulo: [a preencher pelo grupo].

## Testes do protótipo (histórico)

Antes do produto, o protótipo visual, em `src/prototipo/`, tinha as suítes abaixo. Elas continuam no repositório e foram executadas em 16/10 e 20/10/2026 (capítulo 9, "Histórico do protótipo"). Os identificadores de requisito do Quadro 8.14 são os da especificação da época do protótipo: a numeração mudou no capítulo 2, e a rastreabilidade atual é a dos Quadros 8.2 a 8.9.

Os testes do protótipo não instalam dependências: usam só a biblioteca padrão do Node e o Google Chrome já instalado. Cada resultado era classificado por nível de evidência, como no relatório de homologação do protótipo: testado automaticamente, testado manualmente (pelo Chrome DevTools Protocol, o CDP), verificado por inspeção e não verificado.

Quadro 8.13 — Tipos de teste do protótipo

| Tipo | Comando | O que verifica |
| --- | --- | --- |
| Unitário e integração (protótipo) | `node tests/run-headless.mjs` | Os módulos `storage`, `dom`, `nav-config`, `state`, `router`, `knowledge-service`, `conversation-service`, `routing-service` e `ticket-service`, e a jornada de integração completa (10 passos) com cenários negativos. A suíte roda no Chrome sem interface (headless). |
| Smoke de navegação (protótipo) | `node tests/smoke-app.mjs` | Se todas as telas abrem e se as regras de acesso por perfil funcionam. |
| Erros de console (protótipo) | `node tests/console-check.mjs` | Se as rotas principais abrem sem erros de JavaScript. |
| Acessibilidade estrutural (protótipo) | `node tests/a11y-check.mjs` | Idioma da página, texto alternativo, rótulos de formulário, nomes de botões, regiões da página e título `h1`. |
| Ponta a ponta por CDP (protótipo) | `node tests/e2e.mjs` | A interface conduzida por cliques reais no Chrome: login, assistente, Sim/Não, criação de chamado, atendimento, resolução, confirmação, histórico, indicadores, troca de tema e bloqueio 403. |
| Regressão do defeito D1 (protótipo) | `node tests/reclassificar-closed.mjs` | Que um chamado fechado não pode ser reclassificado (defeito D1, ver capítulo de registro de testes). |

Fonte: elaborado pelos autores (2026), com base no README do protótipo e no relatório de homologação.

Quadro 8.14 — Áreas do protótipo, requisitos e testes

| Área | Requisitos | Testes |
| --- | --- | --- |
| Assistente | RF-201, RF-202, RF-207, RF-204, RF-208, RF-209 e RF-307 | Unitários (`knowledge-service`, `conversation-service`) e ponta a ponta |
| Conversa vira chamado | RF-301, RF-305 e RF-306 | Unitários (`ticket-service`), integração e ponta a ponta |
| Classificação e roteamento | RF-403, RF-501, RF-412 | Unitários (`routing-service`), ponta a ponta e teste manual por CDP (RF-412) |
| Ciclo de vida do chamado | RF-401, RF-402 | Unitários (`ticket-service`), integração, ponta a ponta e regressão D1 |
| Atendimento | RF-405, RF-410 | Unitários (`ticket-service`) e ponta a ponta |
| Histórico | RF-417 | Integração e ponta a ponta |
| Base de conhecimento | RF-601, RF-602 e RF-603 | Unitários (CRUD de artigos) e smoke |
| Indicadores | RF-801 (parcial) | Smoke e conferência manual dos cálculos |
| Acesso por perfil | RNF-13 | Unitários (`router`, `state`), integração, smoke e ponta a ponta |

Fonte: elaborado pelos autores (2026), com base no README do protótipo e no relatório de homologação.

Limites da cobertura do protótipo, segundo o relatório de homologação:

- RF-307 (no máximo um chamado por conversa) e RF-406 (mensagens não podem ser editadas nem excluídas) foram só verificados por inspeção do código.
- RF-416 (e-mail ao aluno) não foi implementado, porque o protótipo não tem back-end.
- No protótipo, o RF-502 (exatamente um setor de triagem), o RF-404 (assumir chamado de outro atendente) e o RF-407 (anexos) não aparecem como testados no relatório de homologação. No produto, o chamado sem regra segue o fluxo geral, e não há setor de triagem fixo (RF-502, Quadro 8.6).
- RF-801 tem só parte dos indicadores implementada, com definições simplificadas.
- O cadastro de usuários, cursos, setores, categorias e regras é só de leitura no protótipo.

Os testes do protótipo rodam a partir da pasta `src/prototipo/`, com o servidor estático ativo na porta 4178:

```powershell
node tests/static-server.mjs 4178   # em um terminal separado
node tests/run-headless.mjs         # unitários + integração
node tests/smoke-app.mjs            # smoke de navegação
node tests/console-check.mjs        # erros de console
node tests/a11y-check.mjs           # acessibilidade estrutural
node tests/e2e.mjs                  # ponta a ponta por CDP; rode isolado
```

A suíte ponta a ponta do protótipo deve rodar sozinha. Execuções sobrepostas podem deixar processos do Chrome abertos e travar a sessão de depuração.
