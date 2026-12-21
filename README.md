# Relatório diário de recompra de títulos

Excel consolidado e enviado por e-mail às áreas financeiras, gerado dentro do ServiceNow.

**Situação:** Em operação · **Área:** Automação de processos

![Protótipo](tela.png)

## Problema
Acompanhar as solicitações exigia abrir requisição por requisição.

## Solução
- Uma linha por título, com dados da requisição, tarefas e aprovações
- Planilha gerada em SpreadsheetML, com tipos de data e número
- Plano B de leitura quando o MRVS vem vazio
- Envio diário para as áreas envolvidas

## Como funciona
```mermaid
flowchart LR
  R[(Requisições)] --> C[Consolidação por título] --> X[Excel] --> E[E-mail diário]
```

## Tecnologias
Script de servidor · sys_email · GlideSysAttachment · SpreadsheetML

## Neste repositório
- `prototipo.html`: protótipo navegável no navegador (baixe e abra)
- `celula-excel.js`: trecho resumido da técnica

> Projeto desenvolvido na Agro Amazônia. Telas recriadas para portfólio no padrão visual do ConectAA, com dados fictícios; trechos de código, quando há, foram reescritos e resumidos e não são o código de produção.
