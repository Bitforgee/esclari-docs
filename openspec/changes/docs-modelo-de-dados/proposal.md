# Proposal

## Why

O diagrama de classes e os modelos conceitual e lógico do capítulo 05 têm 13 a 17 entidades pensadas em outubro (RegraRoteamento, `usuario_papel`, Artigo "publicado"). O banco real tem instituição em toda tabela, tipos de usuário, matrículas, fluxos versionados, documentos com trechos vetorizados, citações e filas de e-mail e push. Esta change reescreve o modelo de dados a partir das entidades em `Esclari.Api/Dados/`.

## What Changes

- **Diagrama de classes** (`classes.puml`) reescrito com as entidades e os enums do MVP:
  - Usuários e matrículas: Instituicao, Usuario, TipoDeUsuario, FuncaoDoTipo, Matricula, AtendenteSetor.
  - Cadastros: Setor, Categoria, Curso, RespostaPronta.
  - Conversa: Conversa, MensagemConversa, CitacaoArtigo, AnexoConversa.
  - Chamado: Chamado, MensagemChamado, Anexo, EventoChamado.
  - Conhecimento: Artigo, VersaoArtigo, Documento, VersaoDocumento, TrechoFonte, AvisoValidade.
  - Fluxos: Fluxo, VersaoFluxo, CaminhoFluxo, CondicaoCaminho, EtapaFluxo.
  - Envio: EmailSaida, SubscricaoPush, PushSaida.
  - Os métodos de domínio do Chamado e do Artigo aparecem como operações.
- **Quadro de enums** (Quadro 5.1) com os valores reais: estados, motivos de fechamento, desfechos, tipos de mensagem, tipos de evento, origem da categoria, destino da etapa, atributo da condição, turno, modalidade, situação da matrícula, estado do artigo e do documento, validade.
- **Modelo conceitual** (`modelo-conceitual.puml`, notação de Chen) e **modelo lógico** (`modelo-logico.puml`, pé de galinha) reescritos, com as garantias do banco: `instituicao_id` com filtro global, contador de protocolo por instituição, unicidade de CPF por instituição, um fluxo por categoria, uma categoria padrão e uma Triagem por instituição, e `xmin` para concorrência.
- **Fora do diagrama**: entidades "além do MVP" (OperadorPlataforma, AuditoriaPlataforma, PlataformaMoodle, VinculoMoodle, LtiLancamento, TokenMcp, ConfiguracaoIa e ImagemInstituicao) são listadas em nota, para o anexo da change 8. A tabela legada `usuario_papel` é citada como não usada.
- Os 3 PNG são gerados de novo em `docs/diagramas/`.
- Os diagramas seguem o checklist de `docs-diagramas-uml` (D2), e os desvios do D7 são deste diagrama.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos: `docs/05-arquitetura-da-solucao.md` (seções de classes, enums e modelos); `src/diagramas/classes.puml`, `modelo-conceitual.puml` e `modelo-logico.puml`, com os PNG.
- Depende de `docs-arquitetura-e-implantacao`: as duas editam o capítulo 05 e esta vem depois, para evitar conflito.
- Fontes: `Esclari.Api/Dados/**` (entidades e configurações do EF) e as migrations, para nomes de tabela e coluna, índices e restrições.
- Pronto quando:
  - Toda entidade do MVP em `Dados/` aparece nos 3 diagramas, ou está justificada na nota.
  - Os nomes de tabela do modelo lógico batem com as migrations.
  - Os 3 PNG foram gerados de novo.
- Risco: o modelo lógico completo pode ficar ilegível numa figura só. **Pergunta em aberto**: dividir em 2 ou 3 figuras por área (acesso e cadastros; conversa e chamado; conhecimento e fluxos)? O padrão assumido é dividir se passar de cerca de 20 tabelas.

## Dimensões

- Validação e limites: tamanhos e restrições de coluna relevantes (CPF, descrição da categoria, exemplos) no modelo lógico.
- Falha parcial: n/a, o modelo é estático.
- Duplicatas: índices únicos (CPF por instituição, número do chamado, conversa por chamado, fluxo por categoria).
- Autorização: `instituicao_id` e o filtro global no modelo lógico.
- Concorrência: `xmin` no chamado.
- Ciclo de vida dos dados: versões imutáveis (artigo, documento, fluxo) e eventos só de acréscimo.
- Dependência externa: `TrechoFonte.embedding` (pgvector, 1536 dimensões) depende do provedor de embeddings.
- Transições de estado: os enums de estado são referenciados aos diagramas de estados da change 2.
- Observabilidade: n/a.
