# Proposal

## Why

O protótipo visual (HTML, CSS e JS com Bootstrap, publicado no GitHub Pages) era uma versão antiga do que o Esclari é hoje, e o endereço dele (`bitforgee.github.io/prototipo-v1-one`) não está mais no ar. Mesmo assim, a documentação ainda o cita como etapa de validação, como histórico de testes e como ambiente dos testes de usabilidade, com um link que não abre. Além disso, os slides finais do pitch existem (no Drive do dono, pasta "0 Inbox": `esclari-pitch.pdf`, de novembro de 2026, e `pitch-esclari-v3.pdf`, de 09/12/2026), e o capítulo 12 ainda os lista como "[a preencher]".

## What Changes

- **Sai da documentação** tudo o que apresenta o protótipo como artefato disponível: o link do GitHub Pages, as seções "Protótipo (histórico)" dos capítulos 04, 06 e 07, "Testes do protótipo (histórico)" do capítulo 08 e "Histórico do protótipo" do capítulo 09 (com os Quadros 8.13, 8.14 e 9.3 em diante), as linhas do protótipo no Quadro 5.2 e na hospedagem do capítulo 05, o "Acesso rápido (protótipo)" do `README.md`, e a menção ao protótipo como base dos testes de usabilidade (capítulos 10 e 11, que passam a falar do Esclari).
- **Ficam**, como registro datado do que aconteceu: os relatórios periódicos, as pesquisas copiadas sem alteração, o `acompanhamento/` e a versão 1 arquivada. No capítulo 03 (metodologia) fica só a frase de histórico de que a primeira versão foi um protótipo, substituído pelo produto, e as linhas do cronograma de outubro.
- **Capítulo 12** ganha a seção de slides do pitch, com os dois arquivos e o que cada um cobre, preenche o endereço da aplicação com o que os slides dizem, e perde a seção e a linha de vídeo do protótipo.
- **Não se apagam arquivos.** `src/prototipo/`, `docs/figuras/telas/` e `presentation/2026-10-14-prototipo-inicial/` continuam no repositório; só deixam de ser citados nos textos de leitura, ou passam a ser citados como "versão antiga, fora do ar". Apagá-los fica para uma decisão do dono.
- A etapa (c) do check (protótipo alterado) continua valendo, porque a pasta continua existindo.

## Capabilities

### New Capabilities

Nenhuma. A change só altera documentação; `.openspec.yaml` tem `skip_specs: true`.

### Modified Capabilities

Nenhuma.

## Impact

- Arquivos: `docs/01` a `docs/12`, `README.md`, `docs/README.md`, `src/README.md`, `AGENTS.md` (só a menção ao GitHub Pages) e esta pasta.
- Fonte dos slides: Drive do dono, lidos com o conector do Google Drive, só leitura. Os PDFs não são copiados para o repositório (4,8 MB cada; o conector devolve só texto). O capítulo cita os arquivos pelo nome e deixa o link como pendência do grupo, porque `pitch-esclari-v3.pdf` está privado.
- Pronto quando:
  - `grep -rniE 'bitforgee\.github\.io|prototipo-v1-one' docs README.md src/README.md AGENTS.md` só acha os relatórios, as pesquisas e o histórico de repositórios do capítulo 03 (e nenhum link do GitHub Pages);
  - nenhum capítulo cita `src/prototipo/` como algo a rodar;
  - todo "Quadro N.M" e todo link relativo citados existem;
  - o check termina em `CHECK OK`.

## Dimensões

- Validação e limites: n/a, a change só remove e reorganiza texto. A conferência cobre links e quadros citados sem definição.
- Falha parcial: n/a, não há operação em etapas.
- Duplicatas: n/a, nenhum dado novo.
- Autorização: n/a. O conector do Drive é só leitura, e nada é compartilhado ou publicado.
- Concorrência: n/a, um único autor por arquivo (dois agentes, arquivos disjuntos).
- Ciclo de vida dos dados: os arquivos do protótipo ficam no repositório e no histórico do git; nada é apagado. `docs/requisitos-abnt-v1/` fica intacto.
- Dependência externa: o link do GitHub Pages está fora do ar; os slides vêm do Drive e ficam sem link até o dono compartilhá-los. **Pergunta em aberto**: apagar `src/prototipo/`, `docs/figuras/telas/` e os slides de 14/10? Padrão assumido: manter.
- Transições de estado: n/a.
- Observabilidade: n/a.
