---
name: Radar
tagline: Acompanha uptime, logs e erros dos meus apps e me avisa quando algum quebra.
signText: uptime, logs e erros dos meus apps
category: product
status: live
period: 2026 – hoje
role: Produto, código, infra e operação
stack:
  - SvelteKit
  - TypeScript
  - PostgreSQL
  - Drizzle
  - OpenTelemetry
  - Starlight
  - Kubernetes
links:
  docs: https://radar.oconde.dev/docs/
  status: https://status.oconde.dev/radar
  package: https://www.npmjs.com/package/@oconde/radar
cover: ./desktop.webp
mobile: ./mobile.webp
gallery:
  - src: ./source-context.webp
    caption: Docs do trecho de código que acompanha cada erro
  - src: ./status.webp
    caption: Página pública de status, uma por projeto
  - src: ./sdk-nestjs.webp
    caption: Guia de instalação no NestJS
featured: 2
order: 2
---

## O problema

Tenho mais de uma dúzia de apps no ar, em duas VPS. Quando um quebrava, às vezes sobrava um log no pod, às vezes chegava um e-mail genérico, e às vezes eu nem ficava sabendo. As ferramentas prontas cobram por volume ou por host, e eu queria que os agentes de IA que uso na operação também conseguissem ler esses dados.

## O que eu construí

Um painel para todos os projetos. Ele reúne monitores de uptime com página pública de status, logs com busca por texto, nível e requisição, e traces OpenTelemetry. Os erros são agrupados por assinatura e mostram o trecho exato do código e a release em que apareceram. O painel avisa por e-mail ou push no celular quando algo cai, quando uma tarefa agendada deixa de rodar ou quando os erros passam de um limite.

O Radar também tem um servidor MCP, por onde o Claude lê erros, logs e traces ao investigar um incidente, e um guia de instalação para cada stack. Os SDKs cobrem Node.js e NestJS, Python, e .NET do Framework 3.5 ao .NET 10.

## Decisões

- A ingestão roda separada do painel. O app do cliente continua mandando eventos mesmo enquanto o painel está em deploy.
- O SDK nunca derruba quem o usa: sem dependências, envio em lote com backoff, e qualquer exceção interna vira no máximo um log.
- Docs públicas em Starlight e status pages públicas por projeto, porque o Radar vigia inclusive a si mesmo.
- Agrupamento de erros por assinatura estável, não por mensagem, para a mesma falha com IDs diferentes não virar cem ocorrências.

## Números

Seis projetos monitorados, três SDKs, dois canais de alerta, quatro páginas de status públicas.
