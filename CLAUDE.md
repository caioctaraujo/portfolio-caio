# Portfólio do Caio Torres

Site de portfólio pessoal. **HTML, CSS e JavaScript puro** — sem framework,
sem build step, sem dependências. Abre direto no navegador.

## Contexto sobre quem trabalha aqui

Caio é designer de produto (UI/UX) aprendendo Design Engineering. Este é o
primeiro projeto de código dele.

Por isso, ao trabalhar neste repositório:

- **Explique a decisão, não só o resultado.** Uma frase sobre *por que* aquela
  abordagem, não só o diff.
- **Prefira o simples ao esperto.** Nada de introduzir build step, framework ou
  dependência sem ele pedir e entender o custo.
- **Comentários em português**, no mesmo tom dos que já existem: explicam a
  intenção, não repetem o que o código faz.
- Quando ele pedir algo que tem um jeito melhor, diga qual é e por quê — mas
  faça o que ele pediu se ele mantiver a escolha.

## Estrutura

```
index.html      home (single page com âncoras: início, projetos, sobre, contato)
case.html       template único das páginas de case — lê ?p=<id> da URL
css/style.css   tokens em :root, seções numeradas 01–12
js/i18n.js      dicionário PT/EN
js/projects.js  lista dos projetos (cards da home)
js/cases.js     conteúdo longo de cada case, PT/EN
js/main.js      comportamento da home
js/case.js      monta a página de case a partir da URL
tools/          scripts utilitários (geração de mockup)
assets/         projects/ = capas 16:10 · cases/<id>/ = imagens do case
                about/ = foto, capas de álbum e mapa da seção Sobre mim
```

**Regra central:** o conteúdo mora nos arquivos de dados (`projects.js`,
`cases.js`, `i18n.js`). Adicionar ou editar projeto **não mexe em HTML**.

## Como adicionar um projeto

1. Um objeto em `js/projects.js` (id, category, year, cover, url, tags, pt, en).
2. Um objeto em `js/cases.js` com o **mesmo id**.
3. Imagens em `assets/projects/<id>.jpg` (16:10) e `assets/cases/<id>/`.

`category` hoje é `ux` ou `graphic`. Para criar categoria nova: botão
`<button class="filter" data-filter="<slug>">` no `index.html`, chave no
`i18n.js` e `category: '<slug>'` nos projetos. O filtro em `main.js` é genérico.

## Formato estendido de case (`blocks`)

Cases com material mais rico declaram `CASES[id].blocks = { pt: [...], en: [...] }`.
Quando `blocks` existe, ele substitui `process`, `gallery` e `highlights`.

Tipos que `js/case.js` sabe montar: `steps`, `figure`, `features`, `gallery`,
`swatches`, `cards`, `list`, `text`, `video`.

`figure` e cada item de `features` aceitam `frame: true` — a imagem vai dentro
de uma moldura de navegador com rolagem interna. Existe porque página inteira
exportada chega com 3 a 17 mil pixels de altura.

`CASES[id].accent` pinta o conteúdo do case com a cor do próprio projeto (o
header mantém a cor do site). `CASES[id].images[0]` é a capa do case; sem ela,
cai para a capa do card.

Exemplos completos: Sports++ e Arce Technology, no fim de `js/cases.js`.

## Ferramenta de mockup

```bash
python3 tools/mockup_macbook.py pagina.png saida.jpg --glow "#E8742E" --altura 1800
```

Desenha um MacBook em código (PIL) e encaixa o topo de uma página na tela.
Sai em 2400×1500. `--altura` é quanto da página aparece.

## Seção Sobre mim

Tem uma frase de apresentação com a foto do Caio dentro do texto, e dois cards
pessoais: playlist do Spotify (o card inteiro é o link) e mapa de Recife.

**Cuidado com o i18n:** `applyLang()` reescreve o `textContent` de todo elemento
com `data-i18n`. Por isso a foto (`.about-avatar`) fica FORA de qualquer
elemento marcado — se estiver dentro, a troca de idioma apaga a imagem.

O mapa é uma imagem estática (`assets/about/mapa-recife.jpg`), montada a partir
de tiles do CARTO dark. Sem API, sem chave, sem dependência em runtime. O pino
é um elemento CSS posicionado em 50%/50% — Recife cai no centro do recorte de
propósito. A atribuição © OpenStreetMap · CARTO é obrigatória, não tire.

