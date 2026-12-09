# Design

## Context

Motivação e recorte: ver `proposal.md`. Este design fixa a fonte, o que se executa e o que não se executa, o formato das tabelas de rastreabilidade, a conferência mecânica delas, a regra para as lacunas e as correções à proposta. Conferido em 09/12/2026.

**Fonte.** Repositório do produto `Bitforgee/Esclari`, clonado em `D:\Repos\esclari`, na `main` em `3965705` (09/12/2026), com a árvore limpa (`git status --short` vazio). O capítulo 02 deu "Desenvolvido" aos 63 RF com base no commit `39b9d70`, 21 commits antes (`git rev-list --count 39b9d70..HEAD`). Os últimos commits são só de `openspec/` (a change `marca-univag-na-producao`, em andamento), mas o repositório continua recebendo commits; a tarefa 1.2 fixa o commit de novo na hora do apply.

**O que já existe e este design reaproveita.**

- `openspec/changes/archive/2026-12-09-docs-requisitos-e-regras/evidencias.md` mapeia os 63 RF, os 22 RNF e as 68 regras de negócio para arquivo de implementação e teste (`Arquivo.cs::Método`, `arquivo.test.tsx::"nome"`, `e2e/arquivo.spec.ts::"nome"`), com 635 testes citados por nome; em 09/12 um script conferiu que todos os nomes existiam em `39b9d70`. Aqueles testes foram **lidos, e não executados**: a máquina não tinha Postgres, MinIO nem Mailpit. Hoje o compose está no ar (`esclari-postgres-1`, `esclari-minio-1` e `esclari-mailpit-1` saudáveis).
- `Esclari.Api.Tests/Retratos/rotas.txt` tem 132 linhas, e `RetratoTests` afirma `Assert.Equal(132, viva.Count)`: 130 rotas da aplicação e 2 de reserva (`/api/{**resto}` e `{*path:nonfile}`). `Admin_403_com_detail_em_toda_rota_admin` percorre 50 rotas `/api/admin/*`.
- `web/src/App.tsx` define as telas (rotas do `react-router`); `web/e2e/` tem os testes de Playwright, e `web/scripts/preparar-e2e.mjs` cria as instituições `demo` e `e2e` com um administrador fictício.
- O último registro de e2e e de suítes completas está nos `verification.md` das changes arquivadas do código. O de 07/12 (`editor-de-fluxos-minimalista`, sexta passada) registra .NET 1739 de 1739 e Vitest 1441 de 1441, mais 28 cenários do editor de fluxos no e2e.

**Estado atual dos capítulos.** Os três descrevem o protótipo: o 07 lista 16 funcionalidades simuladas; o 08 tem quadros de testes do protótipo e remete os casos do produto a "[a preencher pelo grupo]"; o 09 registra as execuções de 16/10 e 20/10, o esqueleto de API (CT-01 a CT-04) e o defeito D1 do protótipo. As linhas com o nome antigo do produto levam `<!-- nome-antigo: histórico -->`; o check (b) falha sem a marca.

**Correções à proposta.** A leitura do código e do histórico posterior a 18/11 desmentiu ou precisou pontos da proposta, que foi ajustada nos mesmos pontos:

