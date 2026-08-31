/* =========================================================
   i18n.js — dicionário de textos PT/EN.
   Cada chave corresponde a um data-i18n="chave" no HTML.
   ========================================================= */

const I18N = {
  pt: {
    'nav.home': 'Início',
    'nav.work': 'Projetos',
    'nav.about': 'Sobre mim',
    'nav.contact': 'Contato',

    'hero.eyebrow': 'Design engineer · Recife, Brasil',
    'hero.t1': 'Interfaces que',
    'hero.t2': 'resolvem',
    'hero.t3': 'o problema certo.',
    'hero.lead': 'Desenho produtos digitais e implemento a interface deles. Pesquisa, fluxo, sistema de componentes e código — o caminho inteiro.',
    'hero.ctaWork': 'Ver o trabalho',
    'hero.ctaTalk': 'Falar comigo',
    'hero.d1': 'Product Design',
    'hero.d2': 'UI & UX',
    'hero.d3': 'Design Systems',
    'hero.d4': 'Front-end',

    'work.title': 'Projetos',
    'work.sub': 'Projetos de produto, interface e design gráfico. Em cada um: o problema, a decisão e o resultado.',
    'work.filterAll': 'Todos',
    'work.filterUx': 'UX & Produto',
    'work.filterGraphic': 'Design Gráfico',
    'work.view': 'Ver case',
    'case.back': 'Todos os projetos',
    'case.overview': 'Visão geral',
    'case.process': 'Processo',
    'case.highlights': 'Destaques',
    'case.gallery': 'O projeto',
    'case.learnings': 'O que eu tirei disso',
    'case.next': 'Próximo projeto',
    'case.behance': 'Ver no Behance',
    'case.notfound': 'Case não encontrado.',
    'case.backHome': 'Voltar para a home',

    'about.title': 'Sobre mim',
    'about.p1': 'A maior parte das decisões boas acontece antes da primeira tela. Por isso eu começo pelo problema, não pelo layout.',
    'about.p2': 'Atuo na fronteira entre produto e engenharia: pesquisa e fluxo de um lado, sistema de componentes e implementação do outro. Desenhar e construir a mesma coisa encurta a distância entre a decisão e o que chega na tela. Este site é um exemplo — o design e o código são meus.',
    'about.p3': 'Procuro times que tratem interface como parte do produto, não como acabamento. Formado em design pela CESAR School. Baseado em Recife, disponível para remoto e aberto a mudança.',
    'about.helloPre': 'Sou o',
    'about.helloPost': ', design engineer. Desenho produto, prototipo e entrego a interface em código.',
    'about.playlistChip': 'Minha playlist',
    'about.playlistCta': 'Ouvir no Spotify',
    'about.mapChip': 'Mapa',
    'about.mapPlace': 'Pernambuco, Brasil',
    'about.mapLocal': 'no meu relógio',
    'about.designTitle': 'Design',
    'about.codeTitle': 'Tech',

    'contact.title1': 'Vamos trabalhar',
    'contact.title2': 'juntos.',
    'contact.sub': 'Recife, Brasil. Disponível para trabalho remoto e aberto a mudança. Inglês em nível B2.',

    'footer.built': 'Desenhado e construído por Caio Torres — HTML, CSS e JavaScript, sem framework.'
  },

  en: {
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Design engineer · Recife, Brazil',
    'hero.t1': 'Interfaces that',
    'hero.t2': 'solve',
    'hero.t3': 'the right problem.',
    'hero.lead': 'I design digital products and build their interfaces. Research, flow, component systems and code — the whole path.',
    'hero.ctaWork': 'See the work',
    'hero.ctaTalk': 'Talk to me',
    'hero.d1': 'Product Design',
    'hero.d2': 'UI & UX',
    'hero.d3': 'Design Systems',
    'hero.d4': 'Front-end',

    'work.title': 'Work',
    'work.sub': 'Product, interface and graphic design work. In each one: the problem, the decision and the outcome.',
    'work.filterAll': 'All',
    'work.filterUx': 'UX & Product',
    'work.filterGraphic': 'Graphic Design',
    'work.view': 'View case',
    'case.back': 'All projects',
    'case.overview': 'Overview',
    'case.process': 'Process',
    'case.highlights': 'Highlights',
    'case.gallery': 'The project',
    'case.learnings': 'What I took from it',
    'case.next': 'Next project',
    'case.behance': 'View on Behance',
    'case.notfound': 'Case not found.',
    'case.backHome': 'Back to home',

    'about.title': 'About me',
    'about.p1': 'Most good decisions happen before the first screen. That is why I start with the problem, not the layout.',
    'about.p2': 'I work at the border between product and engineering: research and flow on one side, component systems and implementation on the other. Designing and building the same thing shortens the distance between the decision and what reaches the screen. This site is one example — the design and the code are mine.',
    'about.p3': 'I look for teams that treat interface as part of the product, not as finishing. Trained in design at CESAR School. Based in Recife, available for remote work and open to relocation.',
    'about.helloPre': "I'm",
    'about.helloPost': ', a design engineer. I design product, prototype, and ship the interface in code.',
    'about.playlistChip': 'My music playlist',
    'about.playlistCta': 'Play on Spotify',
    'about.mapChip': 'Map',
    'about.mapPlace': 'Pernambuco, Brazil',
    'about.mapLocal': 'my local time',
    'about.designTitle': 'Design',
    'about.codeTitle': 'Tech',

    'contact.title1': 'Let\'s work',
    'contact.title2': 'together.',
    'contact.sub': 'Recife, Brazil. Available for remote work and open to relocation. B2 English.',

    'footer.built': 'Designed and built by Caio Torres. HTML, CSS and JavaScript, no framework.'
  }
};

/* Tags dos projetos: escritas em PT no projects.js e traduzidas
   na renderização. O que não estiver aqui passa direto (ex.: Figma). */
const TAGS_EN = {
  'Protótipo': 'Prototype',
  'Conversão': 'Conversion',
  'Pôster': 'Poster',
  'Tipografia': 'Typography',
  'Infográfico': 'Infographic',
  'Educacional': 'Educational',
  'Publicidade': 'Advertising',
  'Esporte': 'Sports',
  'Conceito': 'Concept'
};

function tr(tag, lang) {
  return lang === 'en' ? (TAGS_EN[tag] || tag) : tag;
}