O relógio do card usa `Intl.DateTimeFormat` com `timeZone: 'America/Recife'`
fixo, não o fuso de quem visita.

## Sistema visual (não improvise fora dele)

Todo espaçamento, tamanho de texto e coluna sai de token em `:root`.
Se um valor não está na escala, ele não deveria entrar no CSS.

**Espaçamento** — escala de 4px: `--s-3xs` 4 · `--s-2xs` 8 · `--s-xs` 12 ·
`--s-sm` 16 · `--s-md` 24 · `--s-lg` 32 · `--s-xl` 48 · `--s-2xl` 64 ·
`--s-3xl` 96 · `--s-4xl` 128. Mais dois fluidos: `--space-section` (entre
seções) e `--space-block` (entre blocos dentro da seção).

**Tipografia** — razão 1.25: `--t-2xs` 12 · `--t-xs` 13 · `--t-sm` 14 ·
`--t-md` 16 · `--t-lg` 18 · `--t-xl` 20→24 · `--t-2xl` 24→36 ·
`--t-3xl` 32→52 · `--t-4xl` 40→72 · `--t-5xl` 48→96. Os quatro maiores
são `clamp()`. Entrelinha em `--lh-tight/snug/normal/relaxed`.

**Grid** — 12 colunas, container `--wrap` 1200px, calha `--gutter` fluida.
Cai para 6 colunas em 1100px e 1 em 640px. Cards de projeto ocupam 4
colunas; no Sobre mim o texto ocupa 1–8 e as skills 9–13.

**Comprimento de linha** — `--measure` 65ch na prosa, `--measure-narrow`
46ch em lead e citação. Quanto MAIOR o texto, mais curta a linha: uma
citação em 36px usa `--measure-narrow`, não o measure de corpo.

**Alvos de toque** — bloco `@media (pointer: coarse)` garante 44px de área
clicável em todo controle. Não remova ao mexer em botões e filtros.

## Tema claro e escuro

O tema vive em `data-theme` no `<html>`; o padrão é escuro. `js/theme.js`
faz a troca e persiste em `localStorage` (`ct-theme`).

**O trecho anti-flash é obrigatório.** Cada página tem um `<script>` inline
no `<head>` que aplica o tema salvo ANTES do CSS pintar. Sem ele, quem
escolheu claro vê um flash preto a cada carregamento. Não mova para um
arquivo externo.

Nenhuma regra do CSS escreve cor literal — tudo sai de token, e o bloco
`[data-theme="light"]` só redefine os tokens. O claro **não é o escuro
invertido**: `--accent` e `--accent-2` escurecem, porque o roxo e o ciano
do escuro não passam em contraste sobre fundo claro. Todos os pares de
texto/fundo passam em AA (4.5:1) — conferido, não estimado.

**O fundo é neutro; o roxo e o ciano são só acento.** Em novembro de
2026 o Caio achou que o fundo roxo dava cara de site feito por IA. Saiu
o matiz de tudo que é fundo (`--bg`, superfícies, linhas, véu, luz
ambiente, sombras de profundidade). Ficou tudo que é cor de destaque:
marca, links, filtros, sombra colorida dos cards, pino do mapa, favicon.
Primeiro tirei os acentos também, e ele pediu de volta: o problema era
o fundo, não a cor.

O mapa do Sobre mim tem duas imagens (`.map-dark` / `.map-light`), trocadas
por CSS. Filtrar em CSS sujaria as cores do tile.

## Início da página

A bolha é **imagem do Caio**, não é mais gerada aqui. Ele entregou um
PNG de 4096px (7 MB) e essa é a fonte da verdade; o que o site serve sai
dela, em `assets/home/`.

Três tentativas minhas foram descartadas por ele, nesta ordem — não
refaça nenhuma sem que ele peça:

1. **`tools/orb.py`**, render procedural em numpy. O script continua no
   repositório e serve para gerar um `og:image` estático se alguém for
   fazer isso, mas saiu do início da página.
2. **Componente de CSS puro** (conic-gradient mascarado no aro, sete
   camadas). O problema não era nitidez: gradiente cônico borrado gira
   uniforme e não reproduz a variação irregular da película, então a
   bolha ficava com cara de disco em rotação.