| A proposta dizia | O que o repositório mostra | Evidência |
|---|---|---|
| "cerca de 130 rotas" | 132 rotas registradas: 130 da aplicação e 2 de reserva | `RetratoTests.cs`: `Assert.Equal(132, viva.Count)` e a lista dos dois fallbacks |
| Lacunas "tiradas do ROADMAP": ensaio com a chave real, carga da UNIVAG, hospedagem | O `ROADMAP.md` parou em 18/11. Depois dele vieram 166 commits e 29 changes arquivadas, e nenhum commit ou AD que li registra a **conclusão** do ensaio com a OpenAI, da medição da taxa de "não encontrei" com provedor real ou da carga da UNIVAG (uma das expressões "ensaio", "carga" ou "não encontrei" aparece em arquivos de 13 dessas changes, quase sempre em outro sentido; a tarefa 5.2 lê cada ocorrência). O indicador da taxa de "não encontrei" existe desde 18/11 (AD-073, saúde por instituição), mas medir com provedor real continua sem registro. Em contrapartida, a `marca-univag-na-producao` (09/12, em andamento) trata a UNIVAG como já em produção, com o domínio `esclari.com.br` (`3965705`), e a prova real do Google foi rodada à mão em 29/11 (AD-091 a AD-093). Hospedagem não é mais lacuna "aberta" sem ressalva; as outras duas não têm registro de conclusão | `git log --since=2026-11-18`; `ls openspec/changes/archive`; `openspec/decisoes.md`; `ROADMAP.md` linhas 379 a 391 |
| "limites de qualidade no build (CA1502, complexidade)" | Só o CA1502 é portão ativo (`.editorconfig` e `WarningsAsErrors` no `.csproj`; testado em `ArquiteturaTests.Barreira_de_complexidade_configurada`). `crapper` e `dryer` saíram do projeto (AD-096) e o `mutator` está suspenso (AD-025) | `openspec/decisoes.md`, AD-018, AD-025 e AD-096 |
| "Rastreabilidade por amostragem de grupos de teste" | O `evidencias.md` já liga os 63 RF a testes por nome, e um script confere a existência de cada um. Cobertura total custa o mesmo que a amostra (D4) | `evidencias.md`, seção 1 e seção 8 |
| "Nova execução da suíte do repositório do código" | A suíte .NET e a Vitest rodam sem alterar o repositório. O e2e pede `docker compose up -d --build`, que recompila o contêiner da API em uso e lê o `.env` com a chave real da IA, e os `*-real.spec.ts` usam a API de verdade. O e2e entra como "última execução registrada" (D3) | `AGENTS.md` do código, tabela de comandos; `web/playwright.config.ts` |
| "as 4 passadas da `editor-de-fluxos-minimalista`" | Confere: o `verification.md` tem quatro passadas, da terceira à sexta. As duas primeiras não estão no arquivo | `grep -n '^# Verificação' verification.md` |

## Goals / Non-Goals

**Goals:**

- Os três capítulos descrevem o produto, e não o protótipo, com cada número ligado a um comando, uma data e um commit.
- Todo RF dos 63 aparece nas tabelas de rastreabilidade com os testes que o exercitam, e todo teste citado existe no commit fixado.
- Todo caminho de tela e toda rota da API citados no capítulo 07 existem no código, conferidos por script.
- O que não foi feito (ensaio com IA real, e2e novo, carga da UNIVAG) aparece como pendência com a fonte e a data, nunca como feito.
- O cap. 09 diz a verdade sobre a execução: se algo falhar, a falha entra como falha.

**Non-Goals:**

- Mudar o código, o banco, o capítulo 02 ou o status "Desenvolvido" dos RF. Teste ausente, renomeado ou com falha é reportado no registro do apply e no cap. 09, e não corrigido aqui.
- Escrever teste novo, corrigir defeito do produto ou rodar `npm ci`, `docker compose up --build` ou qualquer comando que use a chave real da IA.
- Reescrever os capítulos 04, 06 (`docs-interface-e-template`) e 03, 12, 13, o anexo "além do MVP" e os dois README (`docs-fechamento`). O parágrafo da linha 47 do capítulo 02 ("Até que os capítulos ... sejam reescritos") também fica para `docs-fechamento`, como ficou nas changes anteriores (o capítulo 05 continua listado ali depois de reescrito).
- Documentar o Moodle, o MCP, o console do operador e a aparência por instituição: são "além do MVP" (Quadro 1.3) e vão para o anexo da `docs-fechamento`. O capítulo 07 só remete a ele.
- Diagramas novos.

## Decisions

### D1. Fonte fixada, em dois níveis

