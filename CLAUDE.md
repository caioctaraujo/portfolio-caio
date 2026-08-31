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

O mapa do Sobre mim tem duas imagens (`.map-dark` / `.map-light`), trocadas
por CSS. Filtrar em CSS sujaria as cores do tile.

## Início da página

O objeto iridescente é gerado por `tools/orb.py`, não é imagem de banco:

```bash
python3 tools/orb.py assets/home/orb.webp --tamanho 1400 --semente 11
```

Ele calcula a bolha pixel a pixel a partir da interferência de película
fina — o fenômeno que dá cor à bolha de sabão real. Trocar `--semente`
gera outro desenho de manchas.

A referência é foto de bolha de sabão de verdade, não render 3D. O Caio
já recusou duas versões: uma com borda grossa e psicodélica, outra sem
cor nenhuma. O alvo é o meio-termo — pastel visível, contorno fino.
Cinco coisas seguram isso e são fáceis de estragar:

- **`HUE_MIN`/`HUE_MAX` prendem o matiz na faixa ciano→azul→violeta.**
  Solta, a película passa por amarelo e verde-oliva, e era isso que o
  Caio chamou de miolo "amarelado". A onda triangular na conversão
  evita a costura que o wrap de matiz cria ao dar a volta em 1.0.
- **A saturação cresce com o Fresnel** (`sat * (0.48 + 0.52*fresnel)`):
  cor no aro, quase branco no miolo. É o que dá a leitura limpa. Zerar
  essa modulação devolve a nuvem cinza-esverdeada no centro.
- **Piso de alfa 0.14.** Bolha de verdade seria mais transparente, mas
  sobre fundo preto ela some e lê como "apagada". Esse valor é o
  meio-termo já validado com o Caio — abaixo dele o miolo escurece,
  acima ele fica leitoso no tema claro.
- **`SATURACAO = 0.90`** com base clara `[0.80, 0.80, 0.82]`: a cor
  oscila em torno do branco. Acima de ~1.4 vira neon.
- **O reflexo puxa a cor para o branco** (`cor * (1-k) + k`), não soma
  por cima. Somar deixava um véu amarelado no miolo, onde a película é
  esverdeada.
- **Ela não é círculo.** O `deform` tem uma harmônica de 1ª ordem que
  desloca o contorno para um ovo levemente inclinado, mais três
  harmônicas menores. Zerar a de 1ª ordem devolve a esfera perfeita;
  passar de ~0.06 vira batata.
- **O domain warping** (`deformar()`) é o que produz as faixas
  marmorizadas. Sem ele as manchas ficam redondas e artificiais.

WebP com alfa (~130 KB contra 1,3 MB do mesmo desenho em PNG), então
serve aos dois temas com um arquivo só. Ao regerar, o crop do bbox muda
o tamanho em alguns pixels — atualize `width`/`height` do `.hero-orb`
no `index.html` junto, senão o layout pula no carregamento.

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

## Voz do texto

O Caio já reprovou duas coisas: linguagem que fala do que ele está
aprendendo, e texto que soa amador. Ele é design engineer e o site
afirma isso — não pede licença.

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

Não invente fato que não está no site: cargo, empresa, datas, tipo de
vínculo, disponibilidade. O carimbo do olho é o ano, não um selo de
"available for work".

## Convenções

- Idioma: tudo bilíngue PT/EN. Texto novo entra nos dois, sempre.
- Posicionamento: Caio é **design engineer**, não alguém "em transição" ou
  "aprendendo". Nenhum texto do site deve sugerir formação incompleta.
- Nada de `localStorage` além da escolha de idioma (`ct-lang`).
- Imagens: JPEG progressivo, largura máxima 1500px nos cases, 1200px nas capas.
- Espaçamento e tipografia: só via token. Nada de px solto em margin, padding, gap ou font-size.
- Acessibilidade: `alt` em toda imagem, contraste conferido, navegação por teclado.
- Antes de dizer que terminou: abrir no navegador e conferir nos dois idiomas
  e em largura de celular.

## Estado atual

Nove projetos. Sports++ e Arce Technology são os dois cases completos.
Pendências conhecidas: textos dos outros sete ainda são rascunho, links de
LinkedIn e Instagram vazios, e o site ainda não está no ar.
