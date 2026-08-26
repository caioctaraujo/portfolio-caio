/* =========================================================
   cases.js — conteúdo das páginas de case.
   A chave de cada objeto é o mesmo id usado em projects.js.

   Formato de cada case:
     facts      → linha de metadados no topo (papel, ano, ferramentas…)
     images     → imagens da galeria, em ordem
     pt / en    → todo o texto, nos dois idiomas
       overview   parágrafo de abertura
       challenge  { title, text }
       process    [ { title, text } ]   (opcional)
       highlights [ { title, text } ]   (opcional)
       learnings  [ texto ]             (opcional)
       note       aviso no topo         (opcional)
   ========================================================= */

const CASES = {

  /* ---------------------------------------------- SPORTS++ */
  'sports-plus': {
    images: [1,2,3,4].map(function (n) {
      return 'assets/cases/sports-plus/' + String(n).padStart(2, '0') + '.jpg';
    }),
    facts: [
      { label: { pt: 'Papel',       en: 'Role' },     value: { pt: 'Product Design, UI/UX', en: 'Product Design, UI/UX' } },
      { label: { pt: 'Duração',     en: 'Timeline' }, value: { pt: '6 meses',               en: '6 months' } },
      { label: { pt: 'Ano',         en: 'Year' },     value: { pt: '2025',                  en: '2025' } },
      { label: { pt: 'Ferramentas', en: 'Tools' },    value: { pt: 'Figma',                 en: 'Figma' } }
    ],
    pt: {
      overview: 'Sports++ é uma plataforma de streaming de futebol centrada no usuário, que combina hiperpersonalização e interatividade em tempo real com uma interface intuitiva e fluida. O objetivo é transformar a forma como o torcedor consome conteúdo esportivo — sair do modelo de "canal ligado" e chegar em algo que responde ao que aquela pessoa específica quer ver.',
      challenge: {
        title: 'O desafio',
        text: 'De que forma as deficiências atuais de usabilidade, hiperpersonalização e interatividade nas plataformas de streaming esportivo afetam o engajamento e a retenção dos usuários — e quais elementos de UI e UX podem fechar essas lacunas?'
      },
      process: [
        { title: 'Research',   text: 'Levantamento das dores em plataformas existentes: o que o torcedor procura, onde ele desiste e o que ele não encontra.' },
        { title: 'User Flow',  text: 'Mapeamento dos caminhos principais — assistir ao vivo, acompanhar estatísticas, rever lances — antes de desenhar qualquer tela.' },
        { title: 'Wireframes', text: 'Estrutura em baixa fidelidade para resolver hierarquia e densidade de informação sem a distração do visual.' },
        { title: 'UI Design',  text: 'Sistema visual em torno do laranja de destaque sobre base escura, com tipografia SF Pro e componentes reaproveitáveis.' },
        { title: 'Produto',    text: 'Protótipo navegável e testado, com o fluxo completo da plataforma.' }
      ],
      highlights: [
        { title: 'Experiência hiperpersonalizada', text: 'Conteúdo montado a partir do comportamento, dos times e das ligas de preferência do usuário.' },
        { title: 'Estatísticas ao vivo',           text: 'Acesso em tempo real a posse de bola, chutes, cartões e mais, sem sair da transmissão.' },
        { title: 'Melhores momentos e replay',     text: 'Salvar, rever e compartilhar lances no instante em que acontecem.' },
        { title: 'Protótipo testado',              text: 'Testes de usabilidade focados em clareza, acessibilidade e desempenho interativo guiaram o resultado final.' }
      ],
      learnings: [
        'Densidade de informação é um problema de hierarquia, não de espaço: quando tudo tem o mesmo peso visual, o usuário não lê nada.',
        'Personalização só funciona se for visível. O usuário precisa perceber que a plataforma está respondendo a ele.',
        'Testar o protótipo mudou decisões que pareciam óbvias no Figma e não eram na mão de outra pessoa.'
      ]
    },
    en: {
      overview: 'Sports++ is a user-centered football streaming platform combining hyper-personalisation and real-time interactivity with an intuitive, fluid interface. The goal is to change how fans consume sports content — moving away from the "channel is on" model toward something that responds to what that specific person wants to watch.',
      challenge: {
        title: 'The challenge',
        text: 'How do current shortcomings in usability, hyper-personalisation and interactivity across sports streaming platforms affect user engagement and retention — and which UI and UX elements can close those gaps?'
      },
      process: [
        { title: 'Research',   text: 'Mapping pain points in existing platforms: what fans look for, where they drop off, and what they never find.' },
        { title: 'User flow',  text: 'Charting the main paths — watching live, following stats, rewatching plays — before drawing a single screen.' },
        { title: 'Wireframes', text: 'Low-fidelity structure to solve hierarchy and information density without the distraction of visual design.' },
        { title: 'UI design',  text: 'A visual system built on accent orange over a dark base, SF Pro typography and reusable components.' },
        { title: 'Product',    text: 'A navigable, tested prototype covering the full platform flow.' }
      ],
      highlights: [
        { title: 'Hyper-personalised experience', text: 'Content assembled from the user’s behaviour, favourite teams and preferred leagues.' },
        { title: 'Live match stats',              text: 'Real-time possession, shots, cards and more without leaving the broadcast.' },
        { title: 'Highlights and instant replay', text: 'Save, rewatch and share plays the moment they happen.' },
        { title: 'User-tested prototype',         text: 'Usability tests focused on clarity, accessibility and interactive performance shaped the final product.' }
      ],
      learnings: [
        'Information density is a hierarchy problem, not a space problem: when everything carries the same visual weight, people read none of it.',
        'Personalisation only works when it is visible. Users need to feel the platform responding to them.',
        'Testing the prototype changed decisions that looked obvious in Figma and were not in someone else’s hands.'
      ]
    }
  },

  /* ------------------------------------------------ DINOVA */
  'dinova': {
    images: [1,2,3,4,5].map(function (n) {
      return 'assets/cases/dinova/' + String(n).padStart(2, '0') + '.jpg';
    }),
    facts: [
      { label: { pt: 'Papel',       en: 'Role' },   value: { pt: 'UI Design, Landing Page', en: 'UI Design, Landing Page' } },
      { label: { pt: 'Cliente',     en: 'Client' }, value: { pt: 'Dinova — marketing digital', en: 'Dinova — digital marketing' } },
      { label: { pt: 'Ano',         en: 'Year' },   value: { pt: '2024', en: '2024' } },
      { label: { pt: 'Ferramentas', en: 'Tools' },  value: { pt: 'Figma', en: 'Figma' } }
    ],
    pt: {
      overview: 'Landing page para a Dinova, agência de marketing digital focada em resultado. A página inteira foi organizada em torno de uma única pergunta: em quanto tempo a pessoa entende o que a Dinova faz e por que deveria confiar nela?',
      challenge: {
        title: 'O desafio',
        text: 'Agência de marketing é um mercado onde todo mundo promete a mesma coisa. A página precisava responder rápido a três dúvidas — o que vocês fazem, para quem, e que resultado já entregaram — antes de pedir qualquer coisa do visitante.'
      },
      process: [
        { title: 'Estrutura', text: 'Sequência das seções definida pela ordem em que as dúvidas aparecem na cabeça do visitante, não pela ordem em que a agência gosta de se apresentar.' },
        { title: 'Hierarquia', text: 'Um destaque por seção. O laranja da marca só aparece onde existe uma decisão a tomar — botão, número, palavra-chave.' },
        { title: 'Interface',  text: 'Base escura para os blocos de argumentação, blocos claros para respiro, e um único formulário no fim do percurso.' }
      ],
      highlights: [
        { title: 'Quem somos',        text: 'Posicionamento em dois parágrafos curtos, logo depois da promessa do topo.' },
        { title: 'Seis serviços',     text: 'Criação de sites, social media, tráfego pago, identidade visual, captação audiovisual e Google Meu Negócio — em grade escaneável.' },
        { title: 'Prova em números',  text: 'Bloco de resultados em destaque, com os números que a agência usa como argumento comercial.' },
        { title: 'Um CTA por vez',    text: 'Cada seção termina em uma única ação, sempre a mesma: solicitar a análise gratuita.' }
      ],
      learnings: [
        'Landing page não é site institucional: cada seção existe para derrubar uma objeção específica.',
        'Prova social e número funcionam melhor cedo do que no rodapé.'
      ]
    },
    en: {
      overview: 'A landing page for Dinova, a results-focused digital marketing agency. The whole page was organised around a single question: how fast does a visitor understand what Dinova does and why they should trust it?',
      challenge: {
        title: 'The challenge',
        text: 'Marketing agencies are a market where everyone promises the same thing. The page had to answer three doubts quickly — what you do, who for, and what results you have delivered — before asking anything of the visitor.'
      },
      process: [
        { title: 'Structure', text: 'Section order driven by the order doubts appear in the visitor’s head, not by the order the agency likes to present itself.' },
        { title: 'Hierarchy', text: 'One highlight per section. The brand orange appears only where there is a decision to make — button, number, keyword.' },
        { title: 'Interface', text: 'Dark base for the argument blocks, light blocks for breathing room, and a single form at the end of the path.' }
      ],
      highlights: [
        { title: 'Who we are',      text: 'Positioning in two short paragraphs, right after the promise at the top.' },
        { title: 'Six services',    text: 'Websites, social media, paid traffic, visual identity, video production and Google Business Profile — in a scannable grid.' },
        { title: 'Proof in numbers',text: 'A highlighted results block carrying the numbers the agency uses commercially.' },
        { title: 'One CTA at a time', text: 'Every section ends in a single action, always the same one: request the free analysis.' }
      ],
      learnings: [
        'A landing page is not a company website: each section exists to knock down one specific objection.',
        'Social proof and numbers work better early than in the footer.'
      ]
    }
  }
};