O commit do apply é o `HEAD` de `D:\Repos\esclari` na hora da tarefa 1.2, registrado em `registro-do-apply.md` com a data, a árvore (`git status --short`) e a distância até `39b9d70`. Todo número, todo teste citado e toda rota dos capítulos vêm desse commit. Os arquivos de teste e de rota alterados desde `39b9d70` (`git diff --stat 39b9d70 <commit> -- Esclari.Api.Tests web/src web/e2e`) são listados no registro: eles mostram onde o capítulo 02 pode ter ficado para trás, e a conferência da D4 diz se algum teste citado sumiu ou mudou de nome.

**Alternativa recusada: citar `39b9d70`.** O capítulo 09 registraria uma execução em um commit que não é o que o produto tem hoje. **Alternativa recusada: ler o código "ao vivo" sem fixar.** Os números dos capítulos não seriam reproduzíveis.

### D2. Estrutura dos três capítulos

| Capítulo | Seções | Quadros |
|---|---|---|
| 07 | Funcionalidades do MVP (por perfil e UC); Fora do MVP (remissão ao anexo); Lacunas e pendências; Instruções de acesso; Protótipo (histórico, curto); Código do produto; Repositório | 7.1 funcionalidade × perfil × UC × RF × tela × rota; 7.2 lacunas |
| 08 | Estratégia e níveis de evidência; Frentes de teste; Rastreabilidade (RF × grupos de teste, uma tabela por grupo de RF); Casos de borda por dimensão; Controles do build e da arquitetura; Testes planejados; Como executar; Limitações; Testes do protótipo (histórico) | 8.1 frentes e comandos; 8.2 a 8.9 rastreabilidade (acesso 4, assistente 9, abertura do chamado 8, atendimento 19, fluxos 6, conhecimento 7, cadastros 5, indicadores 5 = 63 RF); 8.10 casos de borda; 8.11 controles do build |
| 09 | Execução de DD/MM/2026 (commit, comandos, resultado); e2e (última execução registrada); Defeitos registrados nas verificações; Relatório de testes; Histórico do protótipo | 9.1 execução; 9.2 defeitos; Quadros históricos renumerados a seguir |

Os números exatos dos quadros podem mudar no apply; a regra é que todo "Quadro N.M" citado no texto tem a definição `Quadro N.M — título` no mesmo capítulo, e toda tabela fecha com "Fonte: elaborado pelos autores (2026)." como nos capítulos já reescritos. Tabela grande (rastreabilidade) divide por grupo de RF para caber na página.

**Níveis de evidência.** Os quatro do capítulo atual ("testado automaticamente", "testado manualmente", "verificado por inspeção", "não verificado") continuam, com uma distinção nova no primeiro: **provedor de IA simulado** (todos os testes automatizados, por regra do `AGENTS.md`: "nunca chame a API real de IA") versus **provedor real** (só o comando manual `ia provar-google`, registrado em 29/11, AD-091 a AD-093). O capítulo não chama de "ensaio" o que os testes fazem com o provedor falso.

### D3. O que se executa, e o que não

| Execução | Comando (a partir de `D:\Repos\esclari`) | Decisão |
|---|---|---|
| Build | `dotnet build Esclari.slnx -v q -nologo` | Roda. Só grava em `bin/` e `obj/` (ignorados pelo git). Registra o código de saída e os avisos CA1502 |
| Suíte .NET | `dotnet test Esclari.Api.Tests --no-build -v q --nologo` | Roda, em segundo plano, com a saída em `$CLAUDE_JOB_DIR/tmp`. Usa o Postgres, o MinIO e o Mailpit do compose já no ar; cada classe cria o próprio banco `esclari_teste_*` e cada fábrica, o próprio bucket `esclari-teste-<guid>`, apagado no fim; os testes só **leem** o Mailpit (busca por destinatário, nunca apagam), mas cada e-mail enviado por eles fica na caixa do Mailpit do dono. São efeitos fora do repositório que o registro menciona |
| Suíte Vitest | `npm --prefix web test` | Roda, em segundo plano. Sem `npm ci` (reescreveria `node_modules`); se faltar dependência, a falha entra no registro |
| E2E | `npm --prefix web run e2e` | **Não roda.** Pede `docker compose up -d --build`, que recompila a imagem da API que a change `marca-univag-na-producao` usa, e o compose lê o `.env` com a chave real da IA; os `*-real.spec.ts` usam a API de verdade. O cap. 09 cita a última execução registrada nos `verification.md` do código (data, commit, contagem) com o rótulo "última execução registrada, não reexecutada" |
| Prova real da IA | `dotnet run --project Esclari.Api -- ia provar-google` | **Não roda** (AD-091: só à mão, com a chave do dono). O cap. 09 cita o registro de 29/11 |

