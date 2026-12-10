# Instruções de utilização

Esta pasta do Esclari (BitForge) guarda as fontes dos diagramas. O código do produto (API e front-end) fica no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari).

| Pasta | Conteúdo | Situação |
| --- | --- | --- |
| [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari) | API e front-end do produto | Fora deste repositório |
| [`src/diagramas/`](./diagramas/) | Fontes PlantUML (`.puml`) dos diagramas da documentação; as imagens PNG ficam em [`docs/diagramas/`](../docs/diagramas/) | 29 diagramas |

Todos os comandos abaixo rodam a partir da raiz do repositório.

## Código do produto

A API e o front-end ficam no repositório [Bitforgee/Esclari](https://github.com/Bitforgee/Esclari), com as instruções de execução e de teste no README dele.

## Diagramas

O PNG de cada diagrama fica em [`docs/diagramas/`](../docs/diagramas/), com o mesmo nome da fonte, e não se edita à mão: muda-se o `.puml` e gera-se o PNG de novo, no PlantUML local (porta 8085; ver o [índice da documentação](../docs/README.md)):

```bash
curl -X POST --data-binary @src/diagramas/<nome>.puml -H "Content-Type: text/plain; charset=utf-8" http://localhost:8085/png -o docs/diagramas/<nome>.png
```

# Histórico de versões

## [0.3.0] - 20/10/2026

### Adicionado

- Protótipo visual em `src/prototipo/`, trazido do repositório `prototipo-v1-one` (commit `e10c6d3`, a versão que estava publicada).

### Alterado

- Back-end e front-end movidos para `src/backend/` e `src/frontend/`, no modelo de projeto integrador da PUC Minas. <!-- nome-antigo: histórico -->

## [0.2.0] - 16/10/2026

### Adicionado

- API REST em ASP.NET Core (.NET 10) com `GET /health`, documento OpenAPI em desenvolvimento e 4 testes de integração.
- Pasta do front-end, ainda sem código.

## [0.1.0] - 13/10/2026

### Adicionado

- Protótipo visual navegável, a primeira versão do grupo (hoje fora do ar, substituída pelo produto).
