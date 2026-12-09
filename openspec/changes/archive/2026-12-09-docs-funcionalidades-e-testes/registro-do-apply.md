# Registro do apply — docs-funcionalidades-e-testes

## 1.1 Portão (09/12/2026)

- `ls openspec/changes/archive | grep -c 'docs-\(requisitos-e-regras\|casos-de-uso\|arquitetura-e-implantacao\|modelo-de-dados\)'` → `4`.
- `openspec list --json` lista só `docs-funcionalidades-e-testes`, `docs-fechamento` e `docs-interface-e-template`.
- `grep -n 'docs/0[789]-'` nas propostas de `docs-interface-e-template` e `docs-fechamento`: nenhuma ocorrência (exit 1). Os `Impact` delas citam `docs/04`, `docs/06`, `docs/03`, `docs/12` e `docs/13`.

## 1.2 Fonte fixada

- Data: 09/12/2026 (17:41, horário local).
- Repositório do produto: `D:\Repos\esclari`, branch `main`, `HEAD` = `9a4140e`.
- Desde o commit do planejamento (`3965705`) só mudou `openspec/changes/marca-univag-na-producao/tasks.md` (`git diff --name-only 3965705 9a4140e`).
- `git status --short` ANTES das suítes: 0 linha(s) (árvore limpa).
- `git rev-list --count 39b9d70..HEAD` → 22 (o capítulo 02 tem como base o `39b9d70`).
- Versões: `dotnet --version` 10.0.404; `node --version` v24.21.0; `npm --version` 11.19.0.

`docker ps --format '{{.Names}} {{.Status}} {{.Ports}}'` (filtrado):

```
esclari-api-1 Up 3 hours 0.0.0.0:8080->8080/tcp, [::]:8080->8080/tcp
esclari-postgres-1 Up 5 hours (healthy) 0.0.0.0:5432->5432/tcp, [::]:5432->5432/tcp
esclari-minio-1 Up 5 hours (healthy) 0.0.0.0:9000-9001->9000-9001/tcp, [::]:9000-9001->9000-9001/tcp
esclari-mailpit-1 Up 5 hours (healthy) 0.0.0.0:1025->1025/tcp, [::]:1025->1025/tcp, 0.0.0.0:8025->8025/tcp, [::]:8025->8025/tcp
```

Portas 5432, 9000, 1025 e 8025 publicadas; postgres, minio e mailpit saudáveis. O contêiner `esclari-api-1` (porta 8080) está no ar e não é tocado.

### Arquivos de produto e de teste alterados desde `39b9d70`

`git diff --stat 39b9d70 HEAD -- Esclari.Api Esclari.Api.Tests web/src web/e2e | tail -1`: 67 files changed, 3731 insertions(+), 1270 deletions(-).

```
Esclari.Api.Tests/CalculoDetalheTests.cs
Esclari.Api.Tests/IndicadoresDetalheTests.cs
Esclari.Api.Tests/LoginTests.cs
Esclari.Api.Tests/Retratos/sucessos.txt
Esclari.Api/Acesso/CodigoDeEntrada.cs
Esclari.Api/Acesso/Eu.cs
Esclari.Api/Acesso/Login.cs
Esclari.Api/Indicadores/CalculoDetalhe.cs
Esclari.Api/Indicadores/DistribuicaoDosChamados.cs
web/e2e/arranjo.spec.ts
web/e2e/casca-real.spec.ts
web/e2e/casca.spec.ts
web/e2e/celular.spec.ts
web/e2e/classificacao-real.spec.ts
web/e2e/dashboard.spec.ts
web/e2e/guidelines.spec.ts
web/e2e/identidade.spec.ts
web/e2e/prazos.spec.ts
web/e2e/simulada.ts
web/e2e/ux.spec.ts
web/e2e/validade.spec.ts
web/src/acesso/Acesso.tsx
web/src/acesso/DoisFatores.tsx
web/src/acesso/acesso.test.tsx
web/src/acesso/doisFatores.test.tsx
web/src/acesso/menuPorFuncao.test.tsx
web/src/api.ts
web/src/guidelinesFormatos.test.tsx
web/src/indicadores/BaseDeConhecimento.tsx
web/src/indicadores/Classificacao.tsx
web/src/indicadores/Desfechos.tsx
web/src/indicadores/Figura.tsx
web/src/indicadores/Fila.tsx
web/src/indicadores/IdadeDaFila.tsx
web/src/indicadores/Indicadores.tsx
web/src/indicadores/MapaDeCalor.tsx
web/src/indicadores/NumerosChave.tsx
web/src/indicadores/Paineis.tsx
web/src/indicadores/Prazos.tsx
web/src/indicadores/Series.tsx
web/src/indicadores/Variacao.tsx
web/src/indicadores/abas.test.tsx
web/src/indicadores/abasDeDetalhe.test.tsx
web/src/indicadores/baseDeConhecimento.test.tsx
web/src/indicadores/classificacao.test.tsx
web/src/indicadores/contraste.test.ts
web/src/indicadores/desfechos.test.tsx
web/src/indicadores/estados.test.tsx
web/src/indicadores/fila.test.tsx
web/src/indicadores/filtros.test.tsx
web/src/indicadores/guidelinesFormatos.test.tsx
web/src/indicadores/idade.test.tsx
web/src/indicadores/identidade.test.tsx
web/src/indicadores/indicadores.test.tsx
web/src/indicadores/mapaDeCalor.test.tsx
web/src/indicadores/prazos.test.tsx
web/src/indicadores/ranking.test.tsx
web/src/indicadores/resumo.test.tsx
web/src/indicadores/revisao.test.tsx
web/src/indicadores/series.test.tsx
web/src/indicadores/textos.test.tsx
web/src/indicadores/tipos.ts
web/src/indicadores/variacao.test.tsx
web/src/sessao.ts
web/src/test/indicadores.tsx
web/src/test/util.tsx
web/src/ux.test.tsx
```

