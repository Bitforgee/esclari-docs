# Registro de testes de software

Este capítulo registra os resultados dos testes descritos no plano de testes de software (capítulo 8), para o produto, no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari). A seção "Execução de 09/12/2026" traz o que foi executado para este capítulo, no commit `9a4140e`. A seção "Defeitos registrados nas verificações" traz os defeitos que as verificações independentes das últimas mudanças encontraram.

## Execução de 09/12/2026

Em 09/12/2026, a árvore do repositório do código estava limpa e no commit `9a4140e`. Foram executados o build e as suítes de unidade e de integração da API e da interface, com o SDK do .NET 10.0.404, o Node v24.21.0, o npm 11.19.0 e o Postgres, o MinIO e o Mailpit do `docker compose`, que já estavam no ar. Depois das suítes, o commit continuava o mesmo, e a única diferença na árvore do código era uma pasta de planejamento nova em `openspec/changes/`, que não vem desta execução. O Quadro 9.1 mostra os resultados.

Quadro 9.1 — Resultados das suítes do produto

| Suíte | Comando | Situação | Resultado | Código de saída |
| --- | --- | --- | --- | --- |
| Build da solução | `dotnet build Esclari.slnx -v q -nologo` | Executada em 09/12/2026, commit `9a4140e` | 0 avisos, 0 erros (build incremental, 0,75 s) | 0 |
| Testes da API | `dotnet test Esclari.Api.Tests --no-build -v q --nologo` | Executada em 09/12/2026, commit `9a4140e` | 1756 aprovados, 0 falhas, 0 ignorados, total 1756, em 4 min 10 s | 0 |
| Testes da interface (Vitest) | `npm --prefix web test` | Executada em 09/12/2026, commit `9a4140e` | 161 arquivos aprovados (161), 1546 testes aprovados (1546), em 85 s | 0 |
| Ponta a ponta (Playwright) | `cd web && npx playwright test $(ls e2e/*.spec.ts \| grep -v -- -real) --workers=4` | Última execução registrada, não reexecutada: 09/12/2026, commit `f4ae30f` | 381 aprovados, 6 com falha, em 1,6 min | Não registrado |
| Prova real do provedor Google | `ia provar-google` (comando manual da CLI) | Última execução registrada, não reexecutada: 29/11/2026 (AD-091 a AD-093) | 4 linhas "ok" | 0 |

Fonte: elaborado pelos autores (2026), com base na execução de 09/12/2026 (registro do apply da mudança `docs-funcionalidades-e-testes`) e nos registros do e2e (relatório `e2e-final.md` da mudança `dashboard-de-indicadores`) e da prova do Google (`openspec/decisoes.md` do código).

O e2e não foi reexecutado para este capítulo. A linha dele no Quadro 9.1 é a última execução da suíte inteira que o repositório registra, feita ao fim da mudança `dashboard-de-indicadores`, no commit `f4ae30f`, depois de reconstruir o contêiner da API. Essa rodada excluiu os specs `*-real.spec.ts`, que usam a API de verdade. As seis falhas são as mesmas que já existiam antes da mudança (`anexos.spec.ts:64` e `:128`, `identidade.spec.ts:965` e `ux.spec.ts:975`, `:1067` e `:1202`), e nenhum teste que passava antes passou a falhar. A execução parcial mais recente com os specs `*-real` é de 07/12/2026, na mudança `editor-de-fluxos-minimalista`: 28 cenários do editor de fluxos e mais 9 de `fluxos.spec` e `fluxos-real` aprovados. A prova real do Google também não foi reexecutada; ela nunca roda em teste automatizado, porque fala com o provedor de verdade.

Os números do Quadro 9.1 batem com os que quem construiu a última mudança registrou no mesmo dia: 1756 testes da API e 161 arquivos e 1546 testes da interface, todos aprovados. A execução desta seção os reproduziu em outro momento, sem alterar nenhum arquivo do código, e não imprimiu nem registrou dado pessoal.

## Defeitos registrados nas verificações