/* Restante dos cases — separado só para o arquivo não virar um bloco único. */
Object.assign(CASES, {

  /* -------------------------------------------------- LUCE */
  'luce': {
    images: [1,2,3,4,5,6,7,8,9,10,11].map(function (n) {
      return 'assets/cases/luce/' + String(n).padStart(2, '0') + '.jpg';
    }),
    facts: [
      { label: { pt: 'Papel',       en: 'Role' },  value: { pt: 'UX Research, UI Design', en: 'UX Research, UI Design' } },
      { label: { pt: 'Tipo',        en: 'Type' },  value: { pt: 'App mobile — conceito',  en: 'Mobile app — concept' } },
      { label: { pt: 'Ano',         en: 'Year' },  value: { pt: '2022', en: '2022' } },
      { label: { pt: 'Ferramentas', en: 'Tools' }, value: { pt: 'Figma', en: 'Figma' } }
    ],
    pt: {
      overview: 'LUCE é um conceito de aplicativo para controle e otimização do consumo de energia elétrica dentro de casa. Foi o projeto onde saí do "desenhar telas" e entrei em pesquisa de verdade: problema, hipóteses, stakeholders e só depois interface.',
      challenge: {
        title: 'O problema',
        text: 'A conta de luz subindo e o morador sem nenhuma visibilidade sobre onde o consumo acontece. A pergunta que guiou o projeto: de que forma podemos contribuir com a otimização de gastos e o controle de energia dentro do ambiente doméstico?'
      },
      process: [
        { title: 'Hipóteses',    text: 'Três recortes da mesma questão — uma pergunta relacional (consumo x conhecimento do morador), uma descritiva (que métodos e ferramentas já são usados) e uma causal (efeitos do gasto excessivo a longo prazo).' },
        { title: 'Stakeholders', text: 'Mapa de quem é afetado: moradores e pagadores da conta no centro, e ao redor produtoras de energia, bancos, governo, ambientalistas, pequenos negócios e investidores do setor.' },
        { title: 'Protótipo',    text: 'Fluxo completo em alta fidelidade, do onboarding ao acompanhamento por aparelho.' },
        { title: 'Interface',    text: 'Direção minimalista com consistência e padronização como regra — mesma estrutura de card, mesmo espaçamento, mesmo padrão de botão em todo o app.' }
      ],
      highlights: [
        { title: 'Consumo por aparelho', text: 'O morador vê onde a energia está indo, não só quanto custou no fim do mês.' },
        { title: 'Chatbot de apoio',     text: 'FAQ e dicas de economia dentro do próprio app, no lugar de um manual que ninguém lê.' },
        { title: 'Sistema antes de tela', text: 'Componentes pensados para se repetir de forma consistente ao longo da navegação.' }
      ],
      learnings: [
        'Começar pelas hipóteses muda o projeto inteiro: sem elas, eu teria desenhado um dashboard bonito respondendo à pergunta errada.',
        'O mapa de stakeholders mostrou que o problema tem mais lados do que o usuário final — e isso apareceu no produto.'
      ]
    },
    en: {
      overview: 'LUCE is a mobile app concept for controlling and optimising household electricity use. It was the project where I moved past "drawing screens" into real research: problem, hypotheses, stakeholders, and only then interface.',
      challenge: {
        title: 'The problem',
        text: 'Electricity bills rising while residents have no visibility into where the consumption actually happens. The guiding question: how can we contribute to optimising spend and controlling energy inside the home?'
      },
      process: [
        { title: 'Hypotheses',   text: 'Three cuts of the same question — a relational one (consumption vs. resident awareness), a descriptive one (what methods and tools are already used) and a causal one (long-term effects of excessive use).' },
        { title: 'Stakeholders', text: 'A map of who is affected: residents and bill payers at the centre, surrounded by energy producers, banks, government, environmentalists, small businesses and sector investors.' },
        { title: 'Prototype',    text: 'A full high-fidelity flow, from onboarding to per-appliance tracking.' },
        { title: 'Interface',    text: 'A minimalist direction with consistency and standardisation as the rule — same card structure, same spacing, same button pattern throughout.' }
      ],
      highlights: [
        { title: 'Per-appliance usage', text: 'Residents see where the energy is going, not just what it cost at month end.' },
        { title: 'Support chatbot',     text: 'FAQ and saving tips inside the app, instead of a manual nobody reads.' },
        { title: 'System before screen', text: 'Components designed to repeat consistently across the navigation.' }
      ],
      learnings: [
        'Starting from hypotheses changes the whole project: without them I would have designed a pretty dashboard answering the wrong question.',
        'The stakeholder map showed the problem has more sides than the end user — and that showed up in the product.'
      ]
    }
  },

  /* ------------------------------------------------ NATURA */
  /* ------------------------------------------ LOLLAPALOOZA */
  'lollapalooza': {
    images: [1,2,3,4,5,6].map(function (n) {
      return 'assets/cases/lollapalooza/' + String(n).padStart(2, '0') + '.jpg';
    }),
    facts: [
      { label: { pt: 'Papel',       en: 'Role' },  value: { pt: 'Design gráfico', en: 'Graphic design' } },
      { label: { pt: 'Tipo',        en: 'Type' },  value: { pt: 'Pôster conceitual', en: 'Concept poster' } },
      { label: { pt: 'Ano',         en: 'Year' },  value: { pt: '2025', en: '2025' } },
      { label: { pt: 'Ferramentas', en: 'Tools' }, value: { pt: 'Photoshop, Illustrator', en: 'Photoshop, Illustrator' } }
    ],
    pt: {
      overview: 'Cartaz conceitual para o festival. Um lineup é, no fundo, um problema de hierarquia tipográfica: headliners precisam gritar, nomes menores precisam existir, e o conjunto ainda tem que parecer uma peça só.',
      challenge: {
        title: 'O desafio',
        text: 'Encaixar dezenas de nomes de tamanhos de importância diferentes em uma composição que continue legível de longe e interessante de perto.'
      },
      learnings: [
        'Em cartaz de festival, o espaço em branco é o que separa lineup de lista.'
      ]
    },
    en: {
      overview: 'A concept poster for the festival. A lineup is really a typographic hierarchy problem: headliners have to shout, smaller names still have to exist, and the whole thing has to read as one piece.',
      challenge: {
        title: 'The challenge',
        text: 'Fitting dozens of names of different importance into a composition that stays legible from across the room and rewards a closer look.'
      },
      learnings: [
        'On a festival poster, white space is what separates a lineup from a list.'
      ]
    }
  },

  /* --------------------------------------- COLETA SELETIVA */
  'coleta-seletiva': {
    images: [1,2,3,4,5,6,7].map(function (n) {
      return 'assets/cases/coleta-seletiva/' + String(n).padStart(2, '0') + '.jpg';
    }),
    facts: [
      { label: { pt: 'Papel',       en: 'Role' },  value: { pt: 'Design da informação', en: 'Information design' } },
      { label: { pt: 'Tipo',        en: 'Type' },  value: { pt: 'Infográfico educacional', en: 'Educational infographic' } },
      { label: { pt: 'Ano',         en: 'Year' },  value: { pt: '2024', en: '2024' } },
      { label: { pt: 'Ferramentas', en: 'Tools' }, value: { pt: 'Illustrator', en: 'Illustrator' } }
    ],
    pt: {
      overview: 'Infográfico sobre coleta seletiva. O objetivo era que alguém entendesse o processo inteiro sem ler um parágrafo — cor, ícone e fluxo fazendo o trabalho que o texto normalmente faria.',
      challenge: {
        title: 'O desafio',
        text: 'Conteúdo educativo compete com a atenção de quem não pediu para ser educado. A peça precisava entregar o essencial numa passada de olho e o detalhe só para quem parasse.'
      },
      learnings: [
        'Quando o assunto já tem um código de cor conhecido pelo público, brigar com ele custa mais do que ganha.'
      ]
    },
    en: {
      overview: 'An infographic about selective waste collection. The goal was for someone to understand the whole process without reading a paragraph — colour, icon and flow doing the work text usually does.',
      challenge: {
        title: 'The challenge',
        text: 'Educational content competes for the attention of people who did not ask to be educated. The piece had to deliver the essentials at a glance and the detail only to whoever stopped.'
      },
      learnings: [
        'When a subject already has a colour code the audience knows, fighting it costs more than it gains.'
      ]
    }
  },

  /* --------------------------------------------- LATAM × QATAR */
  'latam-qatar': {
    images: [1,2,3].map(function (n) {
      return 'assets/cases/latam-qatar/' + String(n).padStart(2, '0') + '.jpg';
    }),
    facts: [
      { label: { pt: 'Papel',       en: 'Role' },  value: { pt: 'Direção de arte', en: 'Art direction' } },
      { label: { pt: 'Tipo',        en: 'Type' },  value: { pt: 'Peça publicitária conceitual', en: 'Concept advertising' } },
      { label: { pt: 'Ano',         en: 'Year' },  value: { pt: '2022', en: '2022' } },
      { label: { pt: 'Ferramentas', en: 'Tools' }, value: { pt: 'Photoshop', en: 'Photoshop' } }
    ],
    pt: {
      overview: 'Campanha conceitual para uma parceria entre duas companhias aéreas. O exercício foi encontrar um território visual que não pertencesse totalmente a nenhuma das duas marcas, mas que fizesse sentido para as duas.',
      challenge: {
        title: 'O desafio',
        text: 'Co-branding é um problema de equilíbrio: se uma marca domina, a outra vira patrocinadora. A peça precisava ler como uma coisa só.'
      },
      learnings: [
        'Em campanha de duas marcas, a solução costuma estar no que elas têm em comum, não na soma dos dois manuais.'
      ]
    },
    en: {
      overview: 'A concept campaign for a partnership between two airlines. The exercise was finding a visual territory that belonged fully to neither brand, yet made sense for both.',
      challenge: {
        title: 'The challenge',
        text: 'Co-branding is a balance problem: if one brand dominates, the other becomes a sponsor. The piece had to read as one thing.'
      },
      learnings: [
        'In a two-brand campaign, the answer usually sits in what they share, not in the sum of both guidelines.'
      ]
    }
  },

  /* ----------------------------------------------- DECOLAR */
  'decolar': {
    images: [1,2,3].map(function (n) {
      return 'assets/cases/decolar/' + String(n).padStart(2, '0') + '.jpg';
    }),
    facts: [
      { label: { pt: 'Papel',       en: 'Role' },  value: { pt: 'Direção de arte', en: 'Art direction' } },
      { label: { pt: 'Tipo',        en: 'Type' },  value: { pt: 'Peça publicitária conceitual', en: 'Concept advertising' } },
      { label: { pt: 'Ano',         en: 'Year' },  value: { pt: '2022', en: '2022' } },
      { label: { pt: 'Ferramentas', en: 'Tools' }, value: { pt: 'Photoshop', en: 'Photoshop' } }
    ],
    pt: {
      overview: 'Conceito publicitário para a Decolar. O foco foi a promessa: vender o destino, não a passagem — imagem e copy trabalhando juntas para o mesmo clique.',
      challenge: {
        title: 'O desafio',
        text: 'Anúncio de passagem aérea costuma competir por preço. A proposta era competir por desejo e deixar o preço como consequência.'
      },
      learnings: [
        'Quando a imagem já diz o destino, a copy pode ser curta — e fica melhor.'
      ]
    },
    en: {
      overview: 'An advertising concept for Decolar. The focus was the promise: sell the destination, not the ticket — image and copy working together toward the same click.',
      challenge: {
        title: 'The challenge',
        text: 'Airfare ads usually compete on price. The proposal was to compete on desire and let price be a consequence.'
      },
      learnings: [
        'When the image already says the destination, the copy can be short — and it is better for it.'
      ]
    }
  },

  /* ------------------------------------------------ LEBRON */
  'lebron': {
    images: [1,2,3,4].map(function (n) {
      return 'assets/cases/lebron/' + String(n).padStart(2, '0') + '.jpg';
    }),
    facts: [
      { label: { pt: 'Papel',       en: 'Role' },  value: { pt: 'Design da informação', en: 'Information design' } },
      { label: { pt: 'Tipo',        en: 'Type' },  value: { pt: 'Infográfico de carreira', en: 'Career infographic' } },
      { label: { pt: 'Ano',         en: 'Year' },  value: { pt: '2023', en: '2023' } },
      { label: { pt: 'Ferramentas', en: 'Tools' }, value: { pt: 'Illustrator', en: 'Illustrator' } }
    ],
    pt: {
      overview: 'Duas décadas de carreira condensadas em uma peça. O trabalho aqui foi de edição antes de design: decidir quais números contam a história e quais só ocupam espaço.',
      challenge: {
        title: 'O desafio',
        text: 'Carreira longa gera dado demais. O risco era montar uma tabela bonita em vez de uma narrativa.'
      },
      learnings: [
        'Em data viz, cortar dado é decisão de design — e normalmente a mais importante.'
      ]
    },
    en: {
      overview: 'Two decades of a career condensed into one piece. The work here was editing before design: deciding which numbers tell the story and which just take up space.',
      challenge: {
        title: 'The challenge',
        text: 'A long career produces too much data. The risk was building a pretty table instead of a narrative.'
      },
      learnings: [
        'In data viz, cutting data is a design decision — usually the most important one.'
      ]
    }
  }

});


