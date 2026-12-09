# Metodologia

Este capítulo descreve como o grupo organiza o trabalho: o controle de versão, a divisão de papéis, o processo, as ferramentas e o cronograma. O processo e as ferramentas são os que os dois repositórios registram em 09/12/2026, nos arquivos `AGENTS.md` e no registro de decisões do código. As fases e o cronograma vêm do roadmap do projeto (`pesquisas/roadmap.md`) e do calendário do PEI IV.

## Controle de versão

O grupo usa o Git e o GitHub. Até 20/10/2026, o projeto ficava em dois repositórios da conta `Bitforgee`:

- `prototipo-v1-one`: documentação de requisitos, pesquisas, roadmap e o protótipo visual navegável;
- `One`: esta documentação e o código do produto, com o front-end em React e a API REST em ASP.NET Core. <!-- nome-antigo: histórico -->

Em 20/10/2026, os dois foram reunidos neste repositório, organizado como o modelo de projeto integrador da PUC Minas: a documentação em `docs/`, o código em `src/` e as apresentações em `presentation/`. O histórico de commits do repositório `One` foi preservado. O protótipo entrou na versão publicada (commit `e10c6d3` de `prototipo-v1-one`), e aquele repositório continua publicando o site do protótipo. <!-- nome-antigo: histórico -->

Depois, o código do produto saiu deste repositório e hoje fica em [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari). Este repositório guarda a documentação (`docs/`), as fontes dos diagramas (`src/diagramas/`), o protótipo histórico (`src/prototipo/`) e as apresentações (`presentation/`).

O Manual do PEI IV pede a entrega do software em mídia física e/ou em repositório público Git; o grupo usa o GitHub.

No início, o README de `prototipo-v1-one` descrevia um fluxo de branches (`feat/`, `fix/` e `docs/`) com pull request e a revisão de pelo menos um colega. Esse fluxo foi trocado no repositório do código em 08/11/2026: desde então o trabalho vai direto na `main`, sem branch por funcionalidade e sem pull request (AD-043). A decisão substitui a parte de branches e de pull request do AD-039, de 07/11, e registra o custo: antes de o código chegar na `main`, não há revisão de uma segunda pessoa. A verificação independente do processo (seção "Processo") passa a ser a única revisão. Este repositório de documentação tem a `main` e a branch `docs/esclari-base`, já integrada à `main` (que tem um só commit de merge, `dbd8ba8`), e os commits recentes vão direto na `main`.

O Quadro 3.1 resume as regras que valem hoje.

Quadro 3.1 — Regras do Git nos dois repositórios

| Regra | Repositório do código | Esta documentação |
| --- | --- | --- |
| Branch de trabalho | `main`, sem branch por funcionalidade (AD-043) | `main` |
| Revisão | Verificação independente por um agente que não escreveu o código; não há pull request | O dono revisa a proposta antes da aplicação, e o subagente `spec-reviewer` confere o resultado contra a proposta |
| Mensagem de commit | Conventional Commits (CONVENTIONAL COMMITS, [s. d.]), com o resumo em inglês: `<tipo>(<escopo>): <resumo>`, com os tipos `feat`, `fix`, `refactor`, `test`, `docs` e `chore` | O mesmo formato, com o escopo opcional; os escopos em uso são `figuras`, `src`, `presentation` e `prototipo` |
| Commit e envio | O commit local é livre depois que o plano foi aprovado; `git push`, merge na `main`, deploy e dado de produção só com o "ok" explícito do dono | `git push`, deploy e acesso à produção só com o "ok" explícito do dono |
| Segredos e dados pessoais | Nunca ler, imprimir ou versionar `.env`, chaves e tokens; nunca usar CPF, nome ou matrícula reais em teste, registro ou commit | A mesma regra, e os dados pessoais de alunos nunca vão para a documentação |

Fonte: elaborado pelos autores (2026), com base nos arquivos `AGENTS.md` dos repositórios do código e desta documentação e em `openspec/decisoes.md` do código (AD-039 e AD-043).

Boas práticas do grupo:

- Não versionar segredos, como arquivos `.env`, chaves e tokens. O `.gitignore` já ignora esses arquivos.
- Não versionar caches nem binários gerados.
- Preferir `git add` de arquivos específicos a `git add -A`.

Etiquetas de issues e gestão de issues: [a preencher — grupo].

## Gerenciamento do projeto

### Divisão de papéis

O grupo tem cinco integrantes. O Quadro 3.2 mostra o papel de cada um. O repositório do código registra só que, desde 07/11/2026, duas pessoas constroem o produto, cada uma com o seu agente de IA (AD-039); o papel de cada integrante, o grupo ainda não informou.

