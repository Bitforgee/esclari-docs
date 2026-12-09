# Design

## Context

Motivação e recorte: ver `proposal.md`. Este design fixa a fonte, o escopo das tabelas, a divisão em figuras, as regras de tradução do código para cada diagrama e as correções à proposta. Conferido em 09/12/2026.

**Fonte.** Repositório do produto `Bitforgee/Esclari`, clonado em `D:\Repos\esclari`, na `main` em `65fa99d`; última migration `20261206025627_CategoriaDescritaEAlternativas`. A autoridade para o banco é `Esclari.Api/Dados/Migracoes/EsclariDbModelSnapshot.cs` (o estado final), e não cada migration: uma migration posterior pode desfazer a anterior (`TriagemViraFluxo` apagou `setor.triagem`). Os métodos de domínio vêm das classes de `Dados/`, e `Dados/Mapeamento/` serve de conferência. O repositório do produto continua recebendo commits (o `HEAD` andou de `cd8a2df` para `65fa99d` durante este planejamento), então a tarefa 1.2 fixa a fonte de novo na hora do apply.

**Estado atual.** Os três diagramas são de outubro: 17 entidades, `aluno_curso`, `usuario_papel`, `regra_roteamento` e `setor.triagem`. Nada disso existe no banco de hoje. O banco tem **43 tabelas**; 34 entram nos diagramas (D1).

**Correções à proposta.** A leitura do código desmentiu pontos do `proposal.md`, que foi ajustado nos mesmos pontos:

| A proposta dizia | O código mostra | Evidência |
|---|---|---|
| "uma categoria padrão por instituição" é garantia do banco | Não há índice único em `categoria.padrao`; o único índice é `(instituicao_id, nome)`. A regra é da API: a categoria padrão não é renomeada nem desativada (`Categoria.Validar`) | snapshot, entidade `Categoria` |
| "uma Triagem por instituição" | `TriagemViraFluxo` (25/11) apagou `setor.triagem` e `ux_setor_triagem`. "Triagem" é só o nome do setor de partida que recebe o fluxo geral de "Não classificado" (RF-502) | `grep -c -i triagem EsclariDbModelSnapshot.cs` dá 0 |
| "contador de protocolo por instituição" | Confirmado, mas não é *sequence* do PostgreSQL: `instituicao.ultimo_numero_chamado` sobe por `UPDATE ... RETURNING` na abertura (`Chamados/Acoes/AbrirChamado.cs`), e `(instituicao_id, numero)` é único | `AbrirChamado.cs:20` |
| 32 entidades do MVP | São 34: faltavam `token_acesso` (link de uso único, RF-102) e `codigo_recuperacao` (os 10 códigos da verificação em duas etapas, RF-103) | RF-102, RF-103 "Desenvolvido" |
| `usuario_papel` "não usada" | A tabela, o `DbSet` e `Usuario.Papeis` existem, mas nada da API fora de `Dados/` lê ou grava | `grep 'UsuarioPapeis\|\.Papeis'` fora de `Dados/` acha só `EsclariDb.cs` e `Usuario.cs` |
| Limites como "descrição de 300 caracteres" no lógico | `categoria.descricao` é `text` e `exemplos` é `text[]`; 300 e 5 × 120 são validação da API. `matricula.situacao` não tem CHECK: ATIVA e INATIVA só valem na importação de CSV | snapshot; `Categoria.cs`; `CsvMatriculas.cs:65` |

## Goals / Non-Goals

**Goals:**

- Os três modelos descrevem o banco e o domínio do código na data da fonte: nenhuma tabela, coluna ou valor de enumeração que não exista, e nenhuma garantia da API atribuída ao banco.
- Cada tabela do snapshot está em exatamente um `modelo-logico-*.puml` ou entre as nove excluídas (D1).
- Cada figura cabe na largura da página sem perder a leitura.
- As referências a RF, BR, UC e F no texto do capítulo 05 batem com o significado atual no capítulo 02, e não só existem.