/* =========================================================
   SPORTS++ — conteúdo estendido (blocks)

   Este case tem material muito mais rico que os outros: veio
   da apresentação do TCC no Figma. Em vez de forçar tudo no
   formato padrão, ele usa `blocks` — uma lista de blocos que
   o case.js sabe montar. Tipos disponíveis:

     steps    lista numerada        { title, items:[{title,text}] }
     figure   imagem grande         { title?, text?, src, caption? }
     features tela a tela           { title, items:[{title,bullets[],src}] }
     swatches paleta + tipografia   { title, colors[], font, src }
     cards    grade de destaques    { title, items:[{title,text}] }
     list     lista simples         { title, items:[] }
     text     parágrafos            { title, body:[] }

   Se um case tem `blocks`, ele substitui process/gallery/highlights.
   ========================================================= */

var SP = 'assets/cases/sports-plus/';

CASES['sports-plus'].blocks = {

  pt: [
    {
      type: 'steps',
      title: 'Caminho metodológico',
      items: [
        { title: 'Análise comparativa', text: 'Benchmarking de YouTube, Twitch, DAZN e Prime Video em três frentes: usabilidade, personalização e interatividade. O objetivo era achar onde todas falham ao mesmo tempo.' },
        { title: 'Revisão de literatura', text: 'Nielsen, Norman e Krug para princípios de usabilidade; Accenture e Forrester para a expectativa de fluidez e controle; Böcker e Wenz para interação contextual em tempo real.' },
        { title: 'Mapeamento da jornada', text: 'Entender na prática como o torcedor usa as plataformas hoje e onde ele trava. O mapeamento revelou pontos de frustração recorrentes e as oportunidades mais diretas.' },
        { title: 'Desenvolvimento do protótipo', text: 'Média fidelidade por escolha, não por limitação: dá para validar fluxo, lógica de navegação e estrutura sem o peso do acabamento visual — e ajustar rápido.' },
        { title: 'Testes de usabilidade', text: 'Tarefas reais alinhadas à jornada ideal: favoritar um jogo, conferir estatísticas ao vivo, votar em uma enquete, salvar um lance e voltar nele depois.' }
      ]
    },

    {
      type: 'figure',
      title: 'Onde as plataformas atuais falham',
      text: 'Quatro plataformas avaliadas nas três frentes. Nenhuma resolve as três ao mesmo tempo — e a interatividade é a lacuna mais aberta do mercado.',
      src: SP + 'f-benchmark.jpg',
      caption: 'Análise comparativa: YouTube, Twitch, DAZN e Prime Video.'
    },

    {
      type: 'figure',
      title: 'Jornada e fluxo do usuário',
      text: 'O mapeamento saiu do "o que a plataforma oferece" para "o que a pessoa está tentando fazer" — e virou fluxo antes de virar tela. Quais caminhos existem, onde eles se cruzam e onde o usuário pode se perder. É daí que vieram as decisões de hierarquia do produto.',
      src: SP + 'f-userflow.jpg',
      caption: 'User flow completo da plataforma.'
    },

    {
      type: 'swatches',
      title: 'Sistema visual',
      text: 'Base escura para o conteúdo do jogo respirar, laranja como cor de ação e uma única família tipográfica em quatro pesos. Pouca variável, muita repetição.',
      colors: [
        { name: 'Laranja',    hex: '#E2660C' },
        { name: 'Cinza',      hex: '#3D3E52' },
        { name: 'Menu',       hex: '#111217' },
        { name: 'Fundo',      hex: '#191924' },
        { name: 'Branco',     hex: '#FFFFFF' }
      ],
      font: { name: 'SF Pro', weights: 'Light · Regular · Bold · Black' },
      src: SP + 'f-styleguide.jpg'
    },

    {
      type: 'features',
      title: 'A plataforma, tela por tela',
      items: [
        {
          title: 'Home',
          src: SP + 's-home.jpg',
          frame: true,
          bullets: ['Jogo em destaque com placar, tempo, estatísticas e acesso direto à transmissão', 'Carrossel de jogos ao vivo', 'Perfil e time favorito sempre visíveis', 'Conteúdo montado a partir do comportamento do usuário']
        },
        {
          title: 'Melhores momentos',
          src: SP + 's-highlights.jpg',
          frame: true,
          bullets: ['Clipes dos lances principais', 'Filtros por tipo de jogada, time e competição', 'Salvar lances em uma biblioteca pessoal', 'Engajamento que continua depois do apito final']
        },
        {
          title: 'Lobby da partida',
          src: SP + 's-match.jpg',
          frame: true,
          bullets: ['Dados em tempo real: posse, finalizações, escanteios, cartões', 'Votações e enquetes ao vivo sobre desempenho e substituições', 'Escalações e eventos do jogo em ordem cronológica', 'Interface limpa, pensada para leitura rápida durante a partida', 'Integração com a transmissão, sem interromper a experiência']
        },
        {
          title: 'Lobby da equipe',
          src: SP + 's-team.jpg',
          frame: true,
          bullets: ['Histórico de partidas recentes com resultados e estatísticas', 'Calendário de jogos futuros com datas, horários e adversários', 'Tabela da competição com a posição atual do time', 'Estatísticas da temporada: artilheiros, assistências, cartões']
        },
        {
          title: 'Lobby da competição',
          src: SP + 's-competition.jpg',
          frame: true,
          bullets: ['Classificação por grupo ou fase', 'Jogos da rodada com placar e status (ao vivo, encerrado, agendado)', 'Navegação entre fases: grupos, oitavas, quartas, semi e final', 'Botão assistir e favoritos integrados', 'Notificações de partidas futuras']
        },
        {
          title: 'Menu retrátil',
          src: SP + 's-menu.jpg',
          frame: true,
          bullets: ['Navegação completa a um clique, sem competir com a transmissão', 'Acesso rápido às ligas e aos times que o usuário segue', 'Recolhe sozinho para devolver a tela ao conteúdo']
        },
        {
          title: 'Favoritos',
          src: SP + 's-favorites.jpg',
          frame: true,
          bullets: ['Jogos salvos pelo usuário em um só lugar', 'Acesso rápido ao que importa para aquela pessoa', 'Notificações em tempo real com filtro', 'Painel construído em cima do interesse declarado, não do catálogo']
        }
      ]
    },

    {
      type: 'figure',
      title: 'Testes com usuários',
      text: 'Os testes foram aplicados para identificar falhas de usabilidade e validar decisões com base na experiência real. As tarefas simulavam o que um torcedor realmente faz: favoritar um jogo, conferir estatísticas ao vivo, interagir com enquetes, acessar melhores momentos, salvar lances, explorar a biblioteca e voltar à tela de favoritos.',
      src: SP + 'f-tests.jpg',
      caption: 'Rodada de testes de usabilidade sobre o protótipo de média fidelidade.'
    },

    {
      type: 'cards',
      title: 'O que a solução entrega',
      items: [
        { title: 'Experiência hiperpersonalizada', text: 'Conteúdo montado a partir do comportamento, dos times e das ligas de preferência — com o usuário no controle do que aparece.' },
        { title: 'Estatísticas ao vivo',           text: 'Posse, finalizações, cartões e mais em tempo real, sem sair da transmissão.' },
        { title: 'Melhores momentos e replay',     text: 'Salvar, rever e compartilhar lances no instante em que acontecem.' },
        { title: 'Protótipo testado',              text: 'Clareza, acessibilidade e desempenho interativo validados com usuários antes de fechar o design.' }
      ]
    },

    {
      type: 'list',
      title: 'Próximos passos',
      items: [
        'Protótipo de alta fidelidade, com refinamento visual e simulação realista das interações.',
        'Testes em larga escala com perfis, idades e níveis de familiaridade digital diferentes.',
        'Integração com sistemas de recomendação inteligentes para aprofundar a personalização.',
        'Exploração de realidade aumentada e interação por voz para uma experiência mais imersiva.'
      ]
    },

    {
      type: 'text',
      title: 'Conclusão',
      body: [
        'O projeto apresentou uma solução para os principais desafios enfrentados por usuários em plataformas de streaming de futebol: usabilidade, personalização e interatividade. A partir de uma metodologia centrada no usuário — análise de mercado, mapeamento da jornada, protótipo de média fidelidade e testes de usabilidade — foi possível validar uma experiência mais fluida, envolvente e personalizada.',
        'A proposta reforça uma ideia simples: em um mercado altamente competitivo, autonomia e engajamento não são enfeite de interface. São estratégia de retenção.'
      ]
    }
  ],

  en: [
    {
      type: 'steps',
      title: 'Methodology',
      items: [
        { title: 'Competitive analysis', text: 'Benchmarking YouTube, Twitch, DAZN and Prime Video across three fronts: usability, personalization and interactivity. The goal was finding where all of them fall short at once.' },
        { title: 'Literature review', text: 'Nielsen, Norman and Krug on usability principles; Accenture and Forrester on the expectation of fluidity and control; Böcker and Wenz on real-time contextual interaction.' },
        { title: 'Journey mapping', text: 'Understanding how fans actually use these platforms today and where they get stuck. The map surfaced recurring friction points and the most direct opportunities.' },
        { title: 'Prototype development', text: 'Medium fidelity by choice, not by limitation: it validates flow, navigation logic and structure without the weight of visual polish — and it adjusts fast.' },
        { title: 'Usability testing', text: 'Real tasks drawn from the ideal journey: favorite a match, check live stats, vote in a poll, save a highlight and come back to it later.' }
      ]
    },

    {
      type: 'figure',
      title: 'Where current platforms fall short',
      text: 'Four platforms assessed across three fronts. None solves all three at once — and interactivity is the widest gap in the market.',
      src: SP + 'f-benchmark.jpg',
      caption: 'Competitive analysis: YouTube, Twitch, DAZN and Prime Video.'
    },

    {
      type: 'figure',
      title: 'Journey and user flow',
      text: 'Mapping moved the question from "what does the platform offer" to "what is this person trying to do" — and became a flow before it became screens. Which paths exist, where they cross, and where a user could get lost. Every hierarchy decision in the product came from there.',
      src: SP + 'f-userflow.jpg',
      caption: 'Complete user flow.'
    },

    {
      type: 'swatches',
      title: 'Visual system',
      text: 'A dark base so match content can breathe, orange as the action color, and a single type family in four weights. Few variables, heavy repetition.',
      colors: [
        { name: 'Orange',     hex: '#E2660C' },
        { name: 'Gray',       hex: '#3D3E52' },
        { name: 'Side menu',  hex: '#111217' },
        { name: 'Background', hex: '#191924' },
        { name: 'White',      hex: '#FFFFFF' }
      ],
      font: { name: 'SF Pro', weights: 'Light · Regular · Bold · Black' },
      src: SP + 'f-styleguide.jpg'
    },

    {
      type: 'features',
      title: 'The platform, screen by screen',
      items: [
        {
          title: 'Home',
          src: SP + 's-home.jpg',
          frame: true,
          bullets: ['Featured match with score, clock, stats and direct access to the stream', 'Live match carousel', 'Profile and favorite team always in view', 'Content assembled from user behavior']
        },
        {
          title: 'Highlights',
          src: SP + 's-highlights.jpg',
          frame: true,
          bullets: ['Clips of key moments', 'Filters by play type, team and competition', 'Save highlights to a personal library', 'Engagement that continues after the final whistle']
        },
        {
          title: 'Match lobby',
          src: SP + 's-match.jpg',
          frame: true,
          bullets: ['Real-time data: possession, shots, corners, cards', 'Live polls on performance and substitutions', 'Line-ups and match events in chronological order', 'A clean interface built for fast reading during play', 'Integrated with the live stream, without interrupting it']
        },
        {
          title: 'Team lobby',
          src: SP + 's-team.jpg',
          frame: true,
          bullets: ['Recent match history with results and stats', 'Upcoming fixtures with dates, times and opponents', 'League table with the team current position', 'Season stats: top scorers, assists, cards']
        },
        {
          title: 'Competition lobby',
          src: SP + 's-competition.jpg',
          frame: true,
          bullets: ['Standings by group or stage', 'Matchday fixtures with score and status (live, finished, scheduled)', 'Navigation across stages: groups, round of 16, quarters, semis, final', 'Watch button and favorites built in', 'Notifications for upcoming matches']
        },
        {
          title: 'Collapsible menu',
          src: SP + 's-menu.jpg',
          frame: true,
          bullets: ['Full navigation one click away, never competing with the stream', 'Quick access to followed leagues and teams', 'Collapses on its own to give the screen back to the content']
        },
        {
          title: 'Favorites',
          src: SP + 's-favorites.jpg',
          frame: true,
          bullets: ['Every saved match in one place', 'Fast access to what matters to that person', 'Real-time notifications with filtering', 'A panel built on declared interest, not on the catalog']
        }
      ]
    },

    {
      type: 'figure',
      title: 'User testing',
      text: 'Testing was run to surface usability failures and validate decisions against real experience. Tasks simulated what a fan actually does: favorite a match, check live stats, interact with polls, open highlights, save a play, browse the saved library and return to the favorites screen.',
      src: SP + 'f-tests.jpg',
      caption: 'Usability testing round on the medium-fidelity prototype.'
    },

    {
      type: 'cards',
      title: 'What the solution delivers',
      items: [
        { title: 'Hyperpersonalized experience', text: 'Content assembled from behavior, teams and preferred leagues — with the user in control of what shows up.' },
        { title: 'Live match stats',             text: 'Possession, shots, cards and more in real time, without leaving the stream.' },
        { title: 'Highlights and instant replay', text: 'Save, replay and share key moments the instant they happen.' },
        { title: 'User-tested prototype',        text: 'Clarity, accessibility and interactive performance validated with users before locking the design.' }
      ]
    },

    {
      type: 'list',
      title: 'Next steps',
      items: [
        'High-fidelity prototype, with visual refinement and realistic interaction simulation.',
        'Large-scale testing across profiles, ages and levels of digital familiarity.',
        'Integration with intelligent recommendation systems to deepen personalization.',
        'Exploring augmented reality and voice interaction for a more immersive experience.'
      ]
    },

    {
      type: 'text',
      title: 'Conclusion',
      body: [
        'The project proposed a solution to the core challenges users face on football streaming platforms: usability, personalization and interactivity. Through a user-centered methodology — market analysis, journey mapping, a medium-fidelity prototype and usability testing — it validated a more fluid, engaging and personalized experience.',
        'The takeaway is simple: in a highly competitive market, autonomy and engagement are not interface decoration. They are a retention strategy.'
      ]
    }
  ]
};

