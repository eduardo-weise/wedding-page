---
name: Eduardo & Maiara
description: Site do casamento, uma noite em preto acesa por cobre.
colors:
  noite: "#1F1F1D"
  linho: "#F4F2EF"
  prata: "#BFBFBF"
  grafite: "#2C2C2A"
  marfim: "#F4F2EE"
  chumbo: "#4B4B4B"
  ferrugem: "#7A4C29"
  ferrugem-clara: "#94501C"
  mel: "#C98A52"
  cobre-vivo: "#A76330"
  salvia: "#B2E6A1"
  coral: "#FFB7AA"
typography:
  display:
    fontFamily: "Georgia, serif"
    fontSize: "42px"
    fontWeight: 300
    lineHeight: 1.2
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    letterSpacing: "3px"
  title:
    fontFamily: "'Cormorant Garamond', Georgia, serif"
    fontSize: "28px"
    fontWeight: 500
  detail:
    fontFamily: "Georgia, serif"
    fontSize: "24px"
    fontWeight: 300
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 300
    lineHeight: 1.8
  body-sm:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "14px"
    fontWeight: 300
    lineHeight: 1.7
  label:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "2px"
rounded:
  xs: "6px"
  sm: "8px"
  md: "12px"
  card: "14px"
  pill: "50px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.ferrugem}"
    textColor: "{colors.marfim}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 10px"
    height: "46px"
  button-ghost:
    backgroundColor: "{colors.chumbo}"
    textColor: "{colors.marfim}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 10px"
    height: "46px"
  card:
    textColor: "{colors.prata}"
    rounded: "{rounded.card}"
    padding: "24px 20px"
  info-box:
    textColor: "{colors.prata}"
    rounded: "{rounded.sm}"
    padding: "20px"
  pix-box:
    textColor: "{colors.prata}"
    rounded: "{rounded.md}"
    padding: "24px"
  icon-button:
    textColor: "{colors.mel}"
    rounded: "{rounded.sm}"
    size: "40px"
---

# Design System: Eduardo & Maiara

## Overview

**Creative North Star: "Noite de Cobre"**

Uma festa à noite, todos de preto, iluminada por luz quente de vela. O fundo é quase
preto (no tema escuro) ou linho cru (no claro); o único calor da página é o cobre, que
aparece em rótulos, números de seção e no botão que importa. Tudo o mais é cinza neutro.
A foto de abertura do casal é preto e branco no tema escuro e colorida no claro, sob um
véu na cor do fundo.

O sistema é **refinado e contido**: a tipografia carrega a hierarquia. Títulos serifados
(Georgia, Cormorant Garamond) em peso leve contra um Inter fino de corpo, rótulos em
caixa alta com letras espaçadas. Componentes são poucos e discretos: cards sem fundo
próprio, só sombra e um fio interno; botões em pílula. A densidade é baixa, uma ideia
por tela, com scroll-snap entre seções de tela cheia no celular.

O movimento é suave e lento: elementos sobem 20px e aparecem conforme a seção entra em
foco, com atrasos aleatórios que fazem a página "acender" aos poucos, como velas.

**Key Characteristics:**
- Escuro e quente: neutros + um único matiz de cobre.
- Serifas leves para nomes, títulos e dados; Inter fino para leitura.
- Profundidade por sombra difusa, não por superfícies coloridas.
- Dois temas completos (escuro e claro), com logos próprios para cada um.
- Mobile é o palco; desktop é só a tela de passagem com QR code.

## Colors

Paleta neutra de cinzas quentes com um único acento cobre; todo token existe nos dois
temas via `data-theme` no `<html>` (fonte normativa: `src/styles.scss`).

### Primary
- **Ferrugem** (tema escuro) / **Ferrugem Clara** (tema claro): o acento estrutural.
  Bordas, fundos tingidos (6–12% de mistura), a borda lateral do info-box e a ponta final
  do gradiente do botão primário. No escuro **não** é cor de texto.
- **Mel**: o acento como texto e ícone no tema escuro: rótulos de seção, números,
  `.text-label`, preços, ícone de copiar. No tema claro esse papel é da Ferrugem Clara,
  que já passa AA (5,5:1).
- **Cobre Vivo**: início do gradiente de 135° do botão primário (`Cobre Vivo → Ferrugem`).

### Neutral
- **Noite**: fundo da página no tema escuro.
- **Linho**: fundo da página no tema claro.
- **Prata**: texto principal e títulos no escuro.
- **Grafite**: texto principal e títulos no claro.
- **Marfim**: texto sobre superfícies escuras (botões), nos dois temas; misturado a 82%
  vira o texto secundário de cards.
