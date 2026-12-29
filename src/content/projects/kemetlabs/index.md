---
name: KemetLabs
tagline: Servidor privado de Old School RuneScape com tema egípcio, com cliente, launcher e site próprios.
signText: servidor de Old School RuneScape, em prévia
category: product
status: preview
period: 2026 – hoje
role: Produto, código, infra e operação
stack:
  - Kotlin
  - Java
  - SvelteKit
  - TypeScript
  - PostgreSQL
  - Kubernetes
  - Stripe
links:
  site: https://kemet.ps
cover: ./desktop.webp
mobile: ./mobile.webp
gallery:
  - src: ./wiki.webp
    caption: Wiki do servidor, com 98 páginas em nove categorias e busca no texto de todas elas.
  - src: ./hiscores.webp
    caption: Ranking por habilidade, chefe e pista, separado por taxa de XP e tipo de conta, atualizado logo depois que o jogador sai.
featured: 4
order: 4
---

## O problema

Old School é bom de jogar com os amigos, mas o jogo original cobra semanas de repetição antes de chegar ao que interessa. Eu queria a revisão 242 inteira, com três taxas de XP e os grandes desafios do jogo em instância particular, para jogar sozinho ou com os amigos. E queria um servidor que não caísse por causa de um número errado.

## O que eu construí

O servidor roda sobre o OpenRune, com um plugin próprio em Kotlin para todo o conteúdo novo e uma camada sobre o cache com itens, interfaces, mapas, NPCs e as tabelas de drop que o engine deixava sem. As mudanças no engine são patches numerados sobre um commit fixado.

Do lado do jogador há um cliente próprio (o RuneLite com marca e plugins próprios), um launcher que baixa, confere e abre o cliente no Windows e no Mac, e um site em SvelteKit com cadastro, fórum, ranking, wiki, loja com Stripe e votos. Do lado da staff, um painel só pela VPN, com login em duas etapas, e um servidor no Discord que recebe os updates sozinho. Produção em Kubernetes numa VPS, com o cadastro aberto desde novembro de 2026 e o lançamento oficial a caminho.

## Decisões

- Todo número de balanceamento (preço, chance, recompensa, vida de chefe) vive em JSON validado ao carregar. Valor inválido desliga só aquele sistema, com erro no log, e cai num padrão seguro: um número errado nunca derruba o servidor.
- O painel da staff nunca escreve o estado do jogo. Kick, mute, ban e item entram numa fila que o próprio jogo executa.
- O deploy por tag escolhe o modo sozinho: sem mudança no jogo, sobe só o site e o painel em cerca de três minutos, sem tirar ninguém do jogo. Com mudança, reinicia o servidor com contagem regressiva para os jogadores.
- O changelog é um arquivo só, publicado no site, no launcher, no fórum e no Discord, com os prints do teste.
- Um agente de IA abre o cliente num contêiner e joga para testar cada entrega, e publica os prints no canal de desenvolvimento do Discord.

## Números

57 pacotes e cerca de 700 arquivos Kotlin no plugin, 154 patches sobre o engine, 121 tabelas de drop novas e 98 páginas de wiki.
