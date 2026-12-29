---
name: CondePromo
tagline: Encontra promoções no Mercado Livre, espera a minha aprovação e publica no Telegram com link de afiliado.
category: lab
status: frozen
period: 2025 – 2026
role: Produto, código e operação
host: promo.oconde.dev
stack:
  - NestJS
  - SvelteKit
  - PostgreSQL
  - Redis
  - Cloudflare Workers
  - MCP
  - Agentes Claude
links: {}
cover: ./desktop.webp
mobile: ./mobile.webp
order: 11
---

## O problema

Achar promoção de verdade no meio de milhares de anúncios, confirmar que o produto é o que diz ser e publicar com link de afiliado na hora certa dá trabalho todo dia, e eu cansava em uma semana.

## O que eu construí

Eu configuro grupos de busca por categoria, palavra-chave e frequência. O pipeline confirma qual é o produto, lê os sinais oficiais do Mercado Livre e passa cada candidato por agentes revisores, que dão uma opinião. Quem aprova é o operador, no cartão, e a oferta sai no canal do Telegram com link curto. Os agentes recebem o contexto inteiro num único GET, e há um servidor MCP só de leitura.

## Decisões

- O pipeline funciona sem modelo nenhum. A IA é opcional e só opina sobre os candidatos.
- Revisor com janela de 30 minutos e rejeição terminal, congelado para medir contra a base antes de calibrar.
- O produto para clientes está congelado desde outubro de 2026; o painel segue servindo o operador, e a cobrança por Stripe espera o primeiro cliente real.
