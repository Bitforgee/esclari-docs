# Proposal

## Why

O capítulo 02 é a fonte dos requisitos citados nos demais capítulos, mas ainda descreve o MVP de outubro. Perfis fixos, regra de roteamento categoria→setor, desfechos "escalada/recusada", notificação só por e-mail e artigo "publicado" não correspondem mais ao código. Esta change reescreve a primeira metade do capítulo (perfis, requisitos, regras e estados) dentro do recorte de MVP definido em `docs-base-esclari`.

## What Changes

- **Perfis e acesso** (Quadro 2.1): Aluno, Atendente, Líder de semestre, Gestor e o Sistema (agendador), mais os sistemas externos (provedor de IA, SMTP, Web Push). Tipos de usuário com as 13 funções (`Funcoes.cs`, AD-076 e AD-080), papel no chamado calculado (ALUNO, ATENDENTE, LIDER, LEITURA) e visibilidade restrita do líder (AD-041). O Operador da plataforma vai para o anexo.
- **RF** reescritos e renumerados, nos grupos: acesso (CPF, primeiro acesso, 2FA, sessão de 1 h / 8 h), assistente (RAG, conferência, `sem_base`, `fora_do_escopo`, anexos na conversa, "Falar com atendente", escolha do assunto e da matrícula), chamado (`ESC-NNNNNN`, origem da categoria, resumo da IA), atendimento (assumir, responder, nota, aguardar aluno, encaminhar, subir, reclassificar, duplicado, respostas prontas, `chamados.intervir`), fluxos (caminhos, condições, etapas, prazos, rascunho, publicação, testar), conhecimento (artigo ativo, versões, documentos PDF, validade de 12 meses, artigo a partir de chamado), administração (usuários, tipos, importação CSV de 7 ou 9 colunas, cadastros) e indicadores (os 14, busca e CSV sem dados pessoais).
- **RNF** reescritos: stack real; 360–1920 px, com barra inferior abaixo de 768 px; aviso de IA e mascaramento de e-mail e números antes do envio; LGPD (CPF fora do CSV e dos artigos, líder sem transcrição); limites por minuto; anexos de até 10 MB conferidos pelo conteúdo; o RNF-08 passa a dizer "Moodle fora do MVP"; o RNF-09 é reescrito com e-mail, push e tempo real (pergunta em aberto da change 1).
- **Regras de negócio** (Quadro 2.5) reorganizadas, mantendo o prefixo `BR-` e os grupos por letra, e acrescentando: fluxos e subida, prazos, validade e categoria (ordem ALUNO → IA → ARTIGO → PADRAO).
- **Transições do chamado** (Quadro 2.6) atualizadas com duplicado, subida, resolução automática em `AGUARDANDO_ALUNO`, volta a `ABERTO` quando o responsável é desativado e rejeição para `ABERTO` quando o responsável está inativo. Cancelado e duplicado são motivos de fechamento, não estados.
- **Prazos** em quadro novo: os 7 prazos padrão (`Prazos.cs`), sobrescrevíveis por instituição.
- **Indicadores** (Quadro 2.7) alinhados aos 14 do código.
- **Diagramas PlantUML**:
  - `estados-chamado.puml`: revisado.
  - `estados-artigo.puml`: novo (rascunho → ativo → arquivado, mais a validade calculada vigente/vence em breve/vencido).
  - `estados-conversa.puml`: novo (aberta → resolvida no autoatendimento, transferida, encerrada pelo aluno ou abandonada).
  - Os PNG são gerados em `docs/diagramas/`.
- **Mapa de IDs antigos → novos** em quadro próprio, substituindo o Quadro 2.3. As citações de RF, RNF e BR nos capítulos 01, 04, 05, 07, 08 e no `README.md` são trocadas **mecanicamente** nesta change, para o repositório não ficar com IDs quebrados. A prosa desses capítulos só é reescrita nas changes 4 a 7.
- **Fora desta change**: os casos de uso (Quadros 2.9 a 2.31 e `casos-de-uso.puml`), que ficam para a change 3.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; os requisitos do produto ficam no capítulo 02, e não em specs do OpenSpec (ver `docs-base-esclari`). `.openspec.yaml` recebe `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos:
  - `docs/02-especificacao-do-projeto.md`, das seções até o Quadro 2.8.
  - Troca de IDs em `docs/01`, `04`, `05`, `07`, `08` e `README.md`.
  - `src/diagramas/estados-chamado.puml`, `estados-artigo.puml` e `estados-conversa.puml`, com os PNG.
- Depende de `docs-base-esclari` (nome, recorte e fontes de verdade).
- Fontes:
  - `Esclari.Api/Chamados/Permissao/PermissoesChamado.cs`, `Dados/Chamados/Chamado.cs`, `Dados/Usuarios/Funcoes.cs` e `Prazos.cs`.
  - `Assistente/Respostas/MontarPrompt.cs` e `Conferencia.cs`.
  - `openspec/decisoes.md` e as specs `classificacao-do-pedido` e `matriculas`.
- Pronto quando:
  - Todo RF, RNF e BR antigo aparece no mapa, como mantido, renumerado ou removido.
  - Uma busca por IDs antigos fora do cap. 02 e de `requisitos-abnt-v1/` não retorna nada.
  - Os 3 PNG foram gerados de novo.

## Dimensões

- Validação e limites: cobertos pelos RNF de anexos, CSV, tamanho do texto do assistente e limites por minuto.
- Falha parcial: coberta pelas BR de importação CSV ("qualquer erro, nada é gravado") e pela falha do provedor de IA (`sem_base`, sem fallback).
- Duplicatas: chamado duplicado (motivo `DUPLICADO`) e transferência idempotente.
- Autorização: matriz ação × papel × estado e funções por tipo de usuário.
- Concorrência: conflito por versão do chamado (`xmin`), registrado como RNF.
- Ciclo de vida dos dados: histórico só de acréscimos, bucket de arquivos sem exclusão, validade do conhecimento. **Pergunta em aberto**: a retenção exigida pelo MEC continua pendente; o padrão é manter o texto como "pendente".
- Dependência externa: OpenAI como padrão. **Pergunta em aberto**: o aceite LGPD da UNIVAG para a OpenAI (art. 33) ainda está pendente; o padrão é registrá-lo como restrição.
- Transições de estado: Quadro 2.6 e os diagramas de estados do chamado, do artigo e da conversa.
- Observabilidade: n/a para requisitos funcionais; os indicadores cobrem a medição do piloto.