- **Chumbo**: fundo do botão ghost nos dois temas.

### Semânticas
- **Sálvia** e **Coral**: só nas comodidades dos hotéis (tem / não tem). Não usar como
  acento decorativo.

### Named Rules
**The One Copper Rule.** O cobre é o único matiz da interface. Qualquer cor nova precisa
ser um neutro ou uma mistura (`color-mix`) do cobre existente.

**The Mel-for-Text Rule.** No tema escuro, Ferrugem sobre Noite dá 2,3:1 e reprova AA.
Texto e ícone em cobre usam sempre `--color-accent-text` (Mel); Ferrugem fica para
bordas, tintas e gradiente.

**The Twin Theme Rule.** Todo token novo é definido nos dois blocos de tema. Imagem com
versão clara/escura usa o par `.logo-dark` / `.logo-light`.

## Typography

**Display Font:** Georgia (serif do sistema)
**Card Title Font:** Cormorant Garamond (com Georgia de fallback)
**Body Font:** Inter 300–600 (com a pilha do sistema de fallback)
**Icons:** Material Symbols Rounded (preenchido, peso 500)

**Character:** serifas clássicas em peso leve dão o tom de convite; Inter fino e arejado
deixa a leitura calma. O contraste vem de família e caixa, não de peso.

### Hierarchy
- **Display** (Georgia 300, 42px → 32px no mobile, line-height 1.2): título de cada seção
  e os nomes do casal. `<b>` dentro do título vai a 700 para ênfase pontual.
- **Headline** (Inter 400, 24px, letter-spacing 3px, caixa alta, Mel): rótulo da seção
  ("O CONVITE"), ao lado do número em Georgia 300 ~19px, Mel a 70%.
- **Title** (Cormorant Garamond 500, 28px → 24px): título dentro de card.
- **Detail** (Georgia 300, 24px → 20px): dados de destaque: data, horário, local.
- **Body** (Inter 300, 16px → 15px, line-height 1.8): parágrafos e subtítulos de seção.
- **Body Small** (Inter 300, 14px, line-height 1.7, Marfim 82%): texto secundário em card.
- **Label** (Inter 400, 12px, letter-spacing 2px, caixa alta, Mel): rótulos de dado
  ("DATA", "CHAVE PIX"). Botões usam o mesmo tamanho com letter-spacing 0.4px.
- **Menu** (Inter 700, 36px, caixa alta): itens do menu em tela cheia; única exceção ao
  peso leve.

### Named Rules
**The Three Voices Rule.** Georgia para títulos e dados, Cormorant só em título de card,
Inter para todo o resto. Não introduzir uma quarta família.

**The Light Weight Rule.** Texto corrido e títulos ficam em 300. Peso alto só no menu e
em `<b>` de ênfase.

## Layout

Coluna única centralizada. Cada seção é um bloco com `max-width` próprio (700–900px,
padrão 900px) e padding de 30px 20px no mobile (40px 20px acima de 768px). No mobile, o
`html` usa `scroll-snap-type: block mandatory` e cada seção encaixa no topo com
`scroll-snap-stop: always`; a barra de rolagem fica oculta.

Ritmo vertical: 20px entre cabeçalho, título e subtítulos; 24px entre blocos do conteúdo;
30–40px entre grupos de detalhe; 50px de margem entre seções no mobile. Ações lado a lado
dividem a largura (`.links`, gap 12px) e empilham em 100% no mobile quando o texto pede.

Breakpoints: ≤768px é mobile (snap, tipografia menor, UI completa); ≥769px é desktop
(só save-the-date + QR, `overflow: hidden`); ≤640px para ajustes compactos de card.

## Elevation & Depth

Profundidade vem de sombra difusa e longa sobre o fundo liso, não de superfícies
coloridas. Cards não têm fundo próprio: são o fundo da página com uma sombra larga e um
fio interno de 1px que desenha a borda. No tema claro as mesmas sombras caem para
10–15% de opacidade.

### Shadow Vocabulary
- **Card** (`0 14px 40px rgba(0,0,0,.55), inset 0 0 0 1px rgba(255,255,255,.04)`): todo
  card. Claro: `.1` e fio branco `.6`.
- **Ação primária** (`0 14px 32px rgba(0,0,0,.4)`): botão de cobre. Claro: `.15`.
- **Ação ghost** (`0 10px 28px rgba(0,0,0,.35)`): botão Chumbo. Claro: `.08`.
- **Véu de vidro** (`backdrop-filter: blur(20px)` sobre `rgba(0,0,0,.45)`): overlay do
  menu aberto; o botão do menu usa `blur(6px)` com máscara radial.