Condições do apply:

- Nada em `.env` é aberto, impresso ou copiado. Nenhum CPF, e-mail ou token da saída dos testes vai para o capítulo; só totais, nomes de teste e códigos de saída.
- `git -C D:\Repos\esclari status --short` antes e depois sai igual (prova de que nenhum arquivo rastreado ou novo apareceu lá). Se a árvore mudar por trabalho do dono, o registro lista as diferenças e confere que são só de `openspec/`.
- **Falha é dado.** Se um teste falhar ou a suíte não terminar, o cap. 09 registra o nome, a mensagem resumida e o código de saída; a suíte não é repetida até ficar verde, o capítulo 02 não é tocado e o apply avisa o dono. Pode-se repetir uma vez só para separar falha de ambiente (porta ocupada, serviço fora) de falha de teste, dizendo isso no registro.
- Os números de referência para comparar (não para copiar) são os de 07/12: .NET 1739 e Vitest 1441.

### D4. Rastreabilidade: os 63 RF, conferidos por script

Um script descartável em `$CLAUDE_JOB_DIR/tmp` (`rastreio.mjs`) lê a seção 1 do `evidencias.md`, separa para cada RF os testes citados e confere, no commit fixado (`git show <commit>:<caminho>`), que o arquivo existe e que o nome do teste aparece nele (método para xUnit; texto entre aspas para Vitest e Playwright). A tabela do capítulo 08 mostra, por RF, o UC (Quadro 2.12) e os **grupos de teste**: a classe xUnit (`LoginTests`), o arquivo Vitest (`acesso.test.tsx`) e o arquivo e2e (`casca.spec.ts`), cada um com o número de métodos citados. Os nomes dos métodos ficam no `evidencias.md`, que o capítulo cita; repeti-los daria 635 linhas ilegíveis.

Saída esperada: `RF: 63; testes citados: <N>; arquivos ausentes: 0; nomes ausentes: 0`. Se houver ausente, ele entra no registro, e a linha do RF no capítulo diz "teste renomeado ou removido desde `39b9d70`" até o apply achar o substituto lendo o teste; o status do capítulo 02 não muda. RF sem teste nenhum recebe "sem teste automatizado". Nesta data o capítulo 02 diz que não há nenhum.

**Casos de borda (Quadro 8.10).** Uma tabela à parte, uma linha por dimensão da proposta, com a regra (RF, RNF ou BR) e o teste (`Classe::Método`, conferido pelo mesmo script): limites (anexo acima de 10 MB e tipo recusado em `RetratoTests`; mensagem vazia ou com 1001 caracteres em `AssistenteTests`; 11ª mensagem em 60 s em `RateLimitTests`); falha parcial (CSV e carga tudo ou nada; provedor de IA fora); duplicatas (transferência repetida, duplicado); autorização (`Admin_403_com_detail_em_toda_rota_admin`, `AutorizacaoPorFuncaoTests`, 404 de conversa de outro aluno); concorrência (RNF-20); ciclo de vida (validade e arquivamento); transições (matriz do Quadro 2.10 e do Quadro 2.6). Os métodos exatos saem do `evidencias.md` (seções 1 a 4) e são conferidos; nenhum é escrito de memória.

**Alternativa recusada: amostragem** (a proposta). Deixaria RF sem linha e exigiria justificar a amostra; o script torna o conjunto completo barato. **Alternativa recusada: um método por linha.** Ilegível a 16 cm e sem ganho: quem quer o método abre o `evidencias.md`.

