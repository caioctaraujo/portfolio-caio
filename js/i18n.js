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

    'hero.eyebrow': 'Recife, Brasil — disponível para novos projetos',
    'hero.title1': 'Design de produto',
    'hero.title2': 'com mão no código.',
    'hero.lead': 'Sou Caio, designer de produto (UI/UX) em transição para Design Engineering. Desenho interfaces que resolvem problemas reais — e agora também as construo.',
    'hero.ctaWork': 'Ver projetos',
    'hero.ctaTalk': 'Vamos conversar',

    'work.title': 'Projetos',
    'work.sub': 'Seleção de trabalhos de produto, interface e design gráfico.',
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
    'about.p1': 'Gosto da parte menos glamourosa do trabalho: entender o problema antes de desenhar a tela. É onde a maioria das decisões boas acontece.',
    'about.p2': 'Hoje estou me especializando em Design Engineering — quero encurtar a distância entre o que eu desenho no Figma e o que chega no navegador. Este site, aliás, é o primeiro projeto dessa fase: HTML, CSS e JavaScript escritos do zero.',
    'about.p3': 'Trabalho bem em contextos onde design e engenharia se conversam de perto, e procuro times que tratem interface como parte do produto, não como acabamento.',
    'about.helloPre': 'Sou o',
    'about.helloPost': ', designer de produto aprendendo a construir o que desenha.',
    'about.playlistChip': 'Minha playlist',
    'about.playlistCta': 'Ouvir no Spotify',
    'about.mapChip': 'Mapa',
    'about.mapPlace': 'Pernambuco, Brasil',
    'about.mapLocal': 'no meu relógio',
    'about.designTitle': 'Design',
    'about.codeTitle': 'Tech',

    'contact.title': 'Vamos construir algo juntos.',
    'contact.sub': 'Aberto a oportunidades de product design e design engineering.',

    'footer.built': 'Feito à mão com HTML, CSS e JavaScript.'
  },

  en: {
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Recife, Brazil — available for new projects',
    'hero.title1': 'Product design',
    'hero.title2': 'with hands on the code.',
    'hero.lead': "I'm Caio, a product designer (UI/UX) moving into design engineering. I design interfaces that solve real problems — and now I build them too.",
    'hero.ctaWork': 'See the work',
    'hero.ctaTalk': "Let's talk",

    'work.title': 'Work',
    'work.sub': 'A selection of product, interface and graphic design work.',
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
    'about.p1': 'I like the less glamorous part of the job: understanding the problem before drawing the screen. That is where most of the good decisions happen.',
    'about.p2': "Right now I'm specialising in design engineering — I want to shorten the distance between what I draw in Figma and what lands in the browser. This site, in fact, is the first project of that phase: HTML, CSS and JavaScript written from scratch.",
    'about.p3': 'I work well where design and engineering talk closely, and I look for teams that treat interface as part of the product, not as finishing.',
    'about.helloPre': "I'm",
    'about.helloPost': ', a product designer learning to build what he designs.',
    'about.playlistChip': 'My music playlist',
    'about.playlistCta': 'Play on Spotify',
    'about.mapChip': 'Map',
    'about.mapPlace': 'Pernambuco, Brazil',
    'about.mapLocal': 'my local time',
    'about.designTitle': 'Design',
    'about.codeTitle': 'Tech',

    'contact.title': "Let's build something together.",
    'contact.sub': 'Open to product design and design engineering opportunities.',

    'footer.built': 'Handcrafted with HTML, CSS and JavaScript.'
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
