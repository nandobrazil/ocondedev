---
name: AnunciaBem
tagline: ERP para lojas de celulares, com estoque por IMEI, frente de caixa, financeiro e assistência técnica.
signText: ERP para lojas de celulares
category: product
status: live
period: 2025 – hoje
role: Produto, código, infra e operação
stack:
  - NestJS
  - Angular
  - PostgreSQL
  - Prisma
  - SvelteKit
  - Cloudflare Workers
  - Redis
  - Kubernetes
links:
  site: https://anunciabem.com.br
cover: ./desktop.webp
mobile: ./mobile.webp
gallery:
  - src: ./pos.webp
    caption: Frente de caixa. O aparelho entra pelo IMEI e a capa pelo código de barras, e a venda reserva o estoque até ser finalizada (dados de demonstração).
  - src: ./devices.webp
    caption: Aparelhos por IMEI, com condição, bateria, custo e lucro previsto. Custo e lucro só aparecem para quem tem a permissão.
  - src: ./repair-order.webp
    caption: Ordem de serviço com checklist de entrada, orçamento e o andamento que o cliente acompanha e aprova por um link.
  - src: ./reports.webp
    caption: Relatórios de faturamento, lucro, margem, caixa e contas em aberto. Cada número abre a lista que o compõe.
  - src: ./inventory.webp
    caption: Estoque por loja com custo médio ponderado, por quantidade ou por unidade.
featured: 1
order: 1
---

## O problema

Loja de celular vende o mesmo modelo por preços diferentes: cada aparelho tem IMEI, condição, bateria e custo próprios. Muita loja controla isso numa planilha, anota no papel o usado que entra na troca e deixa o conserto em outro sistema. Sistema de varejo genérico conta celular por quantidade, como se fosse capinha, e o lojista fica sem saber quanto lucrou em cada aparelho.

## O que eu construí

A primeira versão publicava o catálogo da loja numa vitrine e na OLX. Em novembro de 2026 reconstruí o AnunciaBem como um ERP para lojas de celulares, sobre uma plataforma multi-vertical, e coloquei no ar com a primeira loja usando.

O aparelho entra pelo IMEI, com condição, bateria e custo, sozinho ou numa compra com o frete rateado. A capa e o acessório entram por quantidade, com custo médio. A frente de caixa vende com pagamento dividido, troco e crediário, e aceita o usado do cliente como parte do pagamento. O caixa da loja tem abertura, sangria e fechamento conferido. Contas a pagar, contas a receber e fluxo de caixa são gerados pelas vendas e compras. Garantia e recibo saem da venda, e o texto deles não muda depois.

A assistência técnica abre a ordem de serviço com checklist, envia o orçamento que o cliente aprova por um link, baixa as peças do estoque e cobra a entrega como uma venda. A vitrine de cada loja mostra só o que tem em estoque. O sistema também tem equipe com papéis, auditoria de cada alteração, chaves de API e um servidor MCP.

## Decisões

- O livro de movimentações do estoque nunca é alterado: um gatilho no Postgres recusa `UPDATE`, e só o módulo de estoque escreve nele, o que o teste de arquitetura cobra. Corrigir é lançar o contrário. Quando o primeiro lojista pediu para corrigir o IMEI de uma entrada e desfazer uma baixa, a correção virou estorno mais entrada nova, sem abrir exceção, e um gatilho novo exige que o estorno espelhe exatamente o movimento original.
- O código é dividido em camadas cobradas por teste de arquitetura: o núcleo não conhece o negócio, e o negócio não conhece celular. Venda, estoque e documentos declaram portas, e o vertical de celulares se pendura nelas. Não existe lista de exceções.
- Toda operação nasce como ferramenta MCP, com os mesmos escopos da tela, e o caso de uso não depende de HTTP. Ver custo é uma permissão à parte: sem ela, a API omite custo e lucro para a tela, para a chave de API e para a IA.
- Dinheiro é sempre `Decimal`, comparado e somado pelos métodos, nunca com `+` ou `Number()`.
- Um único Worker da Cloudflare serve a vitrine de todas as lojas em `*.anunciabem.shop` e valida cada resposta da API contra um contrato em Zod.
- Reconstruí com agentes de IA, uma etapa por vez, e só passei para a seguinte depois de aprovar a anterior. Trato a documentação do repositório como parte do sistema, porque o agente segue doc errada sem desconfiar.
- No corte de produção, o banco da primeira versão ficou num schema separado para permitir a volta, e o deploy é manual por decisão minha.

## Números

157 ferramentas MCP, 822 testes de ponta a ponta contra um Postgres real, 871 de unidade e de arquitetura, 358 de componente e o fluxo principal no navegador a cada push.