**Non-Goals:**

- Mudar o produto, o banco ou o capítulo 02. Divergência entre o código e os requisitos é reportada no registro do apply, não corrigida aqui.
- Modelar as nove tabelas excluídas: elas vão só para a nota, para o anexo da change 8.
- Documentar os tipos de apoio de `Dados/` que não são entidade (`Cpf`, `Validade`, `Recusa`, `DadosUsuario`).
- Outras seções do capítulo 05 (arquitetura, sequências, hospedagem): são de `docs-arquitetura-e-implantacao`. "Setor de triagem" nos capítulos 04, 07 e 08 e em `fluxo-principal.puml` fica com `docs-interface-e-template` e `docs-funcionalidades-e-testes`.
- Alterar `.claude/scripts/check-docs.mjs`: a regra CL1 já cobre `classes*.puml`.

## Decisions

### D1. Escopo: 34 das 43 tabelas

| Figura (área) | Tabelas | Nº |
|---|---|---|
| Acesso e cadastros | `instituicao`, `usuario`, `tipo_usuario`, `tipo_usuario_funcao`, `matricula`, `atendente_setor`, `token_acesso`, `codigo_recuperacao`, `setor`, `categoria`, `curso`, `resposta_pronta` | 12 |
| Conversa, chamado e envio | `conversa`, `mensagem_conversa`, `citacao_artigo`, `anexo_conversa`, `chamado`, `mensagem_chamado`, `anexo`, `evento_chamado`, `email_saida`, `subscricao_push`, `push_saida` | 11 |
| Conhecimento e fluxos | `artigo`, `versao_artigo`, `documento`, `versao_documento`, `trecho_fonte`, `aviso_validade`, `fluxo`, `versao_fluxo`, `caminho_fluxo`, `condicao_caminho`, `etapa_fluxo` | 11 |

**Excluídas (9), em nota.** `operador_plataforma`, `auditoria_plataforma` (console do operador), `plataforma_moodle`, `vinculo_moodle`, `lti_lancamento` (Moodle), `token_mcp` (MCP), `configuracao_ia` (IA por instituição) e `imagem_instituicao` (aparência) são "além do MVP" no Quadro 1.3; `usuario_papel` é legado sem uso (tabela acima). Em `instituicao`, as 11 colunas de aparência (nome curto, cor, textos de login e do assistente, contato) também ficam fora e são citadas na nota; ficam o `slug`, o `nome`, o `fuso`, `ativa`, `criada_em`, `ultimo_numero_chamado` e os 7 `prazo_*` (vazios valem os padrões do Quadro 2.11; o operador os sobrescreve, BR-J8).

### D2. Três figuras por nível, nove ao todo

34 tabelas passam do limite de cerca de 20 que a proposta assumiu. Chen com todas as entidades e losangos também não se lê, e a classes com 32 classes, atributos e operações menos ainda. Cada nível vira três figuras, uma por área do D1:

- `classes-acesso-e-cadastros`, `classes-conversa-e-chamado`, `classes-conhecimento-e-fluxos` (10, 11 e 11 classes; D3 explica por que são 32 classes para 34 tabelas);
- `modelo-conceitual-acesso-e-cadastros`, `-conversa-e-chamado`, `-conhecimento-e-fluxos`;
- `modelo-logico-acesso-e-cadastros`, `-conversa-e-chamado`, `-conhecimento-e-fluxos`.

Uma entidade de outra figura que uma ligação alcança é repetida só como referência: nas classes, a caixa com o nome e sem compartimentos; no conceitual, o retângulo com o identificador; no lógico, a tabela só com a PK e o estereótipo `<<outra figura>>`. O verificador da tarefa 4.4 conta só as declarações completas.