Cada mudança do código passa por uma verificação independente, feita por um revisor que não escreveu o código. O revisor injeta falhas de propósito, uma por vez, e confere se algum teste as pega. Os achados mais graves do revisor (nível CRITICAL ou WARNING) têm causa no produto ou na prova que o cobre. O Quadro 9.2 reúne os que foram registrados nas quatro mudanças do código arquivadas desde 06/12/2026: `ajustes-da-categoria-confirmada`, `categoria-descrita-e-confirmada`, `editor-de-fluxos-minimalista` (as quatro passadas, da terceira à sexta, das seis que a mudança teve) e `dashboard-de-indicadores`. Os achados só de redação da proposta ou da especificação, e o desvio de processo da `categoria-descrita-e-confirmada` (a tarefa citava uma ferramenta de navegador que não existia na sessão), não são defeitos do produto e ficam fora do quadro. Os identificadores são os do `verification.md` de cada mudança.

Quadro 9.2 — Defeitos registrados nas verificações independentes (desde 06/12/2026)

| ID | Mudança e passada | Onde | O que acontecia | Estado |
| --- | --- | --- | --- | --- |
| W-1 | `ajustes-da-categoria-confirmada`, 1ª verificação | `Assistente.cs:57` e `:81` | A regra de que uma resposta recusada na conferência (`sem_base`) continua gravando a sugestão de categoria e as alternativas não tinha teste: trocar `motivoDoProvedor` por `motivo` fazia as duas se perderem, e os 1723 testes da época continuavam aprovados | Corrigido em `a2480b8`, com dois casos novos que derrubam a troca; fechado na reverificação, com 1725 aprovados |
| W-B | `editor-de-fluxos-minimalista`, 3ª passada | `EdicaoDoFluxo.tsx:121` | Uma edição feita enquanto "Salvar rascunho" estava em andamento era marcada como salva: a tela dizia "Rascunho salvo" e "Testar" enviava o rascunho sem a edição. A causa é anterior à mudança | Corrigido em `c6f5a02`, com o teste de `paginaDoFluxo.test.tsx:308`; resolvido na 4ª passada |
| W-C | `editor-de-fluxos-minimalista`, 4ª passada | `BarraDoEditor.tsx:47-50` | Nenhum teste conferia que sair do editor desfaz o espaço reservado para o rodapé fixo; sem essa limpeza, as telas seguintes herdariam o espaço, e a suíte continuava verde. O código estava correto | Teste incluído em `8436c05` (`editor-fluxo-celular.spec.ts:161`); resolvido na 5ª passada |
| W-D | `editor-de-fluxos-minimalista`, 5ª passada | `EdicaoDoFluxo.tsx:133-138` | Depois de publicar ou descartar e escolher "Continuar editando", a tela dizia "Rascunho salvo" sem haver rascunho, e "Testar" pedia a versão do rascunho. Defeito criado pelas correções da passada anterior | Corrigido em `c52767d`, com o teste de `paginaDoFluxo.test.tsx:344-397`; resolvido na 6ª passada |
| W-E | `editor-de-fluxos-minimalista`, 5ª passada | `ListaDeCaminhos.tsx:62` e `BarraDoEditor.tsx:41-52` | Com o teclado, em janelas abaixo de 768 px, o foco em "Adicionar caminho" ficava atrás do rodapé fixo, e o botão descia mais a cada caminho adicionado | Corrigido em `c52767d`, com o e2e de `editor-fluxo.spec.ts:232`; resolvido na 6ª passada |
| D1 | `dashboard-de-indicadores`, rodada 1 | `Figura.tsx:36-39` | Nos gráficos com eixo, o mouse e o toque liam o ponto errado nos primeiros pontos (o dia 01/11 mostrava o valor de 02/11), porque a posição era medida na caixa do grupo, maior que a área de desenho. O teste fixava a caixa do grupo e não percebia a diferença. Bloqueava a tarefa 5.1 | Corrigido em `f4ae30f`, com teste em `series.test.tsx` e medição no navegador; conferido na rodada 2 |
| D2 | `dashboard-de-indicadores`, rodada 1 | `Indicadores.tsx:137` | Na aba Assistente, com setor escolhido e sem atendimentos, a tela dizia "Sem atendimentos neste período", o que não é verdade, porque a API não mede conversas por setor | Corrigido em `f4ae30f`, com teste em `estados.test.tsx`; conferido na rodada 2 |
| D3 | `dashboard-de-indicadores`, rodadas 1 e 2 | `Acesso.tsx:402` | Dois cenários da tela de entrada do gestor (verificação em duas etapas e senha temporária) não tinham teste na interface. Sem defeito de código: lacuna de prova | Parcial, sem bloquear: o cenário das duas etapas ganhou teste na rodada 2, e o da senha temporária, em `f4d627a`; segundo quem construiu, esse teste não distingue a falha injetada pelo revisor |
| D4 | `dashboard-de-indicadores`, rodada 1 | `NumerosChave.tsx:47,52` | Os cartões "Conversas" e "Chamados resolvidos" ficavam sem a nota curta quando faltava o período anterior | Corrigido em `f4ae30f`, com testes em `resumo.test.tsx` e `textos.test.tsx`; conferido na rodada 2 |
| D7 | `dashboard-de-indicadores`, rodada 1 | `guidelines.spec.ts:176-190` e `identidade.spec.ts:741` | Dois limites de e2e ficaram mais frouxos ao seguir o layout novo | Um voltou ao valor original de 16 px na rodada 2; o de `identidade.spec.ts:741` foi aceito pelo revisor, que não achou o requisito de a variação ficar ao lado do número |