3. **`tools/bolha.py`** (novembro de 2026, removido do repositório),
   render espectral de película fina com reflexo só de luz, a pedido
   dele, para tirar a silhueta de árvore do reflexo e ganhar resolução.
   A física saiu certa e mesmo assim não serviu. O aro lia como borda
   pintada de um círculo, não como luz: na bolha dele o aro são fios
   finos de cor que estouram quase em branco, e o miolo tem reflexos
   cinza largos do ambiente, que é o que faz ler como esfera
   transparente. Cada ajuste (aro mais fino, franjas, arcos) chegava
   mais perto e continuava "círculo colorido". Ele encerrou e manteve a
   bolha original. Se um dia for retomado, o ponto de partida é esse
   diagnóstico, não mais parâmetros.

O processamento da imagem, que é onde ainda tem decisão técnica:

- **AVIF primeiro, WebP de reserva.** Em gradiente suave com alfa o AVIF
  custa quase metade: 227 KB contra 397 KB na mesma largura. O
  `<picture>` serve AVIF a quem lê e WebP ao resto.
- **O alfa não pode ser comprimido com perda.** `alpha_quality=60` corta
  o arquivo pela metade e produz serrilhado visível no aro — que é
  justamente onde a bolha se resolve, já que o miolo é transparente.
  Comparei lado a lado; não vale.
- **Três larguras** (900 / 1300 / 1800) com `sizes` copiando o CSS real,
  inclusive o `min(94vw, 520px)` do celular. Sem isso o celular em DPR 3
  baixa o arquivo de desktop.
- **A margem transparente foi cortada** (bbox em alfa > 2) antes de
  redimensionar: ela não pinta nada e só pesa.
- **`opacity` do `.hero-orb` é 1 no desktop.** O miolo da imagem já é
  transparente; rebaixar apagava o aro, que é a única coisa que se vê.
  No celular vai a .55, por legibilidade do texto.

Ao trocar a imagem, regere as três larguras nos dois formatos e atualize
`width`/`height` do `<img>` junto, senão o layout pula no carregamento.

## Tipografia

**Uma família só: Inter.** Cheguei a misturar uma serifa no título e o
Caio cortou — duas fontes na mesma frase não se justificavam. O contraste
da segunda linha vem de `.line--muted`, que é gradiente, não outra fonte.
Não reintroduza uma segunda família sem ele pedir.

**O contraste vem do peso, dentro da mesma frase.** Inter é variável
(300..800), então três pesos custam zero em rede. O padrão, repetido no
título do início, no de contato e na apresentação do "sobre":

    oração em 300/400  →  o termo que carrega a proposta em 700

Sem `background-clip: text` nesses trechos: com entrelinha fechada o
Chrome corta os diacríticos e o acento de "código" some. O recuo é de
peso e de cor sólida.

`.ht-a` / `.ht-b` / `.ht-c` no início, `.ct-strong` no contato,
`.about-hello-name` no sobre. Cada trecho é um elemento próprio porque o
i18n reescreve `textContent` — um `<strong>` aninhado dentro de um
`data-i18n` seria apagado na troca de idioma. Ao mexer no texto, mexa nas
duas línguas e mantenha a divisão em trechos.

Em corpo de display o peso vai para **baixo**, não para cima:
`.section-title` e `.contact-title` são 300, `.card-title` é 500. Peso 600
em 48px+ lê como negrito de editor de texto, não como decisão.

Tracking negativo escala com o corpo: −.02em em texto, −.035em em título
de card, −.045em em display, −.05em nos trechos em 700. E o inverso nas
etiquetas: caixa alta, corpo pequeno, tracking de +.1em a +.2em
(`.nav-link`, `.eyebrow`, `.card-subtitle`, `.section-num`).

O ponto ciano do `.eyebrow` é pontuação, não status. Não o transforme em
selo de "disponível para trabalho" sem o Caio confirmar — não tenho como
verificar isso.

O movimento da bolha vem de `js/orb.js`, não de CSS. São três camadas
somadas no mesmo `requestAnimationFrame`: deriva contínua, parallax com
atraso seguindo o mouse, e um wobble com os eixos X e Y em frequências
diferentes — a defasagem é o que faz parecer membrana e não bola rígida.
Não devolva uma `animation` de keyframes para `.hero-orb`: as duas
competiriam pela mesma propriedade `transform` e a bolha travaria.
`prefers-reduced-motion` desliga tudo; abaixo de 901px o script não roda.

## Fundo do tema escuro

O fundo **não é preto puro** e isso é decisão, não descuido. `--bg` é
`#0a0a0b`, neutro. Preto absoluto some contra a moldura da tela e a
página vira um buraco.