### Named Rules
**The Candlelight Rule.** Sombras são escuras e difusas, nunca coloridas nem duras. Nada
brilha além do gradiente de cobre do botão primário.

## Shapes

Cantos suaves e consistentes por tamanho: pílula (50px) para botões; 14px para cards;
12px para caixas de destaque (Pix); 8px para info-box, mapa, embed e botão de ícone; 6px
para o QR code. Bordas são finas e tingidas (1px de Ferrugem a 12–20%) ou uma barra
lateral de 3px no info-box. O ornamento orgânico é a folha (`assets/decorative/leaf.svg`)
vazando pela borda do card de RSVP, a 85% de opacidade.

## Components

### Buttons
Discretos e firmes: pílula pequena com texto em caixa alta, a cor faz o trabalho.
- **Shape:** pílula (50px), altura renderizada ~46px, padding 8px 10px, ícone + texto com
  gap 10px.
- **Primary:** gradiente 135° Cobre Vivo → Ferrugem, texto Marfim, sombra de ação
  primária. É a ação que importa na tela (Confirmar presença, Abrir no Maps).
- **Ghost:** fundo Chumbo, texto Marfim, sombra mais curta. A alternativa (Não poderei ir).
- **Icon button:** 40×40px, raio 8px, borda Ferrugem 20%, ícone Mel 20px; `:active`
  tinge o fundo com Ferrugem 10%.
- **Estados:** existem tokens de hover (`--color-action-primary-hover`,
  `--color-action-ghost-hover`) mas ainda não há regras de `:hover` nem `:focus-visible`
  aplicadas.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** transparente (o fundo da página). `--color-card-bg` está definido mas
  não é usado pelo `.card`.
- **Shadow Strategy:** sombra Card (ver Elevation & Depth).
- **Internal Padding:** 24px 20px, gap 10px (hotéis: 22px 18px 18px).
- **Title:** Cormorant Garamond, centralizado no card de RSVP.

### Info Box
Nota de rodapé com voz de aviso gentil: fundo Ferrugem 10%, barra lateral de 3px em
Ferrugem, raio 8px, padding 20px, texto 14px / 1.6 em Prata a 90%.

### Pix Box
Fundo Ferrugem 6%, borda 1px Ferrugem 12%, raio 12px, padding 24px (20px no mobile).
A chave aparece em monoespaçada (Courier New 16px → 14px), caractere por caractere.

### Section Header
Número em Georgia leve (Mel 70%) alinhado pela linha de base com o rótulo em Inter caixa
alta espaçada (Mel), gap 20px. Abre toda seção exceto save-the-date.

### Navigation
Botão de menu 56px no canto superior direito, três traços de 22×2px em Prata sobre um
halo de vidro radial. Aberto: overlay escuro com blur 20px cobre a tela, os traços viram
um X, aparece o botão de tema (lâmpada animada, 40px) e os itens surgem alinhados à
direita, acima do polegar, em Inter 700 36px caixa alta.

### Motion
Revelação ao rolar: `opacity 0 → 1` e `translateY(20px) → 0` em 0.6s ease, com atraso
aleatório por elemento (faixas de 80–680ms) e reexecução ao voltar à seção. Seções
inativas ficam com opacidade 0 (transição 0.5s). Estados de UI em 0.2–0.25s ease.
Marquee dos croquis do dress code em 30s linear, desligado com
`prefers-reduced-motion`. Momentos com anime.js: pino do mapa caindo, chave Pix
digitada, corações subindo no rodapé, lâmpada do tema.

## Do's and Don'ts

### Do:
- **Do** usar `--color-accent-text` (Mel) para qualquer texto ou ícone em cobre.
- **Do** definir todo token novo nos dois temas (`:root[data-theme='dark']` e `'light'`).
- **Do** montar seções novas com `<app-section>` (número + rótulo + título Georgia + subtítulo).
- **Do** reservar o botão primário de cobre para uma única ação principal por tela.
- **Do** manter títulos e corpo em peso 300 e rótulos em caixa alta com letter-spacing 2–3px.
- **Do** usar as classes compartilhadas de `src/styles.scss` e sobrescrever com seletor local.

### Don't:
- **Don't** usar Ferrugem (#7A4C29) como cor de texto no tema escuro.
- **Don't** introduzir um segundo matiz de acento; Sálvia e Coral são só para comodidades.
- **Don't** redefinir `.card`, `.body-text`, `.action`, `.links`, `.card-title` ou
  `.material-symbols-rounded` dentro de um componente.
- **Don't** usar sombras coloridas ou duras; profundidade é sombra escura e difusa.
- **Don't** adicionar uma quarta família tipográfica.
- **Don't** criar animação contínua sem respeitar `prefers-reduced-motion`.