Quadro 3.2 — Divisão de papéis

| Integrante | Papel |
| --- | --- |
| Alfredo Pinto de Souza Neto | [a preencher — grupo] |
| David El Hage de Oliveira | [a preencher — grupo] |
| Gustavo Henrique Rondon Melo | [a preencher — grupo] |
| Marco Antônio Rodrigues Menezes | [a preencher — grupo] |
| João Henrique Queiroz Mitsuyuki | [a preencher — grupo] |

Fonte: elaborado pelos autores (2026).

Gerente de projeto (GP): [a preencher — grupo].

O orientador do projeto é o Prof. Esp. Walderson Ryutti Shimokawa.

### Processo

O projeto avança em sete fases, descritas no roadmap. O Quadro 3.3 resume cada fase e o seu critério de saída.

Quadro 3.3 — Fases do projeto

| Fase | Nome | Objetivo | Critério de saída |
| --- | --- | --- | --- |
| 1 | Descoberta | Provar que o problema existe, com números, e obter os dados do piloto. | Responder, com evidência: quem é o primeiro usuário, quais as cinco principais demandas, como são resolvidas hoje e qual melhoria mensurável o Esclari deve produzir sobre uma baseline medida. |
| 2 | Validação | Testar o fluxo com usuários reais antes de escrever código, com um protótipo navegável. | Requisitos sem perguntas abertas e marcados como acordados; protótipo testado e ajustado. |
| 3 | MVP | Fazer o fluxo completo funcionar de ponta a ponta (fatia vertical). | Critérios de aceite AC1 a AC9 passando; verificação do repositório passando. |
| 4 | Piloto | Usar o Esclari na Univag, com uma coordenação, um ou dois cursos (ADS), três setores, 10 a 30 artigos, dois a cinco atendentes e um grupo controlado de alunos. | Saber se o aluno preferiu o Esclari, se a coordenação recebeu menos perguntas repetitivas e quais funções não foram usadas ou foram pedidas, com comparação antes e depois. |
| 5 | Validação de produto | Evoluir com base na evidência do piloto, uma melhoria por vez, e incluir mais cursos. | Não definido no roadmap. |
| 6 | Integrações | Integrar com sistemas acadêmicos, Moodle, Portal do Aluno e ERP. | Não definido no roadmap. |
| 7 | Produto comercial | Atender várias instituições. | Não definido no roadmap. |

Fonte: elaborado pelos autores (2026), com base no roadmap do projeto.

A regra do roadmap é simples: cada fase só começa quando o critério de saída da anterior foi cumprido. O calendário do PEI IV tem prazos fixos e desconta 0,5 ponto por atraso. Por isso, se um prazo chega antes de uma pergunta aberta ser respondida, o grupo segue o valor padrão proposto nos requisitos e registra essa escolha.

O roadmap de 02/10/2026 dava a Fase 1 como atual. Pelo calendário do PEI IV, as entregas de 06/10 a 23/10 pertencem à Fase 2, e a demonstração de 27/10 exigia código antes de a Fase 2 terminar; por isso o roadmap previa a Fase 3 em paralelo, por volta de 14/10.

O repositório do código tem um roadmap mais novo, de 18/11/2026 (`ROADMAP.md`), que substitui o anterior e passa a contar por etapas até a banca, e não mais por fases. Segundo ele, o código do MVP inteiro está pronto, e o que falta para a banca deixou de ser código: os dados reais, a chave do provedor de IA, a hospedagem e o ensaio. O piloto na UNIVAG, a Fase 4 do Quadro 3.3, aparece como o trabalho "depois da entrega". Dois itens que o Quadro 3.3 deixa para as fases 6 e 7, a entrada pelo Moodle e a operação de várias instituições, já existem no código (AD-048, AD-008 e AD-073) e estão no [Apêndice A](apendice-a-alem-do-mvp.md).

Fase atual em 09/12/2026: [a confirmar — grupo].

Toda mudança de comportamento segue o OpenSpec (FISSION-AI, 2025), um fluxo de desenvolvimento orientado por especificação para assistentes de IA de programação. A especificação vem antes da implementação, e quem verifica o resultado não é quem o construiu. O Quadro 3.4 mostra as etapas.

Quadro 3.4 — Etapas de uma mudança no OpenSpec