Os três arquivos e PNG antigos (`classes`, `modelo-conceitual`, `modelo-logico`) são apagados com os PNG (a etapa (a) do check falha se o `.puml` some e o PNG fica). A numeração é "Figura 5.N" a partir da última figura da seção anterior, conferida na tarefa 1.1; não se fixa 5.6 a 5.8.

**Alternativa recusada: uma figura por nível.** Ilegível a 16 cm. **Alternativa recusada: dividir só o lógico.** O critério "toda entidade aparece nos três diagramas" deixaria classes e conceitual ilegíveis. A divisão em dois grupos é uma troca simples de arquivos, feita por `/openspec-update-change` se o dono preferir.

### D3. Diagrama de classes: regras de tradução (checklist CL1 a CL6)

| No código | No diagrama |
|---|---|
| `long`, `int` | `Integer` |
| `bool`, `string` | `Boolean`, `String` |
| `DateTime`, `DateTimeOffset` | `DateTime`, declarado `<<dataType>>` |
| `DateOnly` | `Date`, declarado `<<dataType>>` |
| `Vector` (pgvector, 1536 dimensões) | `Vector`, declarado `<<dataType>>`; a dimensão vai em nota |
| `List<string>`, `string[]`, `List<long>` | `String [0..*]`, `Integer [0..*]`; opcional vira `[0..1]` |
| Classes de constantes (`EstadosChamado`, `Desfechos`, ...) | `<<enumeration>>` (D4) |
| Propriedade `*Id` (chave estrangeira) | não é atributo (CL5): é a ponta da associação, com papel (CL3) e multiplicidade (CL2) |
| Filhos que não existem sem o pai | composição (`*--`): mensagens, eventos, anexos, citações, versões, caminhos, condições, etapas |
| `instituicaoId`, em 31 classes | não desenhado; uma nota por figura ("toda classe, exceto Instituicao, pertence a uma Instituicao") em vez de 31 associações |
| `Xmin` (`uint`) | não é atributo de domínio; nota no Chamado, e a coluna aparece no lógico |
| Tabela de junção sem atributo próprio (`atendente_setor`) | associação N:N Usuario–Setor, e não classe (CL4 só vale com atributo) |
| `tipo_usuario_funcao` | atributo `funcoes : Funcao [0..*]` de TipoDeUsuario |
| `Validade` (computada na leitura, BR-C7) | atributo derivado `/situacao : SituacaoDaValidade` em Artigo e Documento; nunca gravada |
| Método que devolve `Recusa?` | operação sem tipo de retorno (CL6); a recusa fica no texto (BR-F1) |
| `CitacaoArtigo`: `trecho_fonte_id` ou `versao_artigo_id` | duas associações `[0..1]` e nota `{ao menos uma}` (`ck_citacao_artigo_fonte` é OR, não XOR) |
| `TrechoFonte`: versão de artigo ou de documento | duas associações `[0..1]` e nota `{exatamente uma}` (`ck_trecho_fonte_uma_versao`) |

**Operações.** Só entram as que vêm de um UC do Quadro 2.12 ou de uma transição do Quadro 2.6, no nome do método de `Dados/` (em minúsculas na primeira letra, como no diagrama de outubro). Mapa de partida, a conferir na tarefa 2.2 contra os dois quadros e a lista de UC (os números do capítulo 05 atual, como UC-302 para "assumir", são anteriores à reescrita dos casos de uso):