### D5. Quadro de funcionalidades com tela e rota verificáveis

O Quadro 7.1 tem uma linha por funcionalidade do MVP, com perfil, UC, RF, a(s) tela(s) e a(s) rota(s) da API. Agrupamento por UC do Quadro 2.12 (44 UC), de modo que todo UC e todo RF apareçam: acesso (UC-101 a 104), assistente (UC-201 a 205), acompanhamento pelo aluno (UC-206 a 209), atendimento (UC-301 a 310), conhecimento (UC-401 a 404), cadastros e fluxos (UC-501 a 508), indicadores e busca (UC-509 e 510) e rotinas do sistema (UC-601 a 607, sem tela: "agendador"). Telas vêm de `web/src/App.tsx` (`/:slug/assistente`, `/:slug/fila`, `/:slug/chamados/:numero`, `/:slug/cadastros/fluxos/:id` e as demais); rotas, de `Retratos/rotas.txt` (método e padrão, como `POST /api/conversas`).

Conferência por script (`rotas.mjs`): toda tela citada existe como `path` em `App.tsx`; toda rota citada existe em `rotas.txt` com o mesmo método e padrão; a união dos RF do quadro tem 63 elementos e a dos UC, 44. Telas e rotas fora do MVP (`plataforma/*`, `aparencia`, `integracoes`, `/api/plataforma/*`, `/api/moodle/*`, `/api/mcp/*`) não entram no quadro.

### D6. Lacunas: três estados, com fonte e data

Cada pendência do `ROADMAP.md` (parado em 18/11) é confrontada com `git log --since=2026-11-18`, com os nomes de `openspec/changes/archive/` e com `openspec/decisoes.md`, e entra no Quadro 7.2 com um de três estados e a fonte: **feito** (há registro de conclusão, com o commit ou a AD); **sem registro** (nenhum registro de conclusão no repositório; não se afirma que falta nem que foi feito); **planejado** (decidido, ainda não executado). A tabela lista, ao menos: ensaio de ponta a ponta com a chave real da OpenAI; medição da taxa de "não encontrei" com provedor real (o ROADMAP fixa o limite de 1 em cada 3; o indicador por instituição já existe, AD-073, e o capítulo separa "o indicador existe" de "a medição com provedor real não tem registro"); carga da UNIVAG (setores, cursos, categorias, regras, artigos, PDFs, CSV de alunos); hospedagem e domínio; SMTP real e par VAPID de produção; acessibilidade manual com leitor de tela e navegadores não testados (Safari, Firefox, aparelho físico). A hospedagem recebe a nota "em produção, segundo a change em andamento `marca-univag-na-producao` (09/12/2026)", sem endereço de servidor, credencial nem detalhe de acesso; a confirmação do ambiente é do grupo.

O comando de cada busca e a saída (vazia ou não) ficam no registro do apply. O ensaio real continua **planejado** (pergunta em aberto abaixo).

### D7. Defeitos do cap. 09: recorte e regra

Entram no Quadro 9.2 os achados classificados como CRITICAL ou WARNING nos `verification.md` das quatro changes do código arquivadas desde 06/12 (`ajustes-da-categoria-confirmada`, `categoria-descrita-e-confirmada`, `editor-de-fluxos-minimalista` com as passadas 3 a 6 e `dashboard-de-indicadores`) cuja causa está no produto ou no teste. Ficam de fora os achados sobre o texto da própria change (como o W-4, "Dimensões" sem requisito) e as SUGGESTION. Cada linha traz o ID do achado, a change e a passada, o arquivo, o que acontecia, e o estado (corrigido, com o hash; aceito, com a AD; ou aberto). O capítulo diz que são achados de verificação independente, e não de teste automatizado, e que a seleção é por recência: 29 changes foram arquivadas depois de 18/11.

**Alternativa recusada: todas as changes.** O defeito mais antigo já foi corrigido e dissolvido na suíte; o ganho para o leitor é pequeno e o custo de conferir cada hash é alto.