Ele já foi violeta (matiz 262), calibrado em três rodadas com o Caio, e
virou neutro a pedido dele (ver "Tema claro e escuro"). O aprendizado
daquelas rodadas continua valendo para a luz ambiente que ficou: **matiz e intensidade são controles independentes**, a cor
decide a temperatura e o alfa decide a dose. Para afinar, **mexa nos
alfas** (`--amb-a`, `--amb-b`, `--hero-a`, `--hero-b`), hoje branco a
1–3%.

A luz ambiente vive em `body` com `background-attachment: fixed`, porque
a página tem mais de 5.000px e com `scroll` o gradiente esticaria pelo
documento inteiro e sumiria.

**O `.hero` não pinta fundo próprio.** Ele já pintou, e o resultado foi
uma emenda visível: duas pilhas de gradiente diferentes encostando numa
linha reta no fim da primeira dobra. Hoje o fundo do `body` atravessa e
o brilho extra do início mora em `.hero::before`, mascarado para zerar
antes da borda de baixo. Não devolva `background` ao `.hero`: a emenda
volta, e ela não se resolve com ajuste fino de cor.

**Não existe mais grão.** Ele era a segunda metade da mesma emenda, e a
mais teimosa: o `.grain` vivia dentro do `.hero-bg`, então cobria só a
primeira dobra e levantava aquele trecho em ~3,7 pontos de luminância
contra o resto da página. Terminava junto com o `.hero`, num degrau
horizontal. A regra segue comentada no `style.css` de propósito. Se
alguém devolver o grão, ele tem que cobrir a página inteira (`position:
fixed` na viewport, atrás do conteúdo), nunca uma seção só.

Erro meu que vale registrar, para não repetir: quando fui medir essa
emenda, desliguei o grão no script de medição para "limpar" a leitura, e
com isso desliguei justamente a causa. O degrau deu zero e eu dei o
problema por resolvido. **Medida de fundo se faz com a página exatamente
como ela vai ao ar**, sem CSS de teste por cima.

O tema claro desliga tudo isso **por token** (`--amb-*: transparent`,
`--hero-topo: var(--hero-bg)`), não por regra separada. É o que mantém
`body` e `.hero` escritos uma vez só e a promessa do topo do arquivo de
pé: nenhuma regra escreve cor literal.

`--text-dim` é `#7a7883` e não pode escurecer: ele dá 4,56:1 sobre o
`--bg` neutro, e o valor antigo (`#6a6a76`) dava 3,8:1 — abaixo do
mínimo de 4,5:1 da WCAG para texto pequeno, que é exatamente onde este
token é usado. A folga é pequena: clarear o fundo exige conferir de
novo.

## Voz do texto

O Caio já reprovou duas coisas: linguagem que fala do que ele está
aprendendo, e texto que soa amador. O site afirma o que ele faz, não
pede licença.

**O título é "designer", não "design engineer".** Ele mudou isso em
novembro de 2026: "design engineer" é nichado e prendia o site a web.
O portfólio tem app, site, cartaz, infográfico e publicidade, e o texto
tem que servir para qualquer vaga de design. O fio que ele quer é o de
quem tira a ideia do papel e entrega pronta, sem soar vendedor de
sonho: nada de "transformo sonhos", "mágica", "realidade". A frase do
início ("Design que dá forma ao que ainda é ideia") e a do "sobre"
("Toda ideia começa vaga...") seguem esse tom. Código continua
aparecendo como fato (este site foi construído por ele, as skills de
Tech), nunca como a identidade.

Três regras que os textos atuais seguem:

- **Afirma o que o trabalho entrega, não a trajetória de quem faz.**
  "A maior parte das decisões boas acontece antes da primeira tela"
  funciona; "gosto da parte menos glamourosa do trabalho" não.
- **Nada de comparação defensiva.** A versão antiga dizia "em vez de
  parar na entrega do Figma". Definir-se pelo que os outros não fazem
  enfraquece a afirmação.
- **Credencial não abre parágrafo.** A CESAR School aparece, mas no fim
  do terceiro parágrafo do "sobre" — abrindo, o texto lê como currículo
  de recém-formado.

**O início é curto de propósito.** Ele já teve título de cinco palavras,
parágrafo de três linhas e uma lista de quatro disciplinas embaixo. O
Caio cortou os três: achava que focava demais em interface e que tinha
texto demais. Hoje a primeira dobra tem olho, título, uma frase e dois
botões. Antes de acrescentar qualquer coisa ali, lembre que ela foi
esvaziada de propósito.

