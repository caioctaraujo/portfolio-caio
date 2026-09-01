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
    'hero.lead': 'Desenho produtos digitais e implemento a interface deles. Pesquisa, fluxo, sistema de componentes e código: o caminho inteiro.',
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
    'about.p2': 'Atuo na fronteira entre produto e engenharia: pesquisa e fluxo de um lado, sistema de componentes e implementação do outro. Desenhar e construir a mesma coisa encurta a distância entre a decisão e o que chega na tela. Este site é um exemplo, com design e código meus.',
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
    /* Única etiqueta de habilidade que muda de idioma; as outras
       (Figma, UI Design, Photoshop...) são iguais nos dois. */
    'about.tagProto': 'Prototipagem',

    'contact.title1': 'Vamos trabalhar',
    'contact.title2': 'juntos.',
    'contact.sub': 'Recife, Brasil. Disponível para trabalho remoto e aberto a mudança. Inglês em nível B2.',

    'footer.built': 'Desenhado e construído por Caio Torres. HTML, CSS e JavaScript, sem framework.'
  },

  /* O inglês não é tradução do português: é uma versão escrita em inglês.
     Isso muda três coisas. A pontuação segue o padrão dos EUA (vírgula
     de série antes do "and"), as contrações aparecem onde um falante
     nativo usaria, e algumas frases dizem outra coisa porque o
     equivalente literal soaria estrangeiro. Ao editar, edite os dois
     idiomas com essa liberdade, não traduza um a partir do outro. */
  en: {
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Design engineer · Recife, Brazil',
    'hero.t1': 'Interfaces that',
    'hero.t2': 'solve',
    'hero.t3': 'the right problem.',
    /* "o caminho inteiro" vira "end to end", que é como se fala disso
       em produto nos EUA. A tradução literal soaria poética demais. */
    'hero.lead': 'I design digital products and build their interfaces. Research, flows, component systems, and code: end to end.',
    'hero.ctaWork': 'See the work',
    'hero.ctaTalk': 'Get in touch',
    'hero.d1': 'Product Design',
    'hero.d2': 'UI & UX',
    'hero.d3': 'Design Systems',
    'hero.d4': 'Front-end',

    'work.title': 'Work',
    'work.sub': 'Product, interface, and graphic design. Each one shows the problem, the call I made, and what came of it.',
    'work.filterAll': 'All',
    'work.filterUx': 'UX & Product',
    'work.filterGraphic': 'Graphic Design',
    'work.view': 'Case study',
    'case.back': 'All work',
    'case.overview': 'Overview',
    'case.process': 'Process',
    'case.highlights': 'Highlights',
    'case.gallery': 'The work',
    'case.learnings': 'Takeaways',
    'case.next': 'Next project',
    'case.behance': 'View on Behance',
    'case.notfound': 'That case is not here.',
    'case.backHome': 'Back home',

    'about.title': 'About',
    'about.p1': 'The best decisions get made before the first screen exists. So I start with the problem, not the layout.',
    'about.p2': 'I work where product meets engineering: research and flows on one side, component systems and implementation on the other. Designing and building the same thing closes the gap between a decision and what actually ships. This site is one example. The design and the code are both mine.',
    'about.p3': 'I look for teams that treat the interface as part of the product, not as a coat of paint at the end. Design degree from CESAR School. Based in Recife, available for remote work and open to relocation.',
    'about.helloPre': "I'm",
    'about.helloPost': ', a design engineer. I design the product, prototype it, and ship the interface in code.',
    /* "On repeat" é o que um site americano escreveria aqui. "My music
       playlist" é correto e soa a legenda de tradução. */
    'about.playlistChip': 'On repeat',
    'about.playlistCta': 'Play on Spotify',
    'about.mapChip': 'Based in',
    'about.mapPlace': 'Pernambuco, Brazil',
    'about.mapLocal': 'my time',
    'about.designTitle': 'Design',
    'about.codeTitle': 'Tech',
    'about.tagProto': 'Prototyping',

    'contact.title1': 'Let\'s build',
    'contact.title2': 'something.',
    /* O português diz "Inglês em nível B2". Num site em inglês, declarar
       o próprio nível de inglês é justamente o que entrega que o texto
       não é nativo, então aqui vira bilinguismo, que é o fato útil. */
    'contact.sub': 'Recife, Brazil. Available for remote work and open to relocation. Portuguese and English.',

    'footer.built': 'Designed and built by Caio Torres. HTML, CSS, and JavaScript. No framework.'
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