| Etapa | O que acontece | Registro |
| --- | --- | --- |
| Proposta (`/openspec-propose`) | Escreve-se o problema e os critérios de aceite (`proposal.md`), o desenho (`design.md`) e as tarefas (`tasks.md`), cada uma com a prova que a confirma. Nenhum código vem antes de um humano aprovar. | `openspec/changes/<nome>/` |
| Aplicação (`/openspec-apply-change`) | Cada tarefa é feita em passos pequenos, com o build e os testes a cada passo. Uma decisão nova e difícil de desfazer entra no `design.md` antes do código e vira uma decisão numerada. | Commits na `main` e `openspec/decisoes.md` |
| Verificação (`/openspec-verify-change`) | Um agente novo, o subagente `spec-reviewer`, sem o contexto de quem construiu, confere o resultado contra a proposta. No código, ele roda a prova de cada tarefa, injeta ao menos uma falha à mão e escreve PASS ou FAIL por tarefa. Fechar com risco aceito exige uma decisão do dono. | `verification.md` da mudança |
| Arquivamento (`/openspec-archive-change`) | Só depois do PASS, a pasta da mudança vai para o arquivo, com a data no nome. | `openspec/changes/archive/<data>-<nome>/` |

Fonte: elaborado pelos autores (2026), com base nos arquivos `AGENTS.md` dos repositórios do código e desta documentação.

Um ajuste pequeno, sem regra de negócio nova, vai direto, com o teste que o prova. O Quadro 3.5 mostra o que o processo produziu até 09/12/2026.

Quadro 3.5 — O processo em números

| Medida | Repositório do código | Esta documentação | Como se obtém |
| --- | --- | --- | --- |
| Commits na `main` | 935 (commit `41ec0bc`) | 69 (commit `2ab2ed3`) | `git rev-list --count HEAD` |
| Mudanças arquivadas | 94 | 7 | `ls openspec/changes/archive \| wc -l` |
| Decisões registradas | 101, de AD-001 a AD-102 (o número AD-051 não existe) | — | `grep -c '^\| AD-' openspec/decisoes.md` |

Fonte: elaborado pelos autores (2026), com base nos dois repositórios em 09/12/2026.

As decisões ficam em `openspec/decisoes.md`, no repositório do código, uma por linha, com a data e o motivo; uma decisão ativa vale mais do que o código antigo, e uma decisão nova substitui a anterior por escrito, como o AD-043 fez com o AD-039. As mudanças desta documentação ficam em `openspec/changes/archive/` deste repositório.

Cada repositório tem um check obrigatório (`.claude/cctk.json`) que roda sozinho ao fim de cada turno com edição. No código, ele roda o build do .NET e a checagem de tipos do front-end, e não roda os testes, que se rodam à parte. Nesta documentação, ele roda `node .claude/scripts/check-docs.mjs`, com cinco etapas: se os diagramas alterados têm o PNG gerado, se o nome antigo do produto aparece fora do histórico, se o protótipo passa nos testes quando muda, se os identificadores de requisitos e de casos de uso citados existem no capítulo 2 e se os diagramas de estados e de classes seguem o padrão da UML 2.5.1. Só se diz que algo está pronto com o check passando.

O acompanhamento segue as exigências do PEI IV: um relatório semanal no AVA, no modelo do Apêndice G do Manual do PEI IV, e ao menos um integrante em cada aula. As atas de reunião ficam em `docs/acompanhamento/atas/`.

Quadro de tarefas e frequência das reuniões do grupo: [a preencher — grupo].

### Ferramentas

O Quadro 3.6 lista as ferramentas usadas no projeto.

Quadro 3.6 — Ferramentas