### A suíte não apaga nada nos serviços do dono

- `git grep -n -i 'DeleteAllMessages\|HttpMethod.Delete\|DeleteAsync' 9a4140e -- Esclari.Api.Tests/Infra` → sem ocorrência (exit 1).
- `8025` aparece só em `AgendadorConcorrenciaTests`, `EmailMarcaTests` e `PrimeiroAcessoTests`, que **leem** o Mailpit (`/api/v1/search`, `/api/v1/message/...`); nenhum apaga mensagem. Os e-mails enviados pelos testes ficam na caixa do Mailpit do dono.
- Cada `EsclariFactory` usa o bucket próprio `esclari-teste-<guid>` e o apaga em `ApagarBucket`; não escreve no bucket da API em execução. Cada classe cria o banco `esclari_teste_*` no Postgres do compose.
- Conclusão: a tarefa 2.2 pode rodar sem perguntar ao dono.

## 1.3 Scripts (descartáveis, em `$CLAUDE_JOB_DIR/tmp/funcionalidades-e-testes`)

`rastreio.mjs` lê a seção 1 do `evidencias.md` (RF) e confere cada teste citado no commit fixado com `git show <commit>:<caminho>`; `rotas.mjs` confere telas (`web/src/App.tsx`, 29 caminhos) e rotas (`Retratos/rotas.txt`, 132 linhas) citadas no Quadro 7.1.

`node rastreio.mjs 9a4140e`:

```
commit: 9a4140e
RF: 63
testes citados: 518
arquivos ausentes: 0
nomes ausentes: 4
   RF-801 web/src/indicadores/resumo.test.tsx::resumo com denominador
   RF-801 web/src/indicadores/indicadores.test.tsx::as medidas formatam taxa, horas e número, e o ranking vazio mostra traço
   RF-802 web/src/indicadores/prazos.test.tsx::meta e percentual
   RF-803 web/src/indicadores/classificacao.test.tsx::mostra a porcentagem, a dica, a quebra por origem e as mais corrigidas
RF sem UC no Quadro 2.12: 0 
RF sem teste citado: 0 
```

Nota: a tarefa esperava N perto de 635, número que o `evidencias.md` (seção 8) deu para o arquivo inteiro em 09/12. Aqui, só a seção 1 (RF) tem 518 testes citados por nome; o arquivo inteiro tem 744 spans com `::` por `grep -o`, e a diferença para 635 não foi reconciliada (o script de 09/12 contava de outro jeito). O que vale para esta change são os 518 e a conferência de nomes.

Controle (`node rastreio.mjs 9a4140e --sabotar`, que finge um nome inexistente no primeiro teste citado): `nomes ausentes` sobe de 4 para 5. O script enxerga falta; a sabotagem é só do script, e nada foi alterado no código nem nos documentos.

## 2.1 Build (09/12/2026, 17:43:15)

`cd D:\Repos\esclari; dotnet build Esclari.slnx -v q -nologo` → exit 0; `Compilação com êxito. 0 Aviso(s) 0 Erro(s)`; `Tempo Decorrido 00:00:00.75`. O tempo curto mostra build incremental: os binários em `bin/` e `obj/` (ignorados pelo git) já estavam atualizados para o commit fixado. `grep -c -i warning` e `grep -c -i " error "` no log: 0 e 0; nenhuma ocorrência de CA1502 nem de MSG0005.

## 2.4 Última execução registrada do e2e (não reexecutado)

- Fonte: `openspec/changes/archive/2026-12-09-dashboard-de-indicadores/e2e-final.md` (escrito por quem construiu a change) e a linha 6.3 do `verification.md` da mesma change.
- Rodada final, commit `f4ae30f`, 09/12/2026, container reconstruído com `docker compose up -d --build`, comando `cd web && npx playwright test $(ls e2e/*.spec.ts | grep -v -- -real) --workers=4`: **`381 passed`, `6 failed` em 1,6 min**.
- Os specs `*-real.spec.ts` ficaram **de fora** dessa rodada (`grep -v -- -real`).
- As 6 falhas são as mesmas estáveis da base da change (`base.md`): `anexos.spec.ts:64`, `anexos.spec.ts:128`, `identidade.spec.ts:965`, `ux.spec.ts:975`, `ux.spec.ts:1067`, `ux.spec.ts:1202`; nenhum teste que passava na base falhou. A verificação independente (linha 6.3) **não** rodou a suíte inteira: conferiu o texto contra a base e rodou amostras (`plataforma` 17 passed; `arranjo`, `prazos`, `validade`, `celular` filtrados 40 passed).
- Execução parcial mais recente com os specs `-real`: `editor-de-fluxos-minimalista`, 07/12/2026, sexta passada, `npm --prefix web run e2e -- editor-fluxo` → 28 passed, e `fluxos.spec` + `fluxos-real` → 9 passed (linha 85 do `verification.md`).
- O comando `npm --prefix web run e2e` **não foi executado** nesta sessão (nem `docker compose up`, nem `npx playwright`).

