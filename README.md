# Portfólio — Caio Torres

Site de portfólio pessoal. HTML, CSS e JavaScript puro, sem framework e sem build step.

## Como rodar

**Jeito simples:** dê dois cliques em `index.html`.

**Jeito recomendado** (recarrega sozinho quando você salva): no VS Code,
instale a extensão *Live Server*, clique com o botão direito em `index.html`
e escolha **Open with Live Server**.

Pelo terminal, dentro da pasta do projeto:

```bash
python3 -m http.server 5173
# abre http://localhost:5173
```

## Estrutura

```
portfolio-caio/
├── index.html          home: Início · Projetos · Sobre mim · Contato
├── case.html           template único das páginas de case (?p=<id>)
├── css/style.css       tokens em :root + seções numeradas 01–12
├── js/
│   ├── i18n.js         dicionário PT/EN e tradução das tags
│   ├── projects.js     lista dos projetos (cards da home)
│   ├── cases.js        conteúdo longo de cada case
│   ├── main.js         comportamento da home
│   └── case.js         monta a página de case a partir da URL
└── assets/
    ├── projects/       capas dos cards
    └── cases/<id>/     imagens de cada case
```

## Como adicionar um projeto novo

1. Salve a capa em `assets/projects/<id>.jpg` e as imagens do case em `assets/cases/<id>/`.
2. Copie um objeto em `js/projects.js` e troque os campos (`id`, `category`, `cover`, `tags`, textos PT/EN).
3. Copie um objeto em `js/cases.js` usando o **mesmo `id`**.

Pronto — o card aparece na home e a página `case.html?p=<id>` passa a existir.
Nenhum HTML precisa ser editado.

## Pendências

- Revisar os textos dos cases (são um primeiro rascunho).
- Natura: as telas estão num protótipo do Adobe XD e ainda não foram exportadas.
- Preencher os links de LinkedIn e Instagram (hoje estão como `#`).
- Deploy: GitHub Pages, Netlify ou Vercel.

## Case do Sports++

Este case usa um formato estendido. Em vez dos campos padrão
(`process`, `highlights`), ele declara uma lista de blocos em
`CASES['sports-plus'].blocks`, no fim de `js/cases.js`.

Tipos de bloco disponíveis (`js/case.js` sabe montar todos):

| tipo | serve para |
|---|---|
| `steps` | lista numerada (metodologia, processo) |
| `figure` | imagem grande com título, texto e legenda |
| `features` | tela a tela, texto e imagem alternando de lado |
| `swatches` | paleta de cores + tipografia |
| `cards` | grade de destaques |
| `list` | lista simples |
| `text` | parágrafos |
| `video` | vídeo local com controles |

Qualquer outro case pode usar o mesmo formato: basta declarar
`blocks` que ele substitui o layout padrão.

`CASES['sports-plus'].accent` define a cor de destaque usada dentro
do case — o header continua com a cor do site.

### Para adicionar a gravação do protótipo

1. Salve o vídeo em `assets/cases/sports-plus/prototipo.mp4`.
2. No fim de `js/cases.js`, apague o `/*` e o `*/` que envolvem o
   bloco "GRAVAÇÃO DO PROTÓTIPO".

## Mockup de MacBook

`tools/mockup_macbook.py` desenha um MacBook em código e encaixa o topo de uma
página dentro da tela. Não depende de asset de terceiro — o notebook é desenhado
com PIL, então a tela sai sempre nítida.

```bash
python3 tools/mockup_macbook.py "caminho/da/pagina.png" saida.jpg \
        --glow "#E8742E" --altura 1800
```

- `--glow` — cor do brilho de fundo. Use a cor do próprio projeto.
- `--altura` — quantos pixels do topo da página aparecem na tela (1800 = o que
  caberia num viewport real de 2880×1800).

Sai em 2400×1500 (16:10, o mesmo formato dos cards). Depois é só reduzir:
1200×750 para `assets/projects/<id>.jpg` e 2000×1250 para a capa do case.
# portfolio-caio