| Ferramenta | Uso no projeto |
| --- | --- |
| GitHub | Hospedagem dos repositórios `Bitforgee/Esclari` (código) e `Bitforgee/esclari-docs` (documentação). |
| GitHub Actions e GitHub Pages | O workflow `deploy-pages.yml` do repositório `prototipo-v1-one` publica a pasta `prototipo-visual/` no GitHub Pages a cada push na `main` que altere o protótipo. |
| OpenSpec | Propostas, tarefas, verificação e arquivamento das mudanças, nos dois repositórios (FISSION-AI, 2025). |
| Claude Code e outros agentes de IA | Escrevem e conferem código e documentação, instruídos pelo `AGENTS.md` de cada repositório; o do código é lido também pelo opencode e pelo Codex. |
| .NET 10 e ASP.NET Core | API do produto, com minimal APIs, EF Core 10 e Npgsql; testes com xUnit v3. |
| PostgreSQL 18 com pgvector | Banco do produto. A busca por similaridade dos *embeddings*, base da geração aumentada por recuperação (RAG; LEWIS et al., 2020), usa a extensão pgvector (PGVECTOR, 2021), na versão 0.8.7. |
| React 19, Vite e TypeScript | Front-end do produto, uma aplicação web progressiva com Tailwind e shadcn/ui; testes com Vitest. |
| Web Push | Aviso ao aluno com o aplicativo fechado: o servidor envia pelo protocolo de entrega HTTP push (THOMSON; DAMAGGIO; RAYMOR, 2016), com a identificação do servidor por VAPID (THOMSON; BEVERLOO, 2017), e o navegador recebe pela Push API (CACERES; ROSYLIGHT, 2026), ainda um rascunho do W3C. |
| Docker e Docker Compose | Sobem o PostgreSQL, o Mailpit, o MinIO, o Docling e a API do produto, para o desenvolvimento e os testes. |
| Playwright | Testes de ponta a ponta do produto. |
| PlantUML local em Docker | Diagramas. O arquivo-fonte (`.puml`) fica em `src/diagramas/`, e o PNG de mesmo nome, em `docs/diagramas/`, é gerado no servidor local (porta 8085), pelo MCP `plantuml` ou por `curl`. |
| AVA | Entregas do PEI IV e relatórios semanais. |
| Node.js e Google Chrome | O check desta documentação, o servidor estático e as suítes de teste do protótipo. Os testes do protótipo usam só a biblioteca padrão do Node e o Chrome instalado, sem dependências externas. |
| Editor de código | [a preencher — grupo] |
| Comunicação do grupo | [a preencher — grupo] |

Fonte: elaborado pelos autores (2026), com base nos arquivos `AGENTS.md` e `docker-compose.yml` dos repositórios do código e desta documentação e nos READMEs dos repositórios `prototipo-v1-one` e `One`. <!-- nome-antigo: histórico -->

## Cronograma

O cronograma segue o calendário do PEI IV, do Apêndice F do Manual do PEI. Os prazos de agosto e setembro (grupos, pitch, pesquisa de mercado e PM Canvas) já passaram, e os de outubro e novembro também. O Quadro 3.7 mostra as entregas, a fase do Esclari ligada a cada uma e a situação que os repositórios registram. O traço quer dizer "sem registro nos repositórios". A pergunta ao grupo fica nas linhas que decidem a nota: a banca de 20/11, a entrega de 27/11 e a Feira de Projetos.

Quadro 3.7 — Cronograma do PEI IV

| Data (2026) | Entrega do PEI | Fase do Esclari | Situação |
| --- | --- | --- | --- |
| 02/10 | Apresentar a pesquisa sobre a temática (5 min); entregar pesquisas e justificativas no AVA | 1 | — |
| 06–08/10 | Desenvolver o protótipo inicial | 2 | — |
| 13–14/10 | Apresentar o protótipo inicial | 2 | Os slides de 14/10 estão em `presentation/` |
| 14–15/10 | Desenvolver diagramas e documentação de requisitos | 2 | — |
| 20–21/10 | Apresentar diagramas e documentação de requisitos | 2 | — |
| 23/10 | Ajustes e correções | 2 | — |
| 27, 28 e 30/10 | Apresentar as correções; demonstrar as funcionalidades implementadas | 3 | — |
| 30/10 | Postar no AVA a documentação produzida | 3 | — |
| 03–04/11 | Demonstrar as funcionalidades corrigidas para validação final | 3 | — |
| 04 e 06/11 | Apresentar código-fonte e integrações | 3 | — |
| 10–11/11 | Apresentar o resultado da pesquisa de mercado de validação do MVP | 4 | — |
| 13/11 | Postar no AVA a primeira versão do projeto | 3–4 | — |
| 17–18/11 | Apresentar as melhorias | 4 | — |
| 20/11 | Aplicação disponível para a banca | 4 | [a confirmar — grupo]. O repositório do código registra o congelamento do código de 17 a 20/11 e o levantamento dele, em 18/11, para quatro funcionalidades antes da banca (AD-072), mas não registra que a banca aconteceu |
| 24–25/11 | Pré-banca (pré-requisito para a feira) | — | — |
| 27/11 | Prazo máximo: projeto documentado e código-fonte no GitHub | — | [a confirmar — grupo]. O repositório do código registra que o código está no GitHub (`Bitforgee/Esclari`), mas não registra a entrega |
| 09–11/12 | Feira de Projetos | — | O repositório do código registra a apresentação da Esclari na feira em 09/12/2026 (mudança `marca-univag-na-producao`); o resto da feira: [a confirmar — grupo] |

Fonte: elaborado pelos autores (2026), com base no Manual do PEI IV (Apêndice F), no roadmap do projeto e nos repositórios do código e desta documentação.

O manual imprime "Junho/2026" para a Feira de Projetos, mas o roadmap registra que o feriado de 8/12 indica dezembro.
