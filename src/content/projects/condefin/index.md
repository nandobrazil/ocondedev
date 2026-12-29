---
name: CondeFin
tagline: App de controle financeiro que funciona sem internet, com assinatura opcional. Está na App Store.
signText: finanças pessoais, na App Store
category: lab
status: live
period: 2026 – hoje
role: App, backend e publicação
stack:
  - React Native
  - Expo
  - TypeScript
  - Supabase
  - NativeWind
links:
  site: https://condefin.oconde.dev
  store: https://apps.apple.com/app/id6760158274
cover: ./desktop.webp
mobile: ./mobile.webp
featured: 6
order: 9
---

## O problema

Eu queria um app de finanças que funcionasse no avião e sincronizasse quando voltasse o sinal, sem assinatura obrigatória e sem vender meus dados.

## O que eu construí

Um app em Expo que grava tudo no aparelho e sincroniza com o Supabase quando há conexão. O básico é grátis e a assinatura é opcional. Está na App Store, e a página de apresentação e os textos legais ficam em condefin.oconde.dev.

## Decisões

- Supabase no lugar de um backend próprio, para publicar antes e operar menos.
- Atualizações OTA pelo EAS: correção pequena chega sem passar pela revisão da loja.
- Ficha da loja, capturas e textos legais versionados no repositório, junto do código.
