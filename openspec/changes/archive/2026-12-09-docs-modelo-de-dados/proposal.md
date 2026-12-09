# Proposal

## Why

O diagrama de classes e os modelos conceitual e lógico do capítulo 05 têm 13 a 17 entidades pensadas em outubro (RegraRoteamento, `usuario_papel`, Artigo "publicado"). O banco real tem instituição em toda tabela, tipos de usuário, matrículas, fluxos versionados, documentos com trechos vetorizados, citações e filas de e-mail e push. Esta change reescreve o modelo de dados a partir das entidades em `Esclari.Api/Dados/`.

## What Changes

- **Diagrama de classes** (`classes-*.puml`) reescrito com as entidades e os enums do MVP:
  - Usuários e acesso: Instituicao, Usuario, TipoDeUsuario, Matricula, TokenAcesso (link de uso único, RF-102) e CodigoRecuperacao (códigos da verificação em duas etapas, RF-103). `FuncaoDoTipo` vira o atributo `funcoes` de TipoDeUsuario e `AtendenteSetor` vira a associação Usuario–Setor; as duas continuam tabelas no modelo lógico.
  - Cadastros: Setor, Categoria, Curso, RespostaPronta.
  - Conversa: Conversa, MensagemConversa, CitacaoArtigo, AnexoConversa.
  - Chamado: Chamado, MensagemChamado, Anexo, EventoChamado.
  - Conhecimento: Artigo, VersaoArtigo, Documento, VersaoDocumento, TrechoFonte, AvisoValidade.
  - Fluxos: Fluxo, VersaoFluxo, CaminhoFluxo, CondicaoCaminho, EtapaFluxo.
  - Envio: EmailSaida, SubscricaoPush, PushSaida.
  - Os métodos de domínio do Chamado, da Conversa, do Artigo, do Documento, do Fluxo e do Usuario aparecem como operações, cada uma ligada a um UC ou a uma transição F.
- **Três figuras por nível, nove ao todo** (acesso e cadastros; conversa, chamado e envio; conhecimento e fluxos): 34 tabelas não cabem numa figura (ver Impact). Os três arquivos e PNG atuais (`classes`, `modelo-conceitual`, `modelo-logico`) saem.
- **Quadro de enums** (Quadro 5.1) com os valores reais: estados, motivos de fechamento, desfechos, tipos de mensagem, tipos de evento, origem da categoria, destino da etapa, atributo da condição, turno, modalidade, situação da matrícula, estado do artigo e do documento, autor e tipo de resposta da mensagem da conversa, tipo e marco do aviso de validade, sistema do tipo de usuário, função e situação da validade (derivada). Cada enumeração diz se o banco a garante (CHECK) ou só a API.
- **Modelo conceitual** (`modelo-conceitual-*.puml`, notação de Chen) e **modelo lógico** (`modelo-logico-*.puml`, pé de galinha) reescritos, com as garantias que o banco dá de fato (lidas do snapshot do EF): `instituicao_id` em toda tabela, número do chamado único por instituição com o contador `ultimo_numero_chamado` (não é *sequence*), um chamado por conversa, CPF e e-mail únicos por instituição, um fluxo por categoria, um rascunho por fluxo, `xmin` e os tokens de concorrência. Ficam fora do banco, e o texto diz que são da API: o filtro global por instituição, a categoria padrão (única só por regra) e os limites de descrição e exemplos. Não existe mais coluna nem índice de "Triagem": `TriagemViraFluxo` os apagou.
- **Fora do diagrama**: entidades "além do MVP" (OperadorPlataforma, AuditoriaPlataforma, PlataformaMoodle, VinculoMoodle, LtiLancamento, TokenMcp, ConfiguracaoIa e ImagemInstituicao) são listadas em nota, para o anexo da change 8. A tabela legada `usuario_papel` é citada como legado sem uso (a API não a lê nem grava).
- Os 9 PNG são gerados em `docs/diagramas/`, e os 3 antigos são apagados.
- Os diagramas seguem o checklist de `docs-diagramas-uml` (D2), e os desvios do D7 são deste diagrama.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos: `docs/05-arquitetura-da-solucao.md` (seções de classes, enums e modelos) e `docs/README.md` (linha de desvio dos modelos ER); `src/diagramas/classes-*.puml`, `modelo-conceitual-*.puml` e `modelo-logico-*.puml` (3 de cada), com os PNG; saem `classes.puml`, `modelo-conceitual.puml` e `modelo-logico.puml` e os PNG deles.
- Depende de `docs-arquitetura-e-implantacao`: as duas editam o capítulo 05 e esta vem depois, para evitar conflito. A numeração das figuras sai do capítulo depois dessa change.
- Fontes: `Esclari.Api/Dados/**` do repositório `Bitforgee/Esclari` (conferido em `65fa99d`, última migration `20261206025627_CategoriaDescritaEAlternativas`); o snapshot `EsclariDbModelSnapshot.cs` é a autoridade para tabelas, colunas, índices e restrições, e as migrations não são fonte (uma desfaz a outra).
- Pronto quando:
  - Cada uma das 34 tabelas do MVP está em exatamente um `modelo-logico-*.puml` (as 9 restantes estão na nota), e cada entidade aparece nos 3 níveis.
  - Os nomes de tabela e de coluna do modelo lógico batem com o snapshot (verificação por script, 0 diferenças).
  - Os 9 PNG foram gerados e os 3 antigos apagados.
  - O texto do capítulo 05 não atribui ao banco o que é da API, e os UC, F, RF e BR citados foram relidos no capítulo 02.
- Risco: 34 tabelas não cabem numa figura legível. **Decidido** (o padrão assumido: dividir acima de cerca de 20 tabelas): 3 figuras por nível, por área. Se o dono preferir 2, é `/openspec-update-change` antes do apply.

## Dimensões

- Validação e limites: o modelo lógico mostra só o que o snapshot impõe (tipo, NOT NULL, `char(11)` do CPF, CHECK de turno, modalidade, ordem e prazo da etapa); os limites de descrição (300) e de exemplos (5 de 120) são da API e ficam no texto, e a situação da matrícula só é validada na importação.
- Falha parcial: n/a, o modelo é estático.
- Duplicatas: índices únicos, inclusive os parciais (CPF e e-mail por instituição, número do chamado, conversa por chamado, fluxo por categoria, rascunho único por fluxo, caminho padrão único, setor de liderança por curso e semestre, artigo por chamado de origem).
- Autorização: `instituicao_id` no modelo lógico; o filtro global e a recusa de gravar em outra instituição (RNF-21) são da API e ficam no texto.
- Concorrência: `xmin` no chamado (RNF-20) e os tokens de `versao_fluxo.publicada_em` e `push_saida.enviado_em`.
- Ciclo de vida dos dados: versões imutáveis (artigo, documento, fluxo) e eventos só de acréscimo.
- Dependência externa: `TrechoFonte.embedding` (pgvector, 1536 dimensões) depende do provedor de embeddings.
- Transições de estado: os enums de estado remetem aos diagramas de estados do capítulo 02 (Quadro 2.6) e o texto liga cada operação ao F que a executa.
- Observabilidade: n/a.