O título é `--t-4xl` (72px), um degrau abaixo do topo da escala: com a
frase curta, o corpo maior empurrava para quatro linhas e a dobra ficava
pesada, que é o oposto do que a frase curta procura. A largura é
`44rem`, em rem e não em ch, porque `ch` depende da largura do caractere
e cada idioma quebrava num ponto diferente. Com `text-wrap: balance`,
fecha em duas linhas nos dois idiomas no desktop, sem viúva e sem
encostar na bolha.

**Sem travessões em texto visível.** O Caio pediu para tirar todos, por
serem marca registrada de texto de IA, e a decisão vale para o que for
escrito daqui em diante nos dois idiomas. Não basta trocar o caractere:
refaça a pontuação. Os substitutos que funcionaram, nesta ordem de
preferência: dois-pontos quando o que vem depois explica o que veio
antes; parênteses para lista intercalada; vírgula para aposto curto; e
ponto final quando a oração aguenta virar frase.

**O inglês não é tradução.** Ele era, e o Caio percebeu: soava "ao pé da
letra". Hoje é uma versão escrita em inglês americano, e ao editar você
deve editar os dois idiomas com liberdade, nunca traduzir um a partir
do outro. O que muda na prática:

- **Grafia dos EUA**, sem exceção. O texto tinha "colour",
  "personalisation", "behaviour", "organised", "standardisation",
  "optimising", "centre". Britânico num portfólio que mira os EUA é
  ruído.
- **Vírgula de série** antes do "and". É o sinal mais barato de texto
  nativo.
- **Vocabulário local.** "football" virou "soccer", "fixtures" virou
  "games", "consultancy" virou "consulting", "portals" virou "apps".
- **Algumas frases dizem outra coisa.** O português diz "Inglês em nível
  B2"; num site em inglês, declarar o próprio nível de inglês é
  exatamente o que entrega o texto como estrangeiro, então lá vira
  "Portuguese and English". "o caminho inteiro" virou "end to end", que
  é como se fala disso em produto nos EUA.
- **Contrações** onde um falante usaria: "That's why", não "That is
  why".

Uma armadilha: etiquetas soltas no HTML sem `data-i18n` ficam em
português na versão inglesa. Foi o caso de "Prototipagem" na lista de
habilidades. A verificação é varrer o `innerText` renderizado em EN
procurando terminações portuguesas, não confiar no olho.

Comentário de código pode manter travessão: não é texto do site. A
verificação que importa é `document.body.innerText` das 20 páginas
renderizadas (10 páginas × 2 idiomas), não um grep no fonte.

Não invente fato que não está no site: cargo, empresa, datas, tipo de
vínculo, disponibilidade. O carimbo do olho é o ano, não um selo de
"available for work".

## Convenções

- Idioma: tudo bilíngue PT/EN. Texto novo entra nos dois, sempre.
- Posicionamento: Caio é **designer** (amplo: produto, gráfico, vídeo), não
  alguém "em transição" ou "aprendendo". Nenhum texto do site deve sugerir
  formação incompleta.
- Nada de `localStorage` além da escolha de idioma (`ct-lang`).
- Imagens: JPEG progressivo, largura máxima 1500px nos cases, 1200px nas capas.
- Espaçamento e tipografia: só via token. Nada de px solto em margin, padding, gap ou font-size.
- Acessibilidade: `alt` em toda imagem, contraste conferido, navegação por teclado.
- Antes de dizer que terminou: abrir no navegador e conferir nos dois idiomas
  e em largura de celular.

## Estado atual

Nove projetos. Sports++ e Arce Technology são os dois cases completos.
Pendências conhecidas: textos dos outros sete ainda são rascunho, links de
LinkedIn e Instagram vazios, e a prévia de link (`assets/og/card-1.jpg`)
ainda mostra o título antigo. A fonte em `tools/og-card.html` já tem o
texto novo, mas ainda copia o fundo roxo; ao gerar, use `--bg` e
`--hero-*` neutros do `style.css` e salve como `card-2.jpg`.

**O site está no ar** em https://caiotorresdesign.com.br (o `www`
redireciona). Hospedagem na Vercel, ligada ao GitHub: **todo push na
`main` vai direto para produção**, sem etapa de aprovação. Teste no
localhost antes de dar push.