- Chamado: `assumir` (UC-302, F2), `responderComoAluno` (UC-207, F4), `responderComoEquipe` (UC-303, F2 e F3), `anotar` (UC-303), `resolver` (UC-305, F5), `confirmar` (UC-208, F7), `rejeitar` (UC-208, F6), `cancelar` (UC-209, F8), `encaminhar` (UC-306, F9), `subir` (UC-307 e UC-605, F10), `reclassificar` (UC-308), `marcarDuplicado` (UC-309, F11), `devolverAFila` (UC-502, F13), `fecharPorInatividade` (UC-604, F7), `lembrarAluno` (UC-602), `resolverPorFaltaDeResposta` (UC-603, F12), `marcarAtrasoAvisado` (UC-606).
- Conversa: `receberDoAluno`, `avaliar` e `encerrar` (UC-201), `transferir` (UC-203), `abandonar` (UC-601).
- Artigo: `novaVersao` (UC-401), `ativar` e `arquivar` (UC-402), `renovar` (UC-403). Documento: `novaVersao` (UC-404), `renovar` (UC-403), `arquivar`.
- Fluxo: `salvarRascunho` (UC-506) e `publicar` (UC-508). `descartarRascunho` existe no código, mas o capítulo 02 não tem UC para ele; fica fora do diagrama.
- Usuario: `definirSenha` (UC-102), `trocarSenha` (UC-104), `ativarDoisFatores` e `removerDoisFatores` (UC-103), `desativar` (UC-502; `reativar` existe no código, mas o capítulo 02 só descreve desativar, e fica fora do diagrama), `vincularSetores` e `definirTipo` (UC-501), `adicionarMatricula` (UC-504). TipoDeUsuario: `redefinir` (UC-503).
- Cadastros (Setor, Categoria, Curso, RespostaPronta): só criar e alterar (UC-505); ficam sem operação, e o texto diz isso.

**Tipos e enumerações aparecem num pacote "Tipos" no fim de cada figura**, só os que a figura usa, para não pulverizar caixas soltas.

### D4. Enumerações e o Quadro 5.1

Cada atributo tipado por enumeração aponta para uma `<<enumeration>>` declarada na figura da classe dona, só com o nome (sem o compartimento dos literais). Os valores ficam num único lugar, o Quadro 5.1, que ganha a coluna "Garantia" (o que o banco impõe e o que só a API valida). Os valores vêm das constantes de `Dados/`; o Quadro 5.1 antigo (`Papel`, `PUBLICADO`, `ESCALADA`, `RECUSADA`, `SETOR_FIXO`) é todo substituído.

| Enumeração (atributo) | Valores | Garantia |
|---|---|---|
| EstadoChamado (`chamado.estado`) | ABERTO, EM_ATENDIMENTO, AGUARDANDO_ALUNO, RESOLVIDO, FECHADO | API (Quadro 2.6) |
| MotivoFechamento (`chamado.motivo_fechamento`) | CONFIRMADO, CANCELADO, DUPLICADO, FECHADO_AUTOMATICAMENTE | API |
| OrigemCategoria (`chamado.origem_categoria`) | IA, ALUNO, ARTIGO, PADRAO | API |
| TipoMensagem (`mensagem_chamado.tipo`) | PUBLICA, NOTA | API |
| TipoEvento (`evento_chamado.tipo`) | CRIACAO, TRANSICAO, ATRIBUICAO, LEMBRETE, NOTA, RESPOSTA, ANEXO, ENCAMINHAMENTO, RECLASSIFICACAO, SUBIDA | API |
| DesfechoConversa (`conversa.desfecho`) | RESOLVIDA_AUTOATENDIMENTO, TRANSFERIDA, ENCERRADA_PELO_ALUNO, ABANDONADA | API |
| AutorMensagem (`mensagem_conversa.autor`) | ALUNO, ASSISTENTE | API |
| TipoDeResposta (`tipo_devolvido`, `tipo_final`) | `resposta`, `pergunta`, `sem_base`, `transferir`, `fora_do_escopo` (minúsculas no código) | API |
| EstadoArtigo (`artigo.estado`) | RASCUNHO, ATIVO, ARQUIVADO | API |
| EstadoDocumento (`documento.estado`) | ATIVO, ARQUIVADO | API |
| TipoDeItem (`aviso_validade.tipo`) | ARTIGO, DOCUMENTO | API |
| MarcoDeValidade (`aviso_validade.marco`) | EM_30_DIAS, EM_7_DIAS, VENCIDO | API |
| SituacaoDaValidade (derivada) | VIGENTE, VENCE_EM_BREVE, VENCIDO | não gravada (BR-C7) |
| SistemaDoTipo (`tipo_usuario.sistema`) | ALUNO, GESTOR, ATENDENTE; vazio nos tipos criados pela instituição | índice único parcial por instituição |
| Funcao (`tipo_usuario_funcao.funcao`) | os 13 códigos do Quadro 2.9 (não se repetem aqui) | API; único por tipo |
| SituacaoDaMatricula (`matricula.situacao`) | ATIVA, INATIVA | só a importação de CSV |
| Turno (`matricula.turno`) | MATUTINO, VESPERTINO, NOTURNO, INTEGRAL | CHECK `ck_matricula_turno` |
| Modalidade (`matricula.modalidade`) | PRESENCIAL, SEMIPRESENCIAL, EAD | CHECK `ck_matricula_modalidade` |
| AtributoDaCondicao (`condicao_caminho.atributo`) | CURSO, SEMESTRE, TURNO, MODALIDADE | CHECK `ck_condicao_caminho_atributo` |
| DestinoDaEtapa (`etapa_fluxo.destino`) | SETOR, COORDENACAO_CURSO, LIDERANCA_SEMESTRE | API |

