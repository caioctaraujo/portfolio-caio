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

## Convenções

- Idioma: tudo bilíngue PT/EN. Texto novo entra nos dois, sempre.
- Nada de `localStorage` além da escolha de idioma (`ct-lang`).
- Imagens: JPEG progressivo, largura máxima 1500px nos cases, 1200px nas capas.
- Acessibilidade: `alt` em toda imagem, contraste conferido, navegação por teclado.
- Antes de dizer que terminou: abrir no navegador e conferir nos dois idiomas
  e em largura de celular.

## Estado atual

Nove projetos. Sports++ e Arce Technology são os dois cases completos.
Pendências conhecidas: textos dos outros sete ainda são rascunho, links de
LinkedIn e Instagram vazios, e o site ainda não está no ar.