## 2.2 Suíte .NET (09/12/2026, 17:43:22 a 17:47:35)

`cd D:\Repos\esclari; dotnet test Esclari.Api.Tests --no-build -v q --nologo` (em segundo plano, saída em `$CLAUDE_JOB_DIR/tmp/funcionalidades-e-testes/dotnet-test.log`), commit `9a4140e`:

```
Execução de teste para D:\Repos\esclari\Esclari.Api.Tests\bin\Debug\net10.0\Esclari.Api.Tests.dll (.NETCoreApp,Version=v10.0)
1 arquivos de teste no total corresponderam ao padrão especificado.

Aprovado!  – Com falha:     0, Aprovado:  1756, Ignorado:     0, Total:  1756, Duração: 4 m 10 s - Esclari.Api.Tests.dll (net10.0)
exit=0
```

Resultado: **1756 aprovados, 0 falhas, 0 ignorados, total 1756**, duração 4 min 10 s, código de saída 0. Para comparar (não para copiar): 1739 em 07/12/2026 (`editor-de-fluxos-minimalista`, sexta passada). Nenhuma falha de ambiente; nenhuma repetição.

## 5.1 Quadro 7.1 conferido por `rotas.mjs`

```
commit: 9a4140e
telas no App.tsx: 29
telas citadas: 20, ausentes em App.tsx: 0
rotas no rotas.txt: 132
rotas citadas: 89, ausentes em rotas.txt: 0
RF distintos: 63
UC distintos: 44
```

Nenhuma tela ou rota de `plataforma`, `aparencia`, `integracoes`, `moodle` ou `mcp` está no quadro; `grep -n 'plataforma\|aparencia\|integracoes\|moodle\|/api/mcp' docs/07-programacao-de-funcionalidades.md` só acha a frase "fora do recorte do MVP" (remissão ao anexo) e o parágrafo da carga, que cita "console fica fora do MVP".

## 5.2 Lacunas (Quadro 7.2): buscas da D6

`git -C D:\Repos\esclari log --since=2026-11-18 --oneline | grep -i 'ensaio\|carga\|hospedagem\|prod'`:

```
9a4140e docs(openspec): apply the Univag brand in production and close tasks 4.0 to 4.2 and 5.1
3965705 docs(openspec): close task 3.1, the production domain is esclari.com.br
8573700 docs(openspec): update marca-univag-na-producao to match what was built and decided
32a8f92 test: allow OpenSpec skill text in the product-name guard
7d9ecd4 docs(specs): reword AD-076 so the product-name guard passes
```

Os cinco commits são: três de `marca-univag-na-producao` (09/12; `3965705` fixa o domínio de produção `esclari.com.br`, `9a4140e` aplica a marca na produção) e dois de ajustes do guarda do nome do produto (`7d9ecd4`, `32a8f92`). Nenhum registra ensaio, carga de dados da UNIVAG nem medição.

`ls openspec/changes/archive | grep -i 'ensaio\|carga\|hospedagem\|deploy'` → vazio (exit 1).

`grep -n -i 'ensaio\|hospedagem\|carga da' openspec/decisoes.md` → duas linhas, ambas da seção de estado de 16/11 ("Blockers: par VAPID de produção; hospedagem e SMTP (16/11) ... dados da Univag (pergunta 6)").

`git -C D:\Repos\esclari log -1 --format='%h %ad' --date=short -- ROADMAP.md` → `a113c54 2026-11-30`. Os commits que mexeram no ROADMAP depois de 18/11 são `20f9b81` (29/11, troca de caminhos `.specs` por OpenSpec; `git show 20f9b81 -- ROADMAP.md | grep '^[+-]' | grep -i -c 'ensaio\|hospedagem\|carga\|\[ \]\|\[x\]'` → 0) e `a113c54` (30/11, retira `crapper` e `dryer`). As pendências da Etapa 5 não mudaram desde 18/11.

`grep -rilE 'ensaio|carga|não encontrei|nao encontrei'` em todas as 29 pastas arquivadas de 19/11 em diante: 13 pastas, 18 arquivos, com as ocorrências lidas (as primeiras de cada arquivo), todas em **outro sentido**: "carga" como a carga JSON da plataforma ou teste de carga/desempenho (`mascaras-e-icone-jpeg`, `tipos-de-usuario`, `anexos-dos-artigos`, `cliques-repetidos`, `fluxos-com-caminhos`, `editor-de-fluxos-minimalista`, `triagem-por-fluxo`), "carga" como estado de tela (`chat-como-chatgpt`, `fluxos-e-listas-n8n`, `dashboard-de-indicadores`), "não encontrei" como frase do verificador (`ajustes-da-categoria-confirmada`) e comandos de teste (`quem-responde-o-chamado`, `tutorial-guiado`). Nenhuma registra a conclusão de ensaio com a OpenAI, da medição da taxa de "não encontrei" com provedor real nem da carga de dados da UNIVAG.