### D5. Modelo lógico: só o que o snapshot diz

- As colunas, os tipos e o NOT NULL saem do snapshot (`HasColumnType`, `IsRequired`, `HasColumnName`), por um script descartável em `$CLAUDE_JOB_DIR/tmp`, e não de memória: `bigint`, `text`, `boolean`, `integer`, `timestamp with time zone`, `date`, `char(11)` (CPF), `char(64)` (hashes), `text[]`, `vector(1536)`. Nada de `varchar(n)` inventado, como o diagrama antigo fazia.
- A coluna `instituicao_id` aparece em cada tabela; a ligação com `instituicao` não é desenhada 33 vezes. O parágrafo diz isso, em vez de "uma ligação por chave estrangeira" sem exceção.
- Índices únicos (os compostos e os parciais) e CHECK aparecem numa seção do corpo da tabela, com o nome da restrição do snapshot: `ux_fluxo_categoria`, `ux_versao_rascunho`, `ux_caminho_fluxo_padrao`, `ux_setor_lideranca`, `artigo.origem_chamado_id` único parcial, `chamado.conversa_id` único (uma conversa, um chamado), `(instituicao_id, cpf)` e `(instituicao_id, email)` em `usuario`, `(instituicao_id, numero)` em `chamado` e `matricula`, e os demais.
- Concorrência: `chamado.xmin` (RNF-20), e `versao_fluxo.publicada_em` e `push_saida.enviado_em`, que o EF usa como token de concorrência. Busca vetorial: `trecho_fonte.embedding`, índice HNSW `vector_cosine_ops`, extensão `vector`.
- O que é da API não vira garantia do banco: o filtro global por instituição e a recusa de gravar em outra (RNF-21), a validação de CPF, os limites de descrição e exemplos da categoria, a situação da matrícula e as enumerações marcadas "API" no D4. O capítulo traz esse contraste em frase própria.
- Os nomes de tabela vêm do snapshot (`tipo_usuario` e `tipo_usuario_funcao` têm nome fora da regra do nome da classe).

### D6. Modelo conceitual (Chen)

Uma entidade por classe do D3, com o identificador sublinhado (`Id`, e `Numero` no Chamado, como hoje). Diferenças em relação ao lógico: sem colunas de chave estrangeira, a junção `atendente_setor` vira o relacionamento ATENDE (N:N), e `tipo_usuario_funcao` não aparece (é atributo multivalorado, dito na nota). Cada relacionamento leva a cardinalidade (mínimo, máximo) tirada da nulidade e da unicidade da chave estrangeira; relacionamentos entre as mesmas entidades levam o papel como nome (SOLICITA e ASSUME entre Chamado e Usuario; ENQUADRA e ENQUADRA_NA_ABERTURA entre Chamado e Categoria). `instituicao_id` também não é desenhado: uma nota única por figura.

