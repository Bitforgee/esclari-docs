# Proposal

## Why

Depois das changes 1 a 7, sobram os capítulos de processo e apresentação (03, 12, 13), os dois README de navegação e o anexo "além do MVP" decidido na change 1. Sem esta change, o grupo apresentaria uma documentação coerente no núcleo, mas com metodologia, referências e índice descrevendo outro projeto, e as funcionalidades fora do MVP não apareceriam em lugar nenhum.

## What Changes

- **Anexo "Além do MVP"**: novo capítulo ou apêndice, com número decidido no `docs/README.md`. Descreve o que o código entrega fora do recorte do MVP:
  - multi-instituição e console do operador (implantação, modelos de carga, parâmetros por instituição, auditoria, convite da equipe com 2FA obrigatório);
  - aparência por instituição;
  - Moodle (LTI 1.3);
  - servidor MCP somente leitura;
  - Google Gemini por instituição.

  Inclui um quadro com o recurso, o motivo de estar fora do MVP e a situação. Diagramas, se necessários, em PlantUML. Proposto: `plataforma-multi-instituicao.puml`, mostrando o operador, as instituições e o isolamento por `instituicao_id`.
- **Cap. 03, Metodologia**:
  - Processo real: OpenSpec (proposta → aplicação → verificação → arquivamento), registro de decisões AD-001 a AD-099, trabalho direto na `main` (AD-043), check automático.
  - Ferramentas reais.
  - Cronograma atualizado com as datas de 20/11 e 27/11. **Pergunta em aberto**: o repositório do código não registra se a banca de 20/11 e a entrega de 27/11 aconteceram. Padrão assumido: perguntar ao grupo e deixar "[a confirmar]".
  - Papéis da equipe: continuam "[a preencher]" se o grupo não informar.
- **Cap. 12, Apresentação**: nome Esclari, link do repositório do código, vídeos e feira, com o que o grupo informar.
- **Cap. 13, Referências**: inclui pgvector, RAG, LTI 1.3, MCP, Web Push e LGPD art. 33, em ABNT.
- **`README.md` (raiz)**: visão do produto, situação na data do commit, link para `Bitforgee/Esclari`, como navegar a documentação. Remove o "como rodar" do backend apagado.
- **`docs/README.md`**: índice com os capítulos e o anexo; lista de figuras atualizada, com todos os `.puml` e PNG; geração dos diagramas pelo servidor PlantUML local em Docker (`http://localhost:8085`), por meio do MCP `plantuml` ou de `curl` com `Content-Type: text/plain; charset=utf-8`, substituindo a instrução atual (`java -jar plantuml.jar` / servidor público); correspondência com o Apêndice D.5.
- **Conferência final**: toda figura citada existe; todo `.puml` tem PNG do mesmo nome e vice-versa; nenhum ID antigo fora de `requisitos-abnt-v1/`; nenhum "[a preencher]" sem dono.
- Os diagramas seguem o checklist de `docs-diagramas-uml` (D2), e os desvios do D7 são deste diagrama.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos:
  - `docs/03-metodologia.md`, `docs/12-apresentacao-do-projeto.md` e `docs/13-referencias.md`.
  - O novo arquivo do anexo em `docs/`.
  - `README.md` e `docs/README.md`.
  - Opcionalmente, `src/diagramas/plataforma-multi-instituicao.puml` e o PNG.
- Depende de todas as changes anteriores; é a última.
- Fontes: `openspec/decisoes.md`, as fatias `Plataforma/` e `Mcp/` e a pasta `Moodle` do código, e o `README.md` do código.
- Pronto quando a conferência final passa e o resultado (comandos e saídas) fica registrado no fim do apply.

## Dimensões

- Validação e limites: n/a, a change só reorganiza e confere texto. A conferência final cobre os links quebrados.
- Falha parcial: n/a, não há operação em etapas; a change só edita texto, e cada arquivo editado é independente dos demais.
- Duplicatas: o anexo não repete requisitos do capítulo 02, só remete a eles.
- Autorização: no anexo, o operador da plataforma é separado dos usuários da instituição (cookie próprio, 2FA obrigatório).
- Concorrência: n/a, não há escrita simultânea em dado; a change é feita por um agente na `main`, e as outras duas changes abertas só tocam arquivos de outro escopo (04, 06, `fluxo-principal.*` e as capturas).
- Ciclo de vida dos dados: `docs/requisitos-abnt-v1/` intacto; protótipo citado como histórico.
- Dependência externa: Moodle, provedor Google e clientes MCP descritos no anexo como integrações opcionais.
- Transições de estado: situação da instituição no console (desativada, aguardando primeiro acesso, configurando, ativa), descrita no anexo.
- Observabilidade: n/a, não há código nem serviço em execução; o rastro desta change é o `registro-do-apply.md`.