### D8. Protótipo como histórico e referências cruzadas

- O protótipo vira uma seção curta em cada capítulo (o que era, onde está: `src/prototipo/`, o link do GitHub Pages) e os registros de 16/10 e 20/10 (os antigos Quadros 9.1 a 9.4 e o defeito D1) ficam **verbatim** em "Histórico do protótipo", renumerados. As linhas que citam o nome antigo mantêm `<!-- nome-antigo: histórico -->`: o check (b) falha sem elas. Os comandos do protótipo continuam documentados porque a pasta `src/prototipo/` continua testável (AGENTS.md).
- **"Triagem".** Nos capítulos 07 e 08 a frase "setor de triagem" é do protótipo e da versão 1 dos requisitos. No produto, "Não classificado" é a categoria geral e "Triagem" é só o nome do setor de partida do fluxo geral (RF-502), sem coluna no banco (capítulo 05). A seção do protótipo diz que, nele, a triagem era um setor marcado; o resto dos capítulos fala em fluxo geral. A change `docs-modelo-de-dados` entregou esse ajuste a esta.
- `src/README.md:47` aponta para o capítulo 09 para os resultados "da última execução" do protótipo; depois da reescrita eles ficam no "Histórico do protótipo", e a frase é ajustada para dizer isso, mantendo o link válido.
- O capítulo 02 não é editado. Os capítulos 07 a 09 deixam de citar texto da versão anterior dos requisitos.
- O usuário de demonstração do capítulo 07 usa só o que `preparar-e2e.mjs` já cria: instituição `demo`, CPF fictício válido só no formato, e-mail `admin@demo.esclari`. Não há senha no texto: o link de primeiro acesso chega ao Mailpit (`http://localhost:8025`), como no `README.md` do código. Nada de `.env`, chave ou token.

## Risks / Trade-offs

- **O repositório do código anda durante o apply** (a `main` recebe commits do dono) → o commit é fixado na tarefa 1.2 e conferido de novo na tarefa 6.2, com `git diff --stat <commit> HEAD -- Esclari.Api Esclari.Api.Tests web/src web/e2e`; se mudou, o registro diz o que e se afeta o capítulo.
- **A suíte .NET divide o Postgres com a API em execução e com o trabalho em andamento do dono** → cada classe usa banco próprio; o registro anota as portas usadas e que o contêiner `esclari-api-1` estava no ar. Se uma porta estiver ocupada, a falha entra como falha de ambiente.
- **Teste renomeado desde `39b9d70`** → a D4 lista o ausente; o apply lê o teste atual e troca a citação, sem tocar no capítulo 02.
- **Suíte com falha ou lenta** → vale a regra da D3; o capítulo registra o que aconteceu, e o resultado "aprovado" só aparece se for o resultado.
- **Capítulos longos** (rastreabilidade com 63 linhas) → uma tabela por grupo de RF e grupos de teste em vez de métodos (D4).
- **Número desatualizado em poucos dias** → todo número tem data e commit na mesma frase ou no cabeçalho da tabela; o capítulo diz que são de DD/12/2026.
- **E2E sem execução nova** → o capítulo diz com todas as letras que o e2e não foi reexecutado e cita a data da última execução registrada; é a limitação aceita da D3.
- **Dados pessoais** → só dados fictícios; o CPF `12345678909` é o de demonstração do próprio produto e não pertence a aluno real.

## Open Questions

- **Registrar o ensaio real com a chave da OpenAI antes da entrega?** O padrão assumido é "planejado": o ensaio depende da chave do dono, que nunca entra em arquivo, log ou comando do apply. Se o dono rodar o ensaio, o resultado entra no Quadro 7.2 e no capítulo 09 por uma nova passada, sem mudar as tarefas.
- **Reexecutar o e2e antes da entrega?** O padrão é citar a última execução registrada. Rodar de novo pede `docker compose up -d --build` sobre o contêiner da API em uso e é decisão do dono, depois que a change `marca-univag-na-producao` fechar.
