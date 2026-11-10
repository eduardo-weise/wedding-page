# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Convidados do casamento de Eduardo & Maiara, de todas as idades — de avós a amigos —,
muitos sem familiaridade com tecnologia. Recebem o link principalmente pelo WhatsApp e
abrem no celular. A tarefa deles: entender o convite, confirmar presença e descobrir o
que precisam saber para chegar ao dia (o que vestir, onde é, onde ficar, como presentear).

Quem abre no desktop só recebe uma tela de passagem com QR code para continuar no celular.

## Product Purpose

Site único do casamento (5 de dezembro de 2026, 18:30, Morada dos Ventos, Santa Rosa - RS)
publicado em `erasoumdate.com.br`. Antes do evento, reúne num só scroll: convite e RSVP,
dress code, flash tattoo, local, presente e hospedagem. Sucesso = convidado confirma a
presença até o prazo (27 de novembro de 2026) e chega ao dia sem precisar perguntar nada
aos noivos.

O site **continua depois do casamento**: passa a guardar fotos e/ou um agradecimento. O
formato dessa fase ainda não foi decidido.

## Positioning

É o casamento deste casal, não um template: pedidos e detalhes próprios (todos de preto,
flash tattoo permanente feita na festa, "sem listas, sem stress" com presente em dinheiro/Pix)
ditos com a voz deles, informal e carinhosa.

## Operating Context

- Link compartilhado no WhatsApp; aberto no navegador do celular, muitas vezes de dentro do
  próprio app de mensagens.
- RSVP, recusa e contato acontecem em conversa de WhatsApp com mensagem pré-preenchida.
- No dia: caixinha de envelopes na entrada com QR code Pix; tatuagens feitas no local, ao
  longo da festa.

## Capabilities and Constraints

- Angular 21, SPA estática, deploy no GitHub Pages. **Sem backend** — decisão mantida.
- WhatsApp é o único canal de RSVP e contato. Sem formulários, sem coleta de dados.
- Conteúdo hardcoded nos componentes (ver mapa em `README.md` §Customização).
- Mobile é o alvo; desktop só faz a passagem via QR code da URL atual.
- Embeds de terceiros: mapa (OpenStreetMap/CARTO via Leaflet) e board do Pinterest.
- Tema claro/escuro, seguindo o sistema por padrão.
- Todo o texto em português do Brasil.
- **Em aberto:** conteúdo e estrutura da fase pós-casamento (fotos, agradecimento).

## Brand Commitments

- Nomes "Eduardo & Maiara", monograma "E & M" e logos em `src/assets/logo/` (versões clara e escura).
- Voz informal, próxima e carinhosa, em pt-BR ("a gente", "sem frescura", 🖤).
- Dress code preto é parte da identidade do casal, não só uma regra de traje.

## Evidence on Hand

- Fotos do casal: `src/assets/photos/` (colorida e P&B, horizontal e vertical).
- Croquis de looks do dress code: `src/assets/dress-code/01–13.png`.
- Board real de inspirações de flash tattoo no Pinterest.
- Três hotéis reais com tempo de deslocamento e comodidades (`hospedagem.component.ts`).
- Não existem depoimentos, galeria do evento nem fotos do dia ainda — não fabricar.

## Product Principles

1. Funciona para a avó: cada informação é encontrável e cada ação é óbvia, sem curva de aprendizado.
2. Um toque até o WhatsApp: confirmar presença é o caminho mais curto do site.
3. Fala como o casal, não como um convite genérico.
4. Leve no celular: carrega rápido dentro do navegador do WhatsApp, em qualquer rede.
5. O site acompanha o casamento: hoje informa, depois guarda a memória.

## Accessibility & Inclusion

Público de todas as idades e níveis de familiaridade digital: texto legível sem zoom,
contraste AA, alvos de toque confortáveis e ações com rótulo claro (não só ícone).
