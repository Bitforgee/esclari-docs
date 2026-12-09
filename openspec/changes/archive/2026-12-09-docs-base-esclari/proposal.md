# Proposal

## Why

A documentação descreve o "Univag One" planejado em outubro (3 perfis, protocolo `ONE-n`, protótipo em localStorage). O sistema construído no repositório `Bitforgee/Esclari` mudou de nome em 15/11 (AD-058) e foi além desse escopo. Esta change é a primeira de oito. Ela fixa o nome, o recorte do MVP e as fontes de verdade que as outras sete vão seguir, e tira do repositório o esqueleto de API que não representa o código real.

## What Changes

- **Nome e marca**: "Univag One (BitForge)" passa a ser "Esclari", com a UNIVAG como primeira instituição cliente e a BitForge como grupo. O protocolo `ONE-n` passa a ser `ESC-NNNNNN`. A troca é feita em todos os capítulos, inclusive 10 e 11 (usabilidade), mas não em `docs/requisitos-abnt-v1/`.
- **Quadro de recorte do MVP** em `docs/01-documentacao-de-contexto.md`: cada recurso do código é classificado como **MVP** (vira requisito na change 2) ou **Além do MVP** (vai para o anexo da change 8). Padrões assumidos:

  | Recurso | Classificação | Observação |
  |---|---|---|
  | Assistente com RAG (artigos e PDFs, conferência no servidor, "Falar com atendente") | MVP | |
  | Login por CPF e senha, primeiro acesso, 2FA opcional | MVP | |
  | Tipos de usuário e funções (Aluno, Atendente, Gestor e personalizados) | MVP | substitui os 3 perfis fixos |
  | Fluxos por categoria com caminhos, etapas e subida por prazo | MVP | substitui a regra de roteamento |
  | Liderança de semestre (aluno que atende) | MVP, **pergunta em aberto** | decisão ainda pendente no ROADMAP do código; o padrão é documentar |
  | Prazos (24 h e 120 h), atraso, lembrete, resolução e fechamento automáticos | MVP | |
  | Duplicado, respostas prontas, artigo a partir de chamado, busca e CSV | MVP | |
  | Validade do conhecimento e documentos PDF com OCR de reserva | MVP | |
  | Notificação por e-mail **e Web Push**, tempo real (SignalR) | MVP, **pergunta em aberto** | contradiz o RNF-09 atual; o padrão é reescrever o RNF-09 |
  | Multi-instituição (`/{slug}`, `instituicao_id` em toda tabela) | Arquitetura no MVP, operação no anexo | o MVP descreve uma instituição; o modelo de dados mostra o isolamento |
  | Console do operador, implantação, carga, parâmetros, auditoria | Além do MVP | |
  | Aparência por instituição | Além do MVP | |
  | Moodle (LTI 1.3) | Além do MVP | o RNF-08 passa a dizer "fora do MVP", e não "não integra" |
  | Servidor MCP | Além do MVP | |
  | Google Gemini por instituição | Além do MVP | a OpenAI é o padrão do MVP |