Itens "feito" do Quadro 7.2: a prova do Google cita AD-091, AD-092 e AD-093 (as três existem em `openspec/decisoes.md`, linhas 100 a 102); a hospedagem cita os commits `3965705` e `9a4140e` (`git cat-file -t` → `commit` nos dois). O capítulo não cita endereço de servidor, usuário, senha, chave nem acesso por SSH (`grep -n -i 'ssh\|root\|password'` no capítulo: nenhuma ocorrência; as ocorrências de "senha" e "token" são do produto: "criar a senha pelo link", "trocar a senha").

## 5.3 Instruções de acesso: conferência

Cada comando do capítulo aparece igual em `README.md` ou `AGENTS.md` do código (`grep -F`): `docker compose up -d --build`, `docker compose up -d postgres mailpit minio`, `dotnet run --project Esclari.Api`, `npm --prefix web ci`, `npm --prefix web run dev`, `npm --prefix web run e2e:preparar`, `LLM_CHAVE_API` e `user-secrets`. O `instituicao criar` está no `README.md` em várias linhas (linha 126: `--slug demo --nome "Instituição Demo" --fuso America/Cuiaba \`); o capítulo o junta em uma linha. `instituicao carga --slug --arquivo` e `instituicao avaliar-busca --slug --arquivo` **não** estão no `README.md` nem no `AGENTS.md`: vêm da linha de uso em `Esclari.Api/Plataforma/InstituicaoComando.cs:22` (`uso: instituicao criar --slug --nome --fuso --admin-cpf --admin-nome --admin-email | instituicao carga --slug --arquivo | instituicao avaliar-busca --slug --arquivo`). Slug `demo`, CPF `12345678909` e e-mail `admin@demo.esclari` batem com `web/scripts/preparar-e2e.mjs:5`. Nenhum desses comandos foi executado.

## 5.4 Protótipo (histórico), triagem e marca

`grep -c 'nome-antigo' docs/07-programacao-de-funcionalidades.md` → 0. A única marca do capítulo anterior estava na linha da tabela do protótipo que citava `ONE-n`; a tabela saiu (continua no histórico do git) e a nova seção não usa o nome antigo. `grep -n -i triagem` só acha a frase do protótipo ("a triagem era um setor marcado nos dados de demonstração") ligada ao RF-502 do produto; `grep -c 'Simulado no protótipo'` → 0; o link do GitHub Pages continua no capítulo.

## 2.3 Suíte Vitest (09/12/2026, 17:47:49 a 17:49:15)

`cd D:\Repos\esclari; npm --prefix web test` (em segundo plano, saída em `$CLAUDE_JOB_DIR/tmp/funcionalidades-e-testes/vitest.log`; sem `npm ci` nem instalação), commit `9a4140e`:

```
 Test Files  161 passed (161)
      Tests  1546 passed (1546)
   Start at  17:47:50
   Duration  84.99s (tests 39%, import 39%, environment 17%, setup 4%, transform 1%)
exit=0
```

Resultado: **161 arquivos aprovados (161), 1546 testes aprovados (1546)**, 0 falhas, duração do Vitest 84,99 s (relógio 1 min 26 s), código de saída 0. O número de arquivos bate com a contagem de `*.test.ts*` em `web/src` (161, tarefa 2.5).

## 2.5 Fechamento da execução

`git -C D:\Repos\esclari status --short` **depois** das três suítes (17:49:30), e `git -C D:\Repos\esclari rev-parse --short HEAD` → `9a4140e` (o mesmo da 1.2):

```
?? openspec/changes/fluxo-lider-coordenacao-ti/
```

Antes: 0 linha (árvore limpa, seção 1.2). Depois: 1 linha, a pasta `openspec/changes/fluxo-lider-coordenacao-ti/`, com um `proposal.md` criado às 17:49:24, durante a execução da Vitest. Não foi criada por esta sessão (nenhum comando dela escreve em `openspec/` do código) nem pelas suítes: é uma change nova de outra sessão, em `openspec/`, como a tarefa prevê. O HEAD não mudou, então tudo que o capítulo cita do código continua valendo no commit `9a4140e`. A pasta não foi lida nem alterada.

Contagens (comandos de `find` e `wc` em `D:\Repos\esclari`):

| O quê | Comando | Número |
| --- | --- | --- |
| Classes de teste da API (arquivos `.cs` no nível de `Esclari.Api.Tests`) | `find Esclari.Api.Tests -maxdepth 1 -name '*.cs' \| wc -l` | 183 |
| Arquivos de apoio em `Esclari.Api.Tests/Infra` | `find Esclari.Api.Tests/Infra -name '*.cs' \| wc -l` | 19 |
| `[Fact]` e `[Theory]` na API | `grep -rhE '^\s*\[(Fact\|Theory)' Esclari.Api.Tests --include=*.cs \| wc -l` | 1463 (os casos de `[Theory]` entram no total de 1756 aprovados) |
| Arquivos `*.test.ts` e `*.test.tsx` em `web/src` | `find web/src -name '*.test.ts' -o -name '*.test.tsx' \| wc -l` | 161 |
| Specs de e2e em `web/e2e` | `find web/e2e -maxdepth 1 -name '*.spec.ts' \| wc -l` | 39 (7 são `*-real.spec.ts`) |
| Linhas de `Retratos/rotas.txt` | `wc -l < Esclari.Api.Tests/Retratos/rotas.txt` | 132 |
| Arquivos em `Retratos/` | `ls Esclari.Api.Tests/Retratos \| wc -l` | 8 |

## 3.1 Os quatro nomes ausentes da 1.3

Os quatro estavam em `web/src/indicadores/` e nenhum foi removido: foram **renomeados** pelo mesmo commit `1d426f5` (09/12/2026, "turn the screen into a card dashboard with four tabs", change `dashboard-de-indicadores`, arquivada no mesmo dia), lido em `git -C D:\Repos\esclari log --format=... 39b9d70..9a4140e -- web/src/indicadores/<arquivo>`. O `classificacao.test.tsx` foi dividido em três testes.

| RF | Citação no `evidencias.md` (39b9d70) | Situação | Citação nova (commit `9a4140e`) |
| --- | --- | --- | --- |
| RF-801 | `resumo.test.tsx::resumo com denominador` | renomeado | `resumo.test.tsx::o indicador principal mostra 71,2 %, a variação contra o período anterior e a nota em uma frase` (linha 27) |
| RF-801 | `indicadores.test.tsx::as medidas formatam taxa, horas e número, e o ranking vazio mostra traço` | renomeado | `indicadores.test.tsx::a Visão geral formata taxa, horas e número, e o ranking vazio mostra traço` (linha 126) |
| RF-802 | `prazos.test.tsx::meta e percentual` | renomeado | `prazos.test.tsx::meta 24, mediana 3,5, p90 28,25 e 0,8234 no prazo escrevem os números e põem as marcas na escala de 31,075 h` (linha 17) |
| RF-803 | `classificacao.test.tsx::mostra a porcentagem, a dica, a quebra por origem e as mais corrigidas` | dividido em três | `mostra a porcentagem e a dica na aba Equipe` (linha 35); `a quebra por origem mostra as barras e, como tabela, os mesmos valores` (linha 44); `as categorias mais corrigidas ficam num cartão com a lista` (linha 76) |

As citações novas estão no `rastreio.mjs` (tabela `SUBSTITUICOES`); o capítulo 02 não foi editado (`git status --short docs/02-especificacao-do-projeto.md` → vazio, conferido abaixo). Saída do script:

```
commit: 9a4140e
RF: 63
testes citados: 518
arquivos ausentes: 0
nomes ausentes: 4
   RF-801 web/src/indicadores/resumo.test.tsx::resumo com denominador
(com as citações novas)
commit: 9a4140e
RF: 63
testes citados: 520
arquivos ausentes: 0
nomes ausentes: 0
RF sem UC no Quadro 2.12: 0 
RF sem teste citado: 0 
```

Com as citações corrigidas, o total de testes citados passa de 518 para 520 (os 3 renomeados um para um, e o dividido em três: 518 − 4 + 6). O controle com `--sabotar` sobe de novo para `nomes ausentes: 1`, então o script ainda detecta nome inexistente. Divergência a reportar ao dono: o `evidencias.md` da change `docs-requisitos-e-regras` cita, para RF-801 a RF-803, quatro nomes que o código perdeu dois dias depois (`39b9d70` é de 07/12; `1d426f5`, de 09/12), por causa do redesenho do painel; o capítulo 02 não foi alterado nesta change (fica para `docs-fechamento`, tarefa de acompanhamento).

`git status --short docs/02-especificacao-do-projeto.md` → [] (vazio)

## 3.2 Quadro 9.1 (capítulo 09, seção "Execução de 09/12/2026")

O quadro traz cinco linhas: build, `dotnet test`, `npm --prefix web test`, e2e (rótulo "Última execução registrada, não reexecutada", 09/12/2026, commit `f4ae30f`, 381 aprovados e 6 com falha em 1,6 min) e a prova real do Google (mesmo rótulo, 29/11/2026, AD-091 a AD-093, 4 linhas "ok"). Os números vêm das seções 2.1 a 2.4 deste registro: build 0 avisos e 0 erros em 0,75 s (`Tempo Decorrido 00:00:00.75`); .NET 1756 aprovados, 0 falhas, 0 ignorados, total 1756, 4 min 10 s; Vitest 161 arquivos e 1546 testes aprovados, 84,99 s (arredondado para 85 s no capítulo); códigos de saída 0, 0 e 0. O código de saída do e2e não está registrado na fonte, e o capítulo diz "Não registrado".

Conferência (`grep -c -F` de cada número neste registro): 1756 → 3; 1546 → 2; 161 → 3; `4 min 10 s` → 1; `84,99` → 1; `381` → 1; `1,6 min` → 1; `9a4140e` → 18 (é o commit da 1.2); `f4ae30f` → 1. `grep -c 'O e2e não foi reexecutado' docs/09-registro-de-testes-de-software.md` → 2 (o parágrafo depois do quadro, e a frase de abertura do relatório de fragilidades).

## 3.3 Quadro 9.2 (defeitos)

Dez linhas: W-1 (`ajustes-da-categoria-confirmada`); W-B, W-C, W-D e W-E (`editor-de-fluxos-minimalista`, passadas 3 a 6); D1, D2, D3, D4 e D7 (`dashboard-de-indicadores`). Ficam de fora, com o motivo no texto do capítulo: W-2 e W-3 (redação da spec) e W-4 (texto da proposta); W-1 da `categoria-descrita-e-confirmada` (processo, MCP `playwright` inexistente); W-2 da mesma change (Dimensões da proposta); D5 e D6 (documentação); as passadas 1 e 2 do editor (W-2, W-6, C-1, W-1, W-3, W-5, já resolvidos antes do recorte).

`grep -c` do ID no `verification.md` citado (todos ≥ 1): `ajustes-da-categoria-confirmada` `W-1` → 6; `editor-de-fluxos-minimalista` `W-B` → 6, `W-C` → 7, `W-D` → 15, `W-E` → 13; `dashboard-de-indicadores` cabeçalhos `### D1`, `### D2`, `### D3`, `### D4`, `### D7` → 1 cada.

`git -C D:\Repos\esclari cat-file -t` dos hashes citados no quadro: `a2480b8`, `c6f5a02`, `8436c05`, `c52767d`, `f4ae30f`, `f4d627a` e `9a4140e` → `commit` em todos. Os commits de correção foram achados por `git log -S` na linha do teste (W-B: teste em `c6f5a02`; W-C: `8436c05`; W-E: `c52767d`) e por `git show --stat` (D1, D2 e D4: `f4ae30f` altera `Figura.tsx`, `Indicadores.tsx` e `NumerosChave.tsx` e os testes `series`, `estados`, `resumo` e `textos`); W-D: `c52767d` ("drop the saved state when the editor stays open"), com o teste em `paginaDoFluxo.test.tsx`. Linhas de teste citadas conferidas em `git show 9a4140e:<arquivo> | sed -n <linha>p`: `paginaDoFluxo.test.tsx:308` ("uma edição feita enquanto salva continua não salva"), `:344` (`it.each`), `editor-fluxo-celular.spec.ts:161` ("sair do editor desfaz o espaço reservado para o rodapé"), `editor-fluxo.spec.ts:232` ("em janela estreita, adicionar caminho pelo teclado não deixa o botão atrás do rodapé").

O capítulo diz "quatro passadas" (3ª a 6ª, das seis da change). Frase de fechamento do quadro: três lacunas de prova (W-1, W-C, D3) e D7 de teste; confere com as linhas: W-1 e W-C ("código correto, sem teste") e D3 ("sem defeito de código"). Divergência a reportar: o `verification.md` do dashboard chama D3 de "lacuna de prova, parcial"; o capítulo usa o mesmo estado.

## 3.4 Relatório de testes de software

Cada afirmação do relatório tem número ou fonte: 1756 e 1546 (Quadro 9.1); 132 rotas e `RetratoTests`; `Barreira_de_complexidade_configurada`; 63 RF e 520 testes citados (`rastreio.mjs`, seção 3.1); 44 falhas em 5 áreas (`categoria-descrita-e-confirmada`, linha 158 do `verification.md`: "foram todas pegas"); 9 de 11 pegas pelo teste esperado, 1 pelo build e 1 sem teste (`ajustes-da-categoria-confirmada`, linha 80); e2e com 6 falhas anteriores (seção 2.4); OpenAI 04/11 (linha 94 do `ROADMAP.md`) e Google 29/11 (AD-091 a AD-093); Chromium único (`web/playwright.config.ts`: `projects: [{ name: 'chromium' ... }]`); renomeação dos testes de RF-801 a RF-803 (seção 3.1). As duas linhas "[a preencher pelo grupo]" ficaram (`grep -c 'a preencher pelo grupo'` na seção → 2).

## 3.5 Histórico do protótipo (verbatim)

Comparação das linhas de tabela do capítulo antigo (`git show HEAD:docs/09-registro-de-testes-de-software.md`) com as da seção "Histórico do protótipo" do novo: 32 linhas de tabela em cada, `diff` sem diferença (`TABELAS IDÊNTICAS`). Nos parágrafos, só não aparecem a abertura antiga (reescrita de propósito) e "Os resultados são os mesmos dos Quadros 9.1 e 9.2", que passou a "Quadros 9.3 e 9.4", pela renumeração. Os quadros antigos 9.1 a 9.4 viraram 9.3 a 9.6, e o defeito D1 é o Quadro 9.5. `git show HEAD:docs/09-registro-de-testes-de-software.md | grep -c 'nome-antigo'` → 3; `grep -c 'nome-antigo' docs/09-registro-de-testes-de-software.md` → 3; as três linhas com `One`, `src/backend` e `One.slnx` continuam com a marca. Todo "Quadro 9.N" citado tem a linha de definição `Quadro 9.N —` (9.1 a 9.6, conferido com `grep -n '^Quadro 9\.[0-9]* —'`). O relatório do protótipo (pontos fortes, fragilidades e a nota do back-end) também foi movido sem mudança para a subseção "Relatório do protótipo, de 20/10/2026".

## Correção na 5.2 (descoberta ao escrever o capítulo 08)

A linha "Acessibilidade ... Safari, Firefox e aparelho físico" do Quadro 7.2 citava `ROADMAP.md`, estrutura visual (05/11). Conferido: o `ROADMAP.md` não tem essa lista (`grep -n -i -E 'NVDA|VoiceOver|leitor|Safari|Firefox'` só acha outras coisas). A fonte é a seção "Not checked" de `openspec/changes/archive/2026-11-05-estrutura-visual/verification.md:159` ("Safari, Firefox and a physical phone or tablet ... a real screen reader") e as linhas 112, 283 e 479 de `2026-12-07-editor-de-fluxos-minimalista/verification.md` ("leitor de tela, Safari no iOS e outros navegadores que não o Chromium"). A linha do quadro foi corrigida para citar as duas verificações.

## 4.1 a 4.6 Capítulo 08 (conferência única)

`node confere08.mjs` (descartável, em `$CLAUDE_JOB_DIR/tmp/funcionalidades-e-testes`), contra o commit `9a4140e`:

```
Quadros 8.2-8.9: RF distintos 63, grupos citados 234, ausentes 0 []
Quadro 8.10: 41 Classe::Método, ausentes 0 []
Quadro 8.11: 3 Classe::Método, ausentes 0 []
comandos fora de AGENTS/README: []
definidos 1,2,3,4,5,6,7,8,9,10,11,12,13,14 | citados sem definição: []
```

- 4.1 / Quadro 8.1: os 10 comandos do capítulo (build, `dotnet test`, `npm --prefix web test`, `coverage`, `docker compose up -d --build`, `e2e:preparar`, `e2e`, `docker compose up -d postgres mailpit minio`, `npm --prefix web ci`, `ia provar-google`) aparecem iguais em `AGENTS.md` ou `README.md` do código (`comandos fora de AGENTS/README: []`). Como o e2e evita a IA real: `web/e2e/simulada.ts` intercepta `**/api/**` com `page.route`; `classificacao-real.spec.ts` e `fluxos-real.spec.ts` sobem um servidor HTTP falso do modelo na porta 8090 (`E2E_LLM_PORTA`, linhas 8, 71 e 85); a sobreposição do compose é citada da linha 7 do `verification.md` da `categoria-descrita-e-confirmada`. Não verificado: se os outros cinco `*-real.spec.ts` fazem o mesmo (o capítulo cita só os dois).
- 4.2 / Quadros 8.2 a 8.9: gerados de `rastreio.md` (`quadros-8-2-a-8-9.md`), 63 RF, 234 grupos de teste, todos presentes no commit; as contagens entre parênteses são as do `rastreio.mjs`.
- 4.3 / Quadro 8.10: 41 `Classe::Método` presentes no commit, nas oito dimensões (validação, falha parcial, duplicatas, autorização, concorrência, ciclo de vida, dependência externa, transições); a linha da prova real do Google e do ensaio da OpenAI não tem teste automatizado e diz isso.
- 4.4 / Quadro 8.11: `ArquiteturaTests` tem 82 testes (`grep -c -E '^\s*\[(Fact|Theory)'`); os 10 nomes citados existem (`grep -c` de cada um no arquivo do commit ≥ 1); os 8 arquivos de `Retratos/` e o que cada um congela foram lidos no teste e no próprio arquivo (rotas 132 linhas, erros 9, sucessos 62, gravações 24, servicos 25, provedor 6, importação e instituição pública com 1 linha). `crapper` e `dryer` saíram (AD-096), `mutator` suspenso (AD-025), só CA1502 é portão ativo (AD-018).
- 4.5 / Quadro 8.12: `git -C D:\Repos\esclari log -1 --format=%ad --date=short -- ROADMAP.md` → 2026-11-30 (mas as pendências da Etapa 5 não mudaram desde 18/11, ver 5.2). Linhas 382 a 385 do `ROADMAP.md` trazem a medição com a OpenAI e o limite de 1 em cada 3; AD-073 (console da plataforma) traz a taxa de "não encontrei" por instituição (linha 107 do `ROADMAP.md`). Fonte da limitação de navegadores e leitor de tela: `estrutura-visual/verification.md:159` e `editor-de-fluxos-minimalista/verification.md:112,283,479`; `web/playwright.config.ts:7` tem só o projeto `chromium`.
- 4.6 / Como executar e protótipo: os Quadros 8.1 e 8.2 antigos viraram 8.13 e 8.14, verbatim. `grep -n -i triagem docs/08-plano-de-testes-de-software.md` → 1 ocorrência (linha do protótipo, que agora diz "No protótipo" e remete ao RF-502 do produto, Quadro 8.6). Quadros 8.1 a 8.14 todos definidos e nenhum citado sem definição. O placeholder "[a preencher pelo grupo]" do capítulo foi mantido, reescrito como "casos de teste complementares" (o texto antigo prometia os casos do produto, que agora estão no capítulo): decisão a reportar ao dono. Divergência: os RF do Quadro 8.14 (protótipo) usam a numeração da época, e a do capítulo 2 mudou; o capítulo avisa.

## 6.1 Referências cruzadas

`node links.mjs` (descartável): `quadros sem definição: 0 | links relativos quebrados: 0` nos três capítulos. `src/README.md:47` agora diz: "Os resultados dos testes do protótipo estão na seção "Histórico do protótipo" do [registro de testes de software](../docs/09-registro-de-testes-de-software.md)." (`grep -n 'Histórico do protótipo' docs/09-... src/README.md` acha a seção na linha 64 do capítulo e a frase na linha 47). `docs/README.md` (linhas 16 a 18) e `README.md` (66 a 68) continuam corretos: os títulos e links dos três capítulos não mudaram, e a descrição "o que está implementado e como acessar" continua verdadeira. **Pendência para `docs-fechamento`:** o parágrafo da linha 47 do capítulo 02 (não editado aqui, por decisão da D1) e os quatro nomes de teste de RF-801 a RF-803 do `evidencias.md` (seção 3.1).

## 6.2 O código não andou; o registro fecha

`git -C D:\Repos\esclari rev-parse --short HEAD` → `9a4140e`, o mesmo da 1.2, então não há `git diff` a tratar. `git -C D:\Repos\esclari status --short` → só `?? openspec/changes/fluxo-lider-coordenacao-ti/` (pasta de outra sessão, tratada na 2.5; o "antes" da 1.2 era vazio).

Tabela "o que cada capítulo cita × de onde vem":

| O que o texto cita | Onde está no texto | De onde vem |
| --- | --- | --- |
| 1756 aprovados, 0 falhas, 0 ignorados, 4 min 10 s | cap. 09, Quadro 9.1 (3 ocorrências de 1756) | `dotnet test Esclari.Api.Tests --no-build -v q --nologo`, seção 2.2 |
| 161 arquivos, 1546 testes, 85 s | cap. 09, Quadro 9.1 | `npm --prefix web test`, seção 2.3 |
| 0 avisos, 0 erros, 0,75 s | cap. 09, Quadro 9.1 | `dotnet build Esclari.slnx -v q -nologo`, seção 2.1 |
| 381 aprovados, 6 com falha, `f4ae30f` | cap. 09, Quadro 9.1 e texto | `e2e-final.md` da `dashboard-de-indicadores`, seção 2.4 (não reexecutado) |
| 132 rotas, 2 de reserva, 16 anônimas | cap. 08 (Quadro 8.11); cap. 09 | `wc -l Esclari.Api.Tests/Retratos/rotas.txt` → 132 (seção 2.5) e `RetratoTests` |
| 63 RF, 44 UC | cap. 07 (Quadro 7.1) | `rotas.mjs`: `RF distintos: 63`, `UC distintos: 44` (seção 5.1) |
| 520 testes citados, 63 RF | cap. 08 (Quadros 8.2 a 8.9) e cap. 09 | `rastreio.mjs` e `confere08.mjs` (seções 3.1 e 4.x) |
| 82 testes de arquitetura | cap. 08 (Quadro 8.11) | `grep -c -E '^\s*\[(Fact|Theory)' ArquiteturaTests.cs` → 82 |
| 161 arquivos `*.test.ts*`, 39 specs, 183 classes | seção 2.5 deste registro (o capítulo usa só os 161 do Vitest) | `find` da 2.5 |

`grep -c -F` no capítulo de cada número: `1756` → cap. 09: 3; `1546` → 3; `161 arquivos` → 2; `4 min 10 s` → 1; `381 aprovados` → 1; `132 rotas` → cap. 08: 1, cap. 09: 1; `63 requisitos` → cap. 07: 1, cap. 08: 1, cap. 09: 1; `520 testes` → cap. 09: 1; `82 testes` → cap. 08: 1; `9a4140e` → cap. 07: 4, cap. 08: 15, cap. 09: 6. Os números de classes (183) e de specs (39) não estão nos capítulos de propósito.

**Divergências achadas pela leitura (reportadas, não corrigidas):**

1. O `evidencias.md` do capítulo 02 cita quatro nomes de teste de RF-801 a RF-803 que o redesenho do painel (`1d426f5`, 09/12) renomeou ou dividiu; o capítulo 08 usa os nomes atuais (seção 3.1).
2. A nota de 635 contra 518/744 testes da seção 1.3 continua sem reconciliar (a contagem do capítulo 02 e a do `rastreio.mjs` não medem a mesma coisa).
3. Os RF do protótipo (antigo Quadro 8.2) usam a numeração da época; o capítulo 08 agora avisa.
4. O texto antigo do capítulo 08 prometia "casos de teste do front-end em React e da API: [a preencher pelo grupo]"; o produto agora os tem, e o placeholder virou "casos complementares". O dono decide se o apaga.
5. O ensaio real com a OpenAI, a medição de "não encontrei" com provedor real e a carga da UNIVAG seguem sem registro de conclusão no repositório (Quadro 7.2).

## 6.3 Arquivos alterados neste repositório

`git status --short`:
```
 M docs/07-programacao-de-funcionalidades.md
 M docs/08-plano-de-testes-de-software.md
 M docs/09-registro-de-testes-de-software.md
 M openspec/changes/docs-funcionalidades-e-testes/.openspec.yaml
 M openspec/changes/docs-funcionalidades-e-testes/proposal.md
 M src/README.md
?? openspec/changes/docs-funcionalidades-e-testes/design.md
?? openspec/changes/docs-funcionalidades-e-testes/registro-do-apply.md
?? openspec/changes/docs-funcionalidades-e-testes/tasks.md
```
Só `docs/07-*.md`, `docs/08-*.md`, `docs/09-*.md`, `src/README.md` (linha 47) e a pasta da change; nenhum `.png`, `.puml` nem `docs/requisitos-abnt-v1/` (`git status --short | grep -c requisitos-abnt` → 0). `docs/02-especificacao-do-projeto.md` não aparece.

## 6.4 Check do repositório

`node .claude/scripts/check-docs.mjs` → exit 0:
```
(a) diagramas alterados: 0
(b) nome antigo: 0 ocorrência(s) em 93 arquivo(s)
(c) protótipo: sem alteração, testes não rodados
(d) IDs: 0 problema(s) em 47 arquivo(s); 223 IDs definidos em docs/02-especificacao-do-projeto.md (44 casos de uso)
(e) padrão UML: 0 problema(s); 3 diagrama(s) de estados, 0 diagrama(s) de classes alterado(s)
CHECK OK
```
