# Tasks

Ordem fixada pelo D5 do design. Os grupos 1 a 5 só mexem em texto e diagramas, e o check antigo (dotnet) continua passando. O grupo 6 troca o check e remove o back-end num único turno.

Busca de conferência usada nos grupos 1 a 5 (a mesma do D3, antes de o script existir):

```bash
grep -rnIE 'Univag One|ONE-[0-9n]|One\.(Api|slnx)|src/backend|\b(o|do|no|ao|pelo|com o) One\b|^#.*\bOne\b' <arquivos> | grep -v 'nome-antigo: histórico'
```

## 1. Preparação

- [x] 1.1 Registrar a referência do código: rodar `git -C D:\Repos\esclari log -1 --format='%h %ad %s'` e anotar o hash (esperado: `ed89170` ou posterior). Se houver AD depois do AD-100 em `openspec/decisoes.md` que contradiga o quadro de recorte do proposal, parar e perguntar ao dono. Verificação: hash anotado e `grep -n 'AD-10[1-9]' D:\Repos\esclari\openspec\decisoes.md` lido.
- [x] 1.2 Ler a cópia de trabalho de `AGENTS.md` (alterações não commitadas) antes de qualquer edição nele. Verificação: `git diff --stat AGENTS.md` lido, sem perder o conteúdo atual.

## 2. Glossário e contexto

- [x] 2.1 Reescrever `docs/00-glossario.md` a partir de `D:\Repos\esclari\openspec\glossario.md`, com os verbetes do proposal (chamado e "solicitação" como remissão, fluxo, caminho, etapa, subida, liderança, tipo de usuário, função, validade, documento, desfechos). "Fluxo" segue o AD-097/AD-099, e "Liderança" segue o AD-042/AD-076. Verificação: nenhum termo repetido (`grep -oE '^\*\*[^*]+\*\*' docs/00-glossario.md | sort | uniq -d` vazio) e a busca de conferência no arquivo sem resultado.
- [x] 2.2 Em `docs/01-documentacao-de-contexto.md`, trocar o nome, reescrever "Escopo" (8 módulos), "Fora do escopo" e as premissas afetadas, e incluir o quadro "Recorte do MVP" com a coluna de fonte (AD ou spec do código e o hash da 1.1), seguido do bloco "Decisões pendentes" com as três perguntas em aberto e o padrão assumido (D7). Verificação: busca de conferência no arquivo sem resultado, e o quadro tem as 15 linhas do proposal.

## 3. Troca de nome nos demais textos vivos

- [x] 3.1 Trocar nome e protocolo (`ONE-n` → `ESC-NNNNNN`) em `docs/02` a `docs/10` e `docs/12`, sem mudar o conteúdo dos requisitos (D2). Marcar com `<!-- nome-antigo: histórico -->` só os registros: o texto alternativo das capturas no capítulo 04, o nome do repositório `One` no 03 e o título apresentado em aula no 12. Verificação: busca de conferência em `docs/0[2-9]*.md docs/1[0-3]*.md` sem resultado.
- [x] 3.2 Trocar o nome em `docs/README.md`, `README.md` (título e link do código `https://github.com/Bitforgee/Esclari`), `citation.cff` e na seção "Projeto" de `AGENTS.md`. Verificação: busca de conferência nesses quatro arquivos sem resultado, exceto as linhas do back-end, que são tratadas no grupo 4.

## 4. Referências ao back-end

- [x] 4.1 Aplicar o D6 nos capítulos 03, 05, 07 e 08: apontar para `Bitforgee/Esclari`, tirar os comandos `dotnet` e os quadros de teste da API, e manter os links internos válidos. Marcar o registro de execução do capítulo 09. Verificação: `grep -rnE 'src/backend|One\.(Api|slnx)|dotnet' docs/0[3-9]*.md | grep -v 'nome-antigo: histórico'` sem resultado.
- [x] 4.2 Atualizar `README.md` e `src/README.md`: a linha do back-end aponta para o repositório do código, saem os comandos `dotnet` e o pré-requisito do .NET, e o protótipo passa a aparecer como registro histórico. O "Histórico de versões" fica, com o marcador. Verificação: a mesma busca da 4.1 nesses dois arquivos sem resultado.

## 5. Diagramas

- [x] 5.1 Revisar `src/diagramas/contexto.puml` (atores Aluno, Atendente, Líder, Gestor e Agendador; Provedor de IA, SMTP e Web Push conforme o quadro; Moodle e MCP tracejados como "além do MVP"; protocolo `ESC-NNNNNN`) e gerar `docs/diagramas/contexto.png` pelo MCP `plantuml` (reserva: `curl` com `charset=utf-8`). Verificação: o servidor responde 200 para a fonte, o PNG mudou (`git status docs/diagramas/contexto.png`) e a imagem foi aberta e conferida.
- [x] 5.2 Trocar só o nome e o protocolo em `casos-de-uso.puml`, `fluxo-principal.puml` e `sequencia-chamado.puml` e gerar os três PNG de novo. `processo-atual.puml` não muda. Verificação: busca de conferência em `src/diagramas/` sem resultado, e os três PNG aparecem alterados no `git status`.

## 6. Novo check e remoção do back-end (um único turno)

- [x] 6.1 Criar `.claude/scripts/check-docs.mjs` conforme o D4: etapas (a) diagramas alterados no PlantUML local, com o PNG correspondente no diff, (b) nome antigo com os padrões do D3, as pastas excluídas do D2 e o marcador, e (c) protótipo só quando `src/prototipo/` muda, com o servidor subido e derrubado pelo script. Saída `CHECK OK` ou `CHECK FALHOU (...)`. Verificação: rodar o script três vezes, (i) no estado atual, onde deve dar `CHECK OK`; (ii) com uma linha temporária `Univag One` num capítulo, onde deve falhar e apontar `arquivo:linha`; (iii) com um `.puml` temporário inválido, onde deve falhar e mostrar `X-PlantUML-Diagram-Error`. Desfazer as alterações temporárias.
- [x] 6.2 No mesmo turno: trocar `.claude/cctk.json` para `{ "check": "node .claude/scripts/check-docs.mjs" }`, remover `src/backend/` (`git rm -r src/backend` mais as pastas `bin/` e `obj/` não versionadas) e atualizar em `AGENTS.md` a tabela de Comandos, a frase do check obrigatório, a linha do back-end e a convenção de C#. Verificação: `test ! -d src/backend` e `node .claude/scripts/check-docs.mjs` terminando com `CHECK OK`, com a saída mostrada.

## 7. Conferência final

- [x] 7.1 Conferir o critério de pronto do proposal: listar todas as linhas com o marcador (`grep -rn 'nome-antigo: histórico' --exclude-dir=openspec .`) e confirmar que cada uma é um registro, e não texto vivo. Confirmar que `docs/requisitos-abnt-v1/` não mudou (`git status --short docs/requisitos-abnt-v1/` vazio). Verificação: as duas saídas mostradas ao dono.

## Workflow follow-up

- `/openspec-verify-change docs-base-esclari`, depois o subagente `spec-reviewer` e então `/openspec-archive-change`.
- Commit único (Conventional Commits, em inglês). O push depende do "ok" do dono.