### D7. Capítulo 05 e `docs/README.md`

- Reescrever as três seções do capítulo (classes, conceitual, lógico) com uma figura e um parágrafo por área, e o Quadro 5.1. A frase "notação de ER, não UML" continua antes das figuras do conceitual e do lógico.
- Reescrever o parágrafo do lógico, que hoje cita `aluno_curso`, `usuario_papel`, "gerado por sequência" e `setor.triagem` (RF-502), e a lista final de fontes `.puml`.
- Atualizar a linha de desvio do `docs/README.md` (`modelo-conceitual` e `modelo-logico`) para os nomes novos. Não há desvio novo: o diagrama de classes segue o checklist inteiro (D3), e a divisão em áreas é de leitura, não de notação.
- Registrar a nota das nove excluídas num parágrafo do capítulo 05, com a frase de que elas ficam para o anexo da change 8.

### D8. Verificação

Além do check obrigatório (`node .claude/scripts/check-docs.mjs`, que roda o CL1 nos `classes-*.puml`), as tarefas usam scripts descartáveis em `$CLAUDE_JOB_DIR/tmp` e `grep`:

- tabelas: os `entity` completos dos `modelo-logico-*.puml` contra os `ToTable(...)` do snapshot menos as nove excluídas; esperado: diferença 0 nos dois sentidos, e 34 tabelas;
- colunas: as colunas de cada tabela contra o snapshot (nome, tipo, NOT NULL); esperado: 0 diferenças;
- valores: as enumerações do Quadro 5.1 contra as constantes de `Dados/`;
- CL1 além do check: `grep -nE ': (long|uint|ulong|float|double)\b|DateOnly|List<|\[\]' src/diagramas/classes-*.puml` não acha nada;
- referências: cada UC, F, RF e BR citado no texto novo foi relido no capítulo 02, porque a etapa (d) do check só prova que o ID existe.

## Risks / Trade-offs

- **O capítulo 05 muda sob esta change** (`docs-arquitetura-e-implantacao` também o edita) → a tarefa 1.1 só libera o resto depois de reler o capítulo; a numeração das figuras sai dele.
- **A fonte anda** (o `HEAD` do produto já mudou uma vez) → a tarefa 1.2 fixa o commit e a última migration; se aparecer migration nova, as listas do D1 e os scripts do D8 rodam de novo.
- **PlantUML pode renderizar mal** (`package` com enumerações, composição, `@startchen` com 10 a 12 entidades) → cada PNG é aberto e conferido; se uma figura continuar ilegível a 16 cm, divide-se em duas, com o D2 atualizado, e não se esconde elemento.
- **Referência velha no texto** (UC-302 "assumir" etc.) → mapa do D3 conferido na tarefa 2.2 contra os Quadros 2.6 e 2.12, e a conferência do D8.
- **Valor de enumeração diferente nos dois lugares** → os valores moram só no Quadro 5.1, e o D8 compara com o código.
- **Nove figuras no lugar de três** → o D2 é uma decisão revisável; trocar para duas por nível mexe só nos arquivos e nas tarefas 3 a 5.

## Migration Plan

Só documentação. Sem migração. Reverter é `git revert` do commit, que devolve os três `.puml` e os três PNG antigos e remove os novos.

## Open Questions

Nenhuma muda as tarefas.

- O número das figuras no capítulo 05 depende de `docs-arquitetura-e-implantacao` e é decidido na tarefa 1.1.
- Estender a regra CL1 do check para `long`, `DateOnly` e `List<` (hoje só `string`, `bool`, `int`, `float`, `void` e `DateTime`). Fica fora desta change: o D8 cobre com `grep`.