Fonte: elaborado pelos autores (2026), com base no `verification.md` de cada mudança, no repositório do código.

Todos os defeitos do Quadro 9.2 foram achados antes de a mudança de origem ser arquivada, com exceção do W-B, que já existia antes da mudança. Três dos dez (W-1, W-C e D3) são lacunas de prova, e não de código: o código estava certo, e nenhum teste falhava quando a falha era injetada. O D7 também é de teste: dois limites do e2e ficaram mais frouxos. O quadro mostra que a suíte verde sozinha esconde problemas que a injeção de falhas acha.

## Relatório de testes de software

**Pontos fortes.** Todas as suítes automatizadas executadas em 09/12/2026 passaram, sem falhas e sem testes ignorados: 1756 testes da API e 1546 testes da interface (Quadro 9.1). Os retratos que o `RetratoTests` compara (as 132 rotas, os corpos de erro e de sucesso, as gravações dos chamados e a importação) congelam o contrato da API, e uma mudança acidental nele derruba o teste. O limite de complexidade 10 do build (CA1502) é um portão ativo: o teste `Barreira_de_complexidade_configurada` falha se a regra sair da configuração. Os 63 requisitos funcionais têm ao menos um teste automatizado citado (520 testes citados, conferidos por nome no commit `9a4140e`, segundo a rastreabilidade do capítulo 8). As verificações independentes injetaram falhas, uma por vez: por exemplo, 44 falhas em cinco áreas na `categoria-descrita-e-confirmada` (todas pegas) e na primeira verificação da `ajustes-da-categoria-confirmada`, 9 de 11 foram pegas pelo teste esperado, 1 pelo build, e a que escapou deu origem ao W-1 (Quadro 9.2), corrigido depois.

**Fragilidades e pendências.**

- **Ponta a ponta.** O e2e não foi reexecutado para este capítulo; a última rodada inteira (09/12/2026) tinha 6 cenários com falha que já existiam antes da mudança, e deixou de fora os specs que usam a API de verdade (`*-real.spec.ts`).
- **Provedor de IA.** Os testes automatizados usam um provedor de IA simulado. A chamada real foi provada para o Google (comando manual de 29/11/2026, AD-091 a AD-093) e, para a OpenAI, uma vez, com imagem e PDF (04/11/2026, resposta 200, segundo o `ROADMAP.md`). O ensaio de ponta a ponta com a chave real da OpenAI e a medição da taxa de "não encontrei" com provedor real não têm registro de conclusão no repositório (Quadro 7.2).
- **Acessibilidade e navegadores.** A conformidade com a WCAG 2.2 AA com leitor de tela, o Safari, o Firefox e o aparelho físico aparecem como "não verificado" nas verificações de `estrutura-visual` (05/11/2026) e `editor-de-fluxos-minimalista` (07/12/2026); o e2e roda só no Chromium (`web/playwright.config.ts`).
- **Lacunas de prova.** O Quadro 9.2 mostra que um teste verde não basta: o D3 segue parcial, e o teste da senha temporária do gestor não distingue a falha que o revisor injetou.
- **Rastreabilidade.** Em quatro citações do capítulo 2 (RF-801 a RF-803), os nomes dos testes mudaram em 09/12/2026, dois dias depois do commit fixado pelo capítulo 2 (`39b9d70`, de 07/12), com o redesenho do painel de indicadores; a rastreabilidade do capítulo 8 usa os nomes atuais.

Registro de evidência em vídeo de cada caso de teste: [a preencher pelo grupo].

Ações do grupo para corrigir as fragilidades: [a preencher pelo grupo].
