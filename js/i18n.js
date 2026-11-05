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

    'hero.eyebrow': 'Designer · Recife, Brasil',
    'hero.t1': 'Design',
    'hero.t2': 'que dá forma',
    'hero.t3': 'ao que ainda é ideia.',
    'hero.lead': 'Apps, sites, cartazes e campanhas, do primeiro rascunho à entrega.',
    'hero.ctaWork': 'Ver o trabalho',
    'hero.ctaTalk': 'Falar comigo',

    'work.title': 'Projetos',
    'work.sub': 'Apps, sites, cartazes, infográficos e publicidade. Em cada um: o problema, a decisão e o resultado.',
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
    'about.p1': 'Toda ideia começa vaga. Meu trabalho é dar a ela uma forma que dá para ver, discutir e aprovar.',
    'about.p2': 'O formato muda a cada projeto: app, site, cartaz, infográfico, campanha, vídeo. O processo não. Entender o problema de verdade, decidir o que importa e acompanhar a execução até o detalhe. Este site é um exemplo: desenhei e construí do zero.',
    'about.p3': 'Procuro times e clientes que tratem design como parte do resultado, não como acabamento. Formado em design pela CESAR School. Baseado em Recife, disponível para remoto e aberto a mudança.',
    'about.helloPre': 'Sou o',
    'about.helloPost': ', designer. Pego a ideia ainda solta e devolvo pronta para ser vista, usada e lançada.',
    'about.playlistChip': 'Minha playlist',
    'about.playlistCta': 'Ouvir no Spotify',
    'about.mapChip': 'Mapa',
    'about.mapPlace': 'Pernambuco, Brasil',
    'about.mapLocal': 'no meu relógio',
    'about.designTitle': 'Design',
    'about.codeTitle': 'Tech',
    /* Só as etiquetas de habilidade que mudam de idioma; as outras
       (Figma, UI Design, Photoshop...) são iguais nos dois. */
    'about.tagGraphic': 'Design gráfico',
    'about.tagVideo': 'Edição de vídeo',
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

    'hero.eyebrow': 'Designer · Recife, Brazil',
    'hero.t1': 'Design',
    'hero.t2': 'that turns ideas',
    'hero.t3': 'into finished work.',
    'hero.lead': 'Apps, websites, posters, and campaigns, from first sketch to final file.',
    'hero.ctaWork': 'See the work',
    'hero.ctaTalk': 'Get in touch',

    'work.title': 'Work',
    'work.sub': 'Apps, websites, posters, infographics, and ads. Each one shows the problem, the call I made, and what came of it.',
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
    'about.p1': 'Every idea starts out vague. My job is to give it a shape people can look at, argue about, and sign off on.',
    'about.p2': "The format changes with every project: an app, a website, a poster, an infographic, a campaign, a video. The process doesn't. Figure out the real problem, decide what matters, and see the execution through down to the details. This site is one example. I designed it and built it from scratch.",
    'about.p3': 'I look for teams and clients who treat design as part of the result, not a coat of paint at the end. Design degree from CESAR School. Based in Recife, available for remote work and open to relocation.',
    'about.helloPre': "I'm",
    'about.helloPost': ', a designer. I take loose ideas and get them ready to be seen, used, and launched.',
    /* "On repeat" é o que um site americano escreveria aqui. "My music
       playlist" é correto e soa a legenda de tradução. */
    'about.playlistChip': 'On repeat',
    'about.playlistCta': 'Play on Spotify',
    'about.mapChip': 'Based in',
    'about.mapPlace': 'Pernambuco, Brazil',
    'about.mapLocal': 'my time',
    'about.designTitle': 'Design',
    'about.codeTitle': 'Tech',
    'about.tagGraphic': 'Graphic design',
    'about.tagVideo': 'Video editing',
    'about.tagProto': 'Prototyping',

    'contact.title1': 'Let\'s make',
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
