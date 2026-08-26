/* =========================================================
   projects.js — fonte única de verdade dos projetos.
   Para adicionar um projeto novo, basta copiar um objeto
   e trocar os campos. Nada de mexer no HTML.
   ========================================================= */

const PROJECTS = [
  {
    id: 'sports-plus',
    category: 'ux',
    year: '2025',
    cover: 'assets/projects/sports-plus.jpg',
    url: 'https://www.behance.net/gallery/233742779/UXUI-Sports-Prototype',
    tags: ['UI/UX', 'Protótipo', 'Figma'],
    pt: {
      title: 'Sports++',
      subtitle: 'Protótipo de app esportivo',
      desc: 'Um app para acompanhar campeonatos sem o ruído dos portais tradicionais. O desafio foi hierarquizar muita informação — jogos, tabelas, estatísticas — numa tela pequena, sem que nada parecesse secundário. Protótipo navegável construído no Figma.'
    },
    en: {
      title: 'Sports++',
      subtitle: 'Sports app prototype',
      desc: 'An app for following championships without the noise of traditional sports portals. The challenge was ranking a lot of information — matches, standings, stats — on a small screen without anything feeling secondary. Interactive prototype built in Figma.'
    }
  },
  {
    id: 'arce',
    category: 'ux',
    year: '2025',
    cover: 'assets/projects/arce.jpg',
    url: '',
    tags: ['Web Design', 'UI Design', 'B2B'],
    pt: {
      title: 'Arce Technology',
      subtitle: 'Site institucional — broadcast e vídeo por IP',
      desc: 'Site para uma empresa que opera transporte de vídeo ao vivo por IP no Brasil e na LatAm. O problema não era estética: era traduzir infraestrutura invisível — SD-WAN, agregação de links, contribuição e distribuição — para quem assina o contrato e não é engenheiro. Seis páginas, cinco marcas parceiras, um sistema só.'
    },
    en: {
      title: 'Arce Technology',
      subtitle: 'Company website — broadcast and IP video',
      desc: 'A website for a company running live IP video transport across Brazil and LatAm. The problem was never aesthetics: it was translating invisible infrastructure — SD-WAN, link bonding, contribution and distribution — for the person who signs the contract and is not an engineer. Six pages, five partner brands, one system.'
    }
  },
  {
    id: 'dinova',
    category: 'ux',
    year: '2024',
    cover: 'assets/projects/dinova.png',
    url: 'https://www.behance.net/gallery/192261759/Landing-Page-Design-Dinova-Marketing-Digital',
    tags: ['Landing Page', 'UI Design', 'Conversão'],
    pt: {
      title: 'Dinova',
      subtitle: 'Landing page — marketing digital',
      desc: 'Landing page para uma agência de marketing digital. Toda a página foi organizada em torno de uma única pergunta: em quanto tempo a pessoa entende o que a Dinova faz e por que deveria confiar nela? Prova social e CTA aparecem cedo, sem empurrar.'
    },
    en: {
      title: 'Dinova',
      subtitle: 'Landing page — digital marketing',
      desc: 'Landing page for a digital marketing agency. The whole page was organised around one question: how fast does a visitor understand what Dinova does and why they should trust it? Social proof and CTA show up early, without pushing.'
    }
  },
  {
    id: 'luce',
    category: 'ux',
    year: '2022',
    cover: 'assets/projects/luce.png',
    url: 'https://www.behance.net/gallery/153809161/LUCE-Mobile-App',
    tags: ['Mobile', 'UI Design', 'Concept'],
    pt: {
      title: 'LUCE',
      subtitle: 'App mobile',
      desc: 'Conceito de app mobile trabalhado do fluxo à interface. Foi o projeto onde comecei a pensar em componentes em vez de telas soltas — cada elemento desenhado para se repetir de forma consistente ao longo da navegação.'
    },
    en: {
      title: 'LUCE',
      subtitle: 'Mobile app',
      desc: 'A mobile app concept taken from flow to interface. This was the project where I started thinking in components instead of loose screens — every element designed to repeat consistently across the navigation.'
    }
  },
  {
    id: 'lollapalooza',
    category: 'graphic',
    year: '2025',
    cover: 'assets/projects/lollapalooza.png',
    url: 'https://www.behance.net/gallery/224429627/Lollapalooza-Concept-Poster',
    tags: ['Pôster', 'Tipografia', 'Concept'],
    pt: {
      title: 'Lollapalooza',
      subtitle: 'Pôster conceitual',
      desc: 'Cartaz conceitual para o festival. Um lineup é, no fundo, um problema de hierarquia tipográfica: headliners precisam gritar, nomes menores precisam existir, e o conjunto ainda tem que parecer uma peça só.'
    },
    en: {
      title: 'Lollapalooza',
      subtitle: 'Concept poster',
      desc: 'A concept poster for the festival. A lineup is really a typographic hierarchy problem: headliners have to shout, smaller names still have to exist, and the whole thing has to read as one piece.'
    }
  },
  {
    id: 'coleta-seletiva',
    category: 'graphic',
    year: '2024',
    cover: 'assets/projects/coleta-seletiva.png',
    url: 'https://www.behance.net/gallery/197028773/Selective-Waste-Collection-Infographic',
    tags: ['Infográfico', 'Data Viz', 'Educacional'],
    pt: {
      title: 'Coleta Seletiva',
      subtitle: 'Infográfico educacional',
      desc: 'Infográfico sobre coleta seletiva. O objetivo era que alguém entendesse o processo inteiro sem ler um parágrafo — cor, ícone e fluxo fazendo o trabalho que o texto normalmente faria.'
    },
    en: {
      title: 'Selective Waste Collection',
      subtitle: 'Educational infographic',
      desc: 'An infographic about selective waste collection. The goal was for someone to understand the whole process without reading a paragraph — colour, icon and flow doing the work text usually does.'
    }
  },
  {
    id: 'latam-qatar',
    category: 'graphic',
    year: '2022',
    cover: 'assets/projects/latam-qatar.jpg',
    url: 'https://www.behance.net/gallery/147056345/LATAM-QATAR-Airways-Concept-Advertising',
    tags: ['Publicidade', 'Key Visual', 'Concept'],
    pt: {
      title: 'LATAM × Qatar Airways',
      subtitle: 'Peça publicitária conceitual',
      desc: 'Campanha conceitual para uma parceria entre duas companhias aéreas. O exercício foi encontrar um território visual que não pertencesse totalmente a nenhuma das duas marcas, mas que fizesse sentido para as duas.'
    },
    en: {
      title: 'LATAM × Qatar Airways',
      subtitle: 'Concept advertising',
      desc: 'A concept campaign for a partnership between two airlines. The exercise was finding a visual territory that belonged fully to neither brand, yet made sense for both.'
    }
  },
  {
    id: 'decolar',
    category: 'graphic',
    year: '2022',
    cover: 'assets/projects/decolar.jpg',
    url: 'https://www.behance.net/gallery/147056701/Decolar-Advertising-Concept',
    tags: ['Publicidade', 'Key Visual', 'Concept'],
    pt: {
      title: 'Decolar',
      subtitle: 'Peça publicitária conceitual',
      desc: 'Conceito publicitário para a Decolar. Aqui o foco foi a promessa: vender o destino, não a passagem — imagem e copy trabalhando juntas para o mesmo clique.'
    },
    en: {
      title: 'Decolar',
      subtitle: 'Concept advertising',
      desc: 'An advertising concept for Decolar. The focus here was the promise: sell the destination, not the ticket — image and copy working together toward the same click.'
    }
  },
  {
    id: 'lebron',
    category: 'graphic',
    year: '2023',
    cover: 'assets/projects/lebron.png',
    url: 'https://www.behance.net/gallery/179668577/LeBron-James-Career-Infographic',
    tags: ['Infográfico', 'Data Viz', 'Esporte'],
    pt: {
      title: 'LeBron James',
      subtitle: 'Infográfico de carreira',
      desc: 'Duas décadas de carreira condensadas em uma peça. O trabalho aqui foi de edição antes de design: decidir quais números contam a história e quais só ocupam espaço.'
    },
    en: {
      title: 'LeBron James',
      subtitle: 'Career infographic',
      desc: 'Two decades of a career condensed into one piece. The work here was editing before design: deciding which numbers tell the story and which just take up space.'
    }
  }
];