/* Cor de destaque do próprio projeto — usada só dentro do case. */
CASES['sports-plus'].accent = '#E2660C';


/* =========================================================
   GRAVAÇÃO DO PROTÓTIPO (opcional)

   Quando o vídeo existir em assets/cases/sports-plus/prototipo.mp4,
   apague as duas linhas de comentário abaixo (a de cima e a de baixo)
   e o bloco entra sozinho no case, logo depois dos testes com usuários.

   Formato sugerido: MP4 (H.264), até ~1280px de largura, sem áudio,
   30 a 60 segundos. Mais que isso ninguém assiste.
   ========================================================= */

/*
CASES['sports-plus'].blocks.pt.splice(7, 0, {
  type: 'video',
  title: 'O protótipo em movimento',
  text: 'Percurso completo pelo protótipo de média fidelidade: da home até salvar um lance e voltar nele pela tela de favoritos.',
  src: SP + 'prototipo.mp4',
  caption: 'Gravação do protótipo navegável (Figma).'
});

CASES['sports-plus'].blocks.en.splice(7, 0, {
  type: 'video',
  title: 'The prototype in motion',
  text: 'A full run through the medium-fidelity prototype: from home to saving a highlight and finding it again in favorites.',
  src: SP + 'prototipo.mp4',
  caption: 'Navigable prototype recording (Figma).'
});
*/