- **Glossário** (`docs/00-glossario.md`) reescrito a partir de `openspec/glossario.md` do código. Entram chamado/solicitação, fluxo, caminho, etapa, subida, liderança, tipo de usuário, função, validade, documento e desfechos. Os verbetes "Fluxo" e "Liderança" desse glossário estão desatualizados e são corrigidos pelos AD-097 e AD-042.
- **Contexto** (`docs/01`): problema, linha de base, objetivos e indicadores ficam. Mudam o nome, o escopo (8 módulos, conforme o quadro acima), o "fora do escopo" e as premissas afetadas.
- **Diagrama**: `src/diagramas/contexto.puml` revisado (atores Aluno, Atendente, Líder, Gestor; Provedor de IA, SMTP; Moodle e MCP tracejados como "além do MVP") e o PNG gerado de novo em `docs/diagramas/contexto.png`. `processo-atual.puml` (o processo AS-IS) não muda.
- **BREAKING (repositório)**: remove `src/backend/` (One.Api, que só tem `/health`). A documentação passa a apontar para `https://github.com/Bitforgee/Esclari`. O check de `.claude/cctk.json` deixa de rodar `dotnet build`/`dotnet test` e passa a: (a) gerar todo `.puml` alterado sem erro; (b) procurar nomes antigos fora de `docs/requisitos-abnt-v1/`; (c) rodar os testes do protótipo enquanto `src/prototipo/` existir. A tabela de Comandos do `AGENTS.md` muda junto.
- **Protótipo** (`src/prototipo/`, GitHub Pages): fica como registro histórico da fase de validação, sem ser apagado. As changes 6 e 7 passam a tratá-lo como histórico.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação e ferramentas do repositório. Nenhum comportamento de sistema passa a ser especificado aqui: os requisitos do produto vivem no capítulo 02, e as specs do sistema ficam no repositório do código. Antes de gerar os demais artefatos, `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos: `docs/00-glossario.md`, `docs/01-documentacao-de-contexto.md`, `docs/10-*.md` e `docs/11-*.md` (só o nome), `src/diagramas/contexto.puml`, `docs/diagramas/contexto.png`, `src/backend/` (removido), `src/README.md`, `.claude/cctk.json`, `AGENTS.md` (a cópia de trabalho já tem alterações não commitadas que precisam ser lidas antes de editar), `README.md` (só nome e link do código).
- **Ordem das fontes de verdade**, válida para as 8 changes: (1) o código em `D:\Repos\esclari` (HEAD `e8399d4`); (2) o AD mais recente de `openspec/decisoes.md`; (3) as specs e o glossário do código. **Fontes desatualizadas que não devem ser copiadas**: os verbetes "Fluxo" e "Liderança" do glossário, a spec `fluxos-de-atendimento` (anterior ao AD-099) e o `ROADMAP.md` de 18/11 (ainda cita `OPERADOR` e as regras de roteamento).
- PlantUML, regra para as 8 changes: a fonte `.puml` fica em `src/diagramas/` e o PNG de mesmo nome é gerado em `docs/diagramas/` pelo MCP `plantuml` (`generate_plantuml_diagram`, `format: png`, `output_path` em `docs/diagramas/`). O MCP usa o servidor PlantUML local em Docker (`http://localhost:8085`, configurado em `.mcp.json`), e o conteúdo não sai da máquina. Reserva: `curl -X POST --data-binary @src/diagramas/<arquivo>.puml -H "Content-Type: text/plain; charset=utf-8" http://localhost:8085/png -o docs/diagramas/<arquivo>.png`. Sem `charset=utf-8`, os acentos saem corrompidos. O check novo do item (a) usa esse mesmo servidor.
- Pronto quando: a busca por `Univag One`, `ONE-` e "One" como nome de produto fora de `docs/requisitos-abnt-v1/` e `openspec/` só retorna ocorrências marcadas como histórico; `contexto.png` foi gerado de novo a partir do `.puml`; o novo check roda e passa.

## Dimensões

- Validação e limites: n/a, a change não altera a entrada de dados do sistema; o critério de pronto é a busca por nomes antigos.
- Falha parcial: n/a, documentação versionada no git; um commit por change.
- Duplicatas: o glossário não pode ter termo repetido nem sinônimo sem remissão ("solicitação" → "chamado").
- Autorização: n/a, os perfis são tratados na change 2.
- Concorrência: n/a.
- Ciclo de vida dos dados: `docs/requisitos-abnt-v1/` fica intacto (regra do repositório); o protótipo fica como histórico.
- Dependência externa: o repositório `Bitforgee/Esclari` passa a ser referência obrigatória. **Pergunta em aberto**: o `ROADMAP.md` do código cita o documento ABNT em `D:\One\One`, que não existe nesta máquina. O padrão assumido é que o documento ABNT é este repositório.
- Transições de estado: n/a, ficam na change 2.
- Observabilidade: n/a.