/* Entrada e conta — telas que não aparecem na apresentação do TCC,
   mas que fazem parte do produto. Entram antes das funcionalidades. */

CASES['sports-plus'].blocks.pt.splice(4, 0, {
  type: 'gallery',
  title: 'Entrada e conta',
  text: 'Antes da primeira partida existe todo um caminho de entrada. Landing, login, cadastro, seleção de perfil e ajustes seguem o mesmo sistema visual do resto da plataforma — a personalização começa aqui, não depois.',
  items: [
    { src: SP + 's-landing.jpg',  label: 'Landing page' },
    { src: SP + 's-login.jpg',    label: 'Login' },
    { src: SP + 's-signup.jpg',   label: 'Cadastro' },
    { src: SP + 's-profiles.jpg', label: 'Seletor de perfis' },
    { src: SP + 's-settings.jpg', label: 'Ajustes da conta' }
  ]
});

CASES['sports-plus'].blocks.en.splice(4, 0, {
  type: 'gallery',
  title: 'Entry and account',
  text: 'There is a whole path before the first match. Landing, login, sign-up, profile selection and settings all follow the same visual system as the rest of the platform — personalization starts here, not later.',
  items: [
    { src: SP + 's-landing.jpg',  label: 'Landing page' },
    { src: SP + 's-login.jpg',    label: 'Login' },
    { src: SP + 's-signup.jpg',   label: 'Sign-up' },
    { src: SP + 's-profiles.jpg', label: 'Profile selector' },
    { src: SP + 's-settings.jpg', label: 'Account settings' }
  ]
});


/* =========================================================
   ARCE TECHNOLOGY — trabalho de cliente

   Único case sem Behance: o material veio direto do Figma do
   projeto. Usa o mesmo formato `blocks` do Sports++.
   ========================================================= */

var AR = 'assets/cases/arce/';

CASES['arce'] = {

  accent: '#E8742E',

  /* Capa do case: mockup de MacBook gerado por tools/mockup_macbook.py,
     com o topo da landing encaixado na tela. */
  images: [AR + 'a-cover.jpg'],

  facts: [
    { label: { pt: 'Cliente',     en: 'Client' },   value: { pt: 'Arce Technology',   en: 'Arce Technology' } },
    { label: { pt: 'Papel',       en: 'Role' },     value: { pt: 'Web e UI Design',   en: 'Web and UI Design' } },
    { label: { pt: 'Ano',         en: 'Year' },     value: { pt: '2025',              en: '2025' } },
    { label: { pt: 'Entrega',     en: 'Delivery' }, value: { pt: '6 páginas',         en: '6 pages' } }
  ],

  pt: {
    overview: 'A Arce Technology leva tecnologia de broadcast e transporte de vídeo ao vivo por IP para emissoras, produtoras e operações de mídia no Brasil e na América Latina. O trabalho foi desenhar o site: uma home que explica a operação e cinco páginas de parceiros globais — Peplink, Small Pixels, System73, Caton e Sencore — cada uma com marca própria, todas dentro do mesmo sistema.',
    challenge: {
      title: 'O desafio',
      text: 'Como vender uma infraestrutura que ninguém vê? Quem compra broadcast não decide por tela bonita: decide por confiabilidade, prova e proximidade. A página precisava carregar densidade técnica sem virar datasheet, e sustentar cinco identidades de parceiros sem virar catálogo.'
    },
    learnings: [
      'Em B2B técnico, clareza vale mais que sofisticação. O comprador quer entender rápido o que aquilo resolve e por que confiar — o resto é decoração.',
      'Um template bem pensado economiza mais tempo que qualquer biblioteca de componentes improvisada: cinco páginas saíram do mesmo molde sem parecerem iguais.',
      'Usar a marca de terceiros dentro da sua exige regra. Definir onde o parceiro manda e onde a Arce manda foi o que impediu a página de virar colcha de retalhos.'
    ]
  },

  en: {
    overview: 'Arce Technology brings broadcast and live IP video transport to networks, production companies and media operations across Brazil and Latin America. The work was designing the website: a home page explaining the operation, plus five global partner pages — Peplink, Small Pixels, System73, Caton and Sencore — each with its own brand, all inside the same system.',
    challenge: {
      title: 'The challenge',
      text: 'How do you sell infrastructure nobody sees? Broadcast buyers do not decide on a pretty screen: they decide on reliability, proof and proximity. The page had to carry technical density without becoming a datasheet, and hold five partner identities without becoming a catalog.'
    },
    learnings: [
      'In technical B2B, clarity beats sophistication. The buyer wants to understand fast what it solves and why to trust it — the rest is decoration.',
      'A well-considered template saves more time than any improvised component library: five pages came out of the same mold without looking identical.',
      'Using someone else’s brand inside your own needs a rule. Defining where the partner leads and where Arce leads is what kept the page from becoming a patchwork.'
    ]
  },

  blocks: {

    pt: [
      {
        type: 'cards',
        title: 'Três decisões que sustentam a página',
        items: [
          { title: 'Número antes de adjetivo', text: 'POC em 2 a 4 semanas. Mais de 70 patentes. Até 80% menos carga de CDN. Cada bloco de texto ancora numa medida, porque é assim que esse comprador compara fornecedor.' },
          { title: 'Ilustração no lugar de foto', text: 'Foto de equipamento de broadcast envelhece rápido e todo fabricante usa a mesma imagem de banco. A ilustração vetorial em laranja e branco manteve a página autoral — e barata de manter.' },
          { title: 'Um template, cinco marcas', text: 'As páginas de parceiro seguem sempre a mesma estrutura: logo, promessa em uma frase, razões numeradas, prova e CTA. A marca do parceiro entra só no topo; o resto do território é da Arce.' }
        ]
      },

      {
        type: 'figure',
        title: 'A home',
        text: 'A página segue uma sequência de perguntas, não de seções: o que a Arce transporta, por que ela é diferente, como ela trabalha, com quem ela trabalha, o que ela oferece e para onde ela está indo com IA. O formulário só aparece no fim — depois de a página ter dado motivo.',
        src: AR + 'a-landing.jpg',
        frame: true,
        caption: 'Home — Arce Technology'
      },

      {
        type: 'features',
        title: 'As páginas de parceiro',
        items: [
          {
            title: 'Peplink',
            src: AR + 'a-peplink.jpg',
            frame: true,
            bullets: ['Transporte IP seguro para sinais broadcast, com SD-WAN e agregação de múltiplas conexões WAN', 'Mais de 70 patentes na tecnologia SpeedFusion — o número abre a lista de razões', 'Acordo com a Starlink como Authorized Technology Provider, em bloco próprio', 'Fecha com o certificado de engenharia Peplink × Arce: prova de capacidade local, não promessa']
          },
          {
            title: 'Caton Technology',
            src: AR + 'a-caton.jpg',
            frame: true,
            bullets: ['Transporte de sinal de missão crítica sobre internet pública, no protocolo proprietário CTP', 'Seis razões numeradas: operação 24/7, transporte adaptativo, multipath, SLA, monitoramento', 'Termina com um resumo em texto corrido, para quem pulou a lista e quer a conclusão']
          },
          {
            title: 'Sencore',
            src: AR + 'a-sencore.jpg',
            frame: true,
            bullets: ['Hardware de transmissão e entrega de vídeo, de uma marca com mais de 50 anos', 'Um bloco invertido no meio da página quebra o ritmo e separa produto de argumento de venda', 'Três motivos para comprar pela Arce: revenda autorizada, consultoria e proximidade no Brasil']
          },
          {
            title: 'Small Pixels',
            src: AR + 'a-smallpixels.jpg',
            frame: true,
            bullets: ['IA aplicada a vídeo e imagem: mais resolução com menos banda', 'Benefícios traduzidos em situação de uso — VOD, escalonamento para 4K, restauro de arquivo', 'Fecha ligando a tecnologia ao custo operacional de quem contrata']
          },
          {
            title: 'System73',
            src: AR + 'a-system73.jpg',
            frame: true,
            bullets: ['Entrega de conteúdo por rede P2P orquestrada por IA, em escala global', 'Números no corpo do texto: até 80% menos carga de CDN e mais de 65% de corte no custo de entrega ao vivo', 'Quatro benefícios em ordem de interesse: qualidade, custo, implantação e novas fronteiras']
          }
        ]
      }
    ],

    en: [
      {
        type: 'cards',
        title: 'Three decisions holding the page together',
        items: [
          { title: 'Numbers before adjectives', text: 'A PoC in 2 to 4 weeks. Over 70 patents. Up to 80% less CDN load. Every block of copy anchors on a measurement, because that is how this buyer compares vendors.' },
          { title: 'Illustration instead of photography', text: 'Photos of broadcast gear age fast and every manufacturer uses the same stock shot. Vector illustration in orange and white kept the page original — and cheap to maintain.' },
          { title: 'One template, five brands', text: 'Partner pages always follow the same structure: logo, one-sentence promise, numbered reasons, proof and CTA. The partner brand appears only at the top; the rest of the territory is Arce.' }
        ]
      },

      {
        type: 'figure',
        title: 'The home page',
        text: 'The page follows a sequence of questions, not of sections: what Arce transports, why it is different, how it works, who it works with, what it offers and where it is heading with AI. The form only shows up at the end — after the page has given a reason.',
        src: AR + 'a-landing.jpg',
        frame: true,
        caption: 'Home — Arce Technology'
      },

      {
        type: 'features',
        title: 'The partner pages',
        items: [
          {
            title: 'Peplink',
            src: AR + 'a-peplink.jpg',
            frame: true,
            bullets: ['Secure IP transport for broadcast signals, with SD-WAN and multi-WAN bonding', 'Over 70 patents in SpeedFusion technology — the number opens the list of reasons', 'The Starlink agreement as Authorized Technology Provider, in its own block', 'Closes with the Peplink × Arce engineering certificate: proof of local capability, not a promise']
          },
          {
            title: 'Caton Technology',
            src: AR + 'a-caton.jpg',
            frame: true,
            bullets: ['Mission-critical signal transport over the public internet, on the proprietary CTP protocol', 'Six numbered reasons: 24/7 operation, adaptive transport, multipath, SLA, monitoring', 'Ends with a running-text summary, for whoever skipped the list and wants the conclusion']
          },
          {
            title: 'Sencore',
            src: AR + 'a-sencore.jpg',
            frame: true,
            bullets: ['Video transmission and delivery hardware, from a brand with over 50 years of history', 'An inverted block mid-page breaks the rhythm and separates product from sales argument', 'Three reasons to buy through Arce: authorized reseller, consultancy and local proximity']
          },
          {
            title: 'Small Pixels',
            src: AR + 'a-smallpixels.jpg',
            frame: true,
            bullets: ['AI applied to video and image: more resolution on less bandwidth', 'Benefits translated into use cases — VOD, upscaling to 4K, archive restoration', 'Closes by tying the technology back to the client operational cost']
          },
          {
            title: 'System73',
            src: AR + 'a-system73.jpg',
            frame: true,
            bullets: ['Content delivery over an AI-orchestrated P2P network, at global scale', 'Numbers inside the copy: up to 80% less CDN load and over 65% off live delivery cost', 'Four benefits ordered by interest: quality, cost, deployment and new frontiers']
          }
        ]
      }
    ]
  }
};
