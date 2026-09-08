/* =========================================================
   case.js — monta a página de um case a partir da URL.

   A página é uma só (case.html). Quem decide qual projeto
   aparece é o parâmetro ?p= na URL:
     case.html?p=sports-plus
   Os dados vêm de projects.js (título, capa, tags) e de
   cases.js (o conteúdo longo).
   ========================================================= */

(function () {
  'use strict';

  var STORAGE_KEY = 'ct-lang';
  var lang = localStorage.getItem(STORAGE_KEY) || (navigator.language.indexOf('pt') === 0 ? 'pt' : 'en');

  var params  = new URLSearchParams(location.search);
  var id      = params.get('p');
  var project = PROJECTS.filter(function (p) { return p.id === id; })[0];
  var data    = CASES[id];
  var root    = document.getElementById('caseRoot');

  function t(key) { return I18N[lang][key] || key; }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ---------- metadados da página ----------

     O case é um arquivo só, servido com ?p=<id>. Título, descrição e
     canônico, portanto, não podem estar escritos no HTML: eles mudam a
     cada projeto e só se sabe qual é depois de ler a URL.

     Quem roda JavaScript antes de indexar (o robô do Google, por
     exemplo) enxerga o que é escrito aqui. Os raspadores de prévia de
     link do WhatsApp e do LinkedIn não rodam JavaScript, e para eles o
     case.html já sai do servidor com um conjunto padrão do site no
     lugar. Um case com prévia própria em rede social exigiria um HTML
     por projeto, que é troca grande para ganho pequeno enquanto o site
     não tem build step. */

  var SITE = 'https://caiotorresdesign.com.br/';

  function setMetaTag(attr, nome, valor) {
    var el = document.head.querySelector('meta[' + attr + '="' + nome + '"]');
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, nome);
      document.head.appendChild(el);
    }
    el.setAttribute('content', valor);
  }

  function setCanonical(url) {
    var el = document.head.querySelector('link[rel="canonical"]');
    if (!el) {
      el = document.createElement('link');
      el.rel = 'canonical';
      document.head.appendChild(el);
    }
    el.href = url;
  }

  /* ---------- blocos ---------- */

  /* A capa do case usa a primeira imagem do board (1400px, nítida).
     Só cai para a capa do card (808px) quando o projeto não tem board. */
  function heroImage() {
    return (data.images && data.images.length) ? data.images[0] : project.cover;
  }

  function galleryImages() {
    return (data.images && data.images.length > 1) ? data.images.slice(1) : [];
  }

  function factsBlock(facts) {
    return '<ul class="case-facts">' + facts.map(function (f) {
      return '<li><span class="fact-label">' + esc(f.label[lang]) + '</span>' +
             '<span class="fact-value">' + esc(f.value[lang]) + '</span></li>';
    }).join('') + '</ul>';
  }

  function stepsBlock(title, steps, numbered) {
    if (!steps || !steps.length) return '';
    return '<section class="case-block reveal">' +
      '<h2 class="case-h2">' + esc(title) + '</h2>' +
      '<ol class="case-steps' + (numbered ? ' is-numbered' : '') + '">' +
      steps.map(function (s, i) {
        return '<li class="case-step">' +
          (numbered ? '<span class="step-num">' + String(i + 1).padStart(2, '0') + '</span>' : '') +
          '<div><h3 class="step-title">' + esc(s.title) + '</h3>' +
          '<p class="step-text">' + esc(s.text) + '</p></div></li>';
      }).join('') +
      '</ol></section>';
  }

  function galleryBlock(images, title) {
    if (!images || !images.length) return '';
    return '<section class="case-block reveal">' +
      '<h2 class="case-h2">' + esc(title) + '</h2>' +
      '<div class="case-gallery">' + images.map(function (src, i) {
        return '<figure class="shot" data-index="' + i + '">' +
          '<img src="' + src + '" alt="' + esc(project[lang].title) + ', imagem ' + (i + 1) + '" loading="lazy" />' +
        '</figure>';
      }).join('') + '</div></section>';
  }

  function listBlock(title, items) {
    if (!items || !items.length) return '';
    return '<section class="case-block reveal">' +
      '<h2 class="case-h2">' + esc(title) + '</h2>' +
      '<ul class="case-list">' + items.map(function (i) {
        return '<li>' + esc(i) + '</li>';
      }).join('') + '</ul></section>';
  }

  function nextBlock() {
    var i = PROJECTS.indexOf(project);
    var nx = PROJECTS[(i + 1) % PROJECTS.length];
    return '<a class="case-next reveal" href="case.html?p=' + nx.id + '">' +
      '<span class="next-label">' + t('case.next') + '</span>' +
      '<span class="next-title">' + esc(nx[lang].title) + ' <span class="arrow">&rarr;</span></span>' +
      '<img class="next-thumb" src="' + nx.cover + '" alt="" loading="lazy" />' +
    '</a>';
  }


  /* ---------- blocos ricos (`blocks`) ----------
     Alguns cases têm material bem mais completo. Em vez de
     forçar tudo no formato padrão, eles declaram uma lista de
     blocos em cases.js e estas funções sabem montar cada tipo. */

  function figureBlock(b) {
    return '<section class="case-block reveal">' +
      (b.title ? '<h2 class="case-h2">' + esc(b.title) + '</h2>' : '') +
      (b.text  ? '<p class="case-lead">' + esc(b.text) + '</p>' : '') +
      (b.frame
        ? browserFrame(b.src, b.caption || b.title || '')
        : '<figure class="shot shot--wide">' +
            '<img src="' + b.src + '" alt="' + esc(b.title || '') + '" loading="lazy" />' +
            (b.caption ? '<figcaption class="shot-caption">' + esc(b.caption) + '</figcaption>' : '') +
          '</figure>') +
      '</section>';
  }

  function featuresBlock(b) {
    return '<section class="case-block reveal">' +
      '<h2 class="case-h2">' + esc(b.title) + '</h2>' +
      '<div class="feature-list">' + b.items.map(function (f, i) {
        return '<article class="feature' + (i % 2 ? ' is-flipped' : '') + '">' +
          '<div class="feature-text">' +
            '<h3 class="feature-title">' + esc(f.title) + '</h3>' +
            '<ul class="feature-bullets">' + f.bullets.map(function (x) {
              return '<li>' + esc(x) + '</li>';
            }).join('') + '</ul>' +
          '</div>' +
          (f.frame
            ? '<div class="feature-shot">' + browserFrame(f.src, f.title) + '</div>'
            : '<figure class="shot feature-shot">' +
                '<img src="' + f.src + '" alt="' + esc(f.title) + '" loading="lazy" />' +
              '</figure>') +
                '</article>';
      }).join('') + '</div></section>';
  }


  /* Telas inteiras são muito altas para caber na página. Elas vão
     dentro de uma moldura de navegador com rolagem própria — dá para
     percorrer a tela toda sem esticar o case. */
  function browserFrame(src, label) {
    return '<div class="browser">' +
      '<div class="browser-bar">' +
        '<span class="browser-dot"></span><span class="browser-dot"></span><span class="browser-dot"></span>' +
        '<span class="browser-label">' + esc(label) + '</span>' +
      '</div>' +
      '<div class="browser-view"><img src="' + src + '" alt="' + esc(label) + '" loading="lazy" /></div>' +
    '</div>';
  }

  function miniGalleryBlock(b) {
    return '<section class="case-block reveal">' +
      '<h2 class="case-h2">' + esc(b.title) + '</h2>' +
      (b.text ? '<p class="case-lead">' + esc(b.text) + '</p>' : '') +
      '<div class="mini-gallery">' + b.items.map(function (it) {
        return '<figure class="shot mini">' +
          '<img src="' + it.src + '" alt="' + esc(it.label) + '" loading="lazy" />' +
          '<figcaption class="shot-caption">' + esc(it.label) + '</figcaption>' +
        '</figure>';
      }).join('') + '</div></section>';
  }

  function swatchesBlock(b) {
    return '<section class="case-block reveal">' +
      '<h2 class="case-h2">' + esc(b.title) + '</h2>' +
      (b.text ? '<p class="case-lead">' + esc(b.text) + '</p>' : '') +
      '<div class="swatches">' + b.colors.map(function (c2) {
        return '<div class="swatch">' +
          '<span class="swatch-chip" style="background:' + esc(c2.hex) + '"></span>' +
          '<span class="swatch-name">' + esc(c2.name) + '</span>' +
          '<span class="swatch-hex">' + esc(c2.hex) + '</span></div>';
      }).join('') +
      (b.font ? '<div class="swatch swatch--font">' +
        '<span class="swatch-aa">Aa</span>' +
        '<span class="swatch-name">' + esc(b.font.name) + '</span>' +
        '<span class="swatch-hex">' + esc(b.font.weights) + '</span></div>' : '') +
      '</div>' +
      (b.src ? '<figure class="shot shot--wide"><img src="' + b.src + '" alt="' + esc(b.title) + '" loading="lazy" /></figure>' : '') +
      '</section>';
  }

  function textBlock(b) {
    return '<section class="case-block reveal">' +
      (b.title ? '<h2 class="case-h2">' + esc(b.title) + '</h2>' : '') +
      b.body.map(function (par) { return '<p class="case-lead">' + esc(par) + '</p>'; }).join('') +
      '</section>';
  }


  /* Vídeo local (ex.: gravação do protótipo). Fica mudo e em loop,
     com controles — é peça de portfólio, não filme. */
  function videoBlock(b) {
    return '<section class="case-block reveal">' +
      (b.title ? '<h2 class="case-h2">' + esc(b.title) + '</h2>' : '') +
      (b.text  ? '<p class="case-lead">' + esc(b.text) + '</p>' : '') +
      '<figure class="shot shot--wide shot--video">' +
        '<video src="' + b.src + '"' + (b.poster ? ' poster="' + b.poster + '"' : '') +
          ' controls muted loop playsinline preload="metadata"></video>' +
        (b.caption ? '<figcaption class="shot-caption">' + esc(b.caption) + '</figcaption>' : '') +
      '</figure></section>';
  }

  function renderBlocks(blocks) {
    return blocks.map(function (b) {
      if (b.type === 'steps')    return stepsBlock(b.title, b.items, true);
      if (b.type === 'cards')    return stepsBlock(b.title, b.items, false);
      if (b.type === 'figure')   return figureBlock(b);
      if (b.type === 'features') return featuresBlock(b);
      if (b.type === 'swatches') return swatchesBlock(b);
      if (b.type === 'list')     return listBlock(b.title, b.items);
      if (b.type === 'text')     return textBlock(b);
      if (b.type === 'video')    return videoBlock(b);
      if (b.type === 'gallery')  return miniGalleryBlock(b);
      return '';
    }).join('');
  }

  /* ---------- render ---------- */

  function render() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = I18N[lang][el.dataset.i18n];
      if (v) el.textContent = v;
    });
    document.querySelectorAll('.lang-opt').forEach(function (o) {
      o.classList.toggle('is-active', o.dataset.lang === lang);
    });

    if (!project || !data) {
      root.innerHTML = '<section class="case-404 wrap"><h1>' + t('case.notfound') + '</h1>' +
        '<a class="btn btn--primary" href="index.html">' + t('case.backHome') + '</a></section>';
      return;
    }

    var c = data[lang];
    var blocks = data.blocks && data.blocks[lang];

    /* Cada case pode trazer a cor do próprio projeto. Ela vale só
       dentro do conteúdo — o header continua com a cor do site. */
    if (data.accent) root.style.setProperty('--accent', data.accent);
    else root.style.removeProperty('--accent');
    var p = project[lang];
    var titulo = p.title + ' · Caio Torres';
    var url    = SITE + 'case.html?p=' + encodeURIComponent(id);
    var capa   = SITE + heroImage();

    document.title = titulo;
    setCanonical(url);
    setMetaTag('name',     'description',           p.subtitle);
    setMetaTag('property', 'og:url',                url);
    setMetaTag('property', 'og:title',              titulo);
    setMetaTag('property', 'og:description',        p.subtitle);
    setMetaTag('property', 'og:image',              capa);
    setMetaTag('property', 'og:image:alt',          p.title);
    setMetaTag('name',     'twitter:title',         titulo);
    setMetaTag('name',     'twitter:description',   p.subtitle);
    setMetaTag('name',     'twitter:image',         capa);
    /* A capa do case não é 1200x630; sem as dimensões declaradas o
       raspador mede a imagem sozinho em vez de acreditar num número
       errado. */
    document.head.querySelectorAll('meta[property="og:image:width"], meta[property="og:image:height"]')
      .forEach(function (el) { el.remove(); });

    root.innerHTML =
      /* capa */
      '<section class="case-hero">' +
        '<div class="case-hero-bg" aria-hidden="true"><div class="glow glow--a"></div></div>' +
        '<div class="wrap case-hero-inner">' +
          '<a class="case-back" href="index.html#projetos"><span class="arrow">&larr;</span> ' + t('case.back') + '</a>' +
          '<h1 class="case-title">' + esc(p.title) + '</h1>' +
          '<p class="case-subtitle">' + esc(p.subtitle) + '</p>' +
          '<ul class="card-tags case-tags">' + project.tags.map(function (tag) {
            return '<li>' + esc(tr(tag, lang)) + '</li>';
          }).join('') + '</ul>' +
        '</div>' +
        '<div class="wrap"><div class="case-cover"><img src="' + heroImage() + '" alt="' + esc(p.title) + '" /></div></div>' +
      '</section>' +

      '<div class="wrap case-body">' +
        (c.note ? '<p class="case-note reveal">' + esc(c.note) + '</p>' : '') +
        factsBlock(data.facts) +

        '<section class="case-block reveal">' +
          '<h2 class="case-h2">' + t('case.overview') + '</h2>' +
          '<p class="case-lead">' + esc(c.overview) + '</p>' +
        '</section>' +

        (c.challenge ?
          '<section class="case-block case-block--quote reveal">' +
            '<h2 class="case-h2">' + esc(c.challenge.title) + '</h2>' +
            '<p class="case-quote">' + esc(c.challenge.text) + '</p>' +
          '</section>' : '') +

        (blocks
          ? renderBlocks(blocks)
          : stepsBlock(t('case.process'), c.process, true) +
            galleryBlock(galleryImages(), t('case.gallery')) +
            stepsBlock(t('case.highlights'), c.highlights, false)) +
        listBlock(t('case.learnings'), c.learnings) +

        (project.url
          ? '<div class="case-outro reveal">' +
              '<a class="btn btn--ghost" href="' + project.url + '" target="_blank" rel="noopener">' + t('case.behance') + '</a>' +
            '</div>'
          : '') +

        nextBlock() +
      '</div>';

    observeReveals();
    bindLightbox();
  }

  /* ---------- reveal ---------- */
  var revealObserver = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      obs.unobserve(e.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

  function observeReveals() {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- lightbox ---------- */
  function bindLightbox() {
    var shots = [].slice.call(document.querySelectorAll('.shot img'));
    if (!shots.length) return;

    var box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<button class="lb-close" aria-label="Fechar">&times;</button>' +
      '<img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />';
    document.body.appendChild(box);
    var lbImg = box.querySelector('img');
    var index = 0;

    function open(i) {
      index = i;
      lbImg.src = shots[i].src;
      box.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      box.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    function step(d) { open((index + d + shots.length) % shots.length); }

    shots.forEach(function (img, i) {
      img.parentElement.addEventListener('click', function () { open(i); });
    });
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lb-close')) close();
      else step(1);
    });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
  }

  /* ---------- header / idioma ---------- */
  window.addEventListener('scroll', function () {
    document.getElementById('header').classList.toggle('is-stuck', true);
  }, { passive: true });

  document.getElementById('langToggle').addEventListener('click', function () {
    lang = lang === 'pt' ? 'en' : 'pt';
    localStorage.setItem(STORAGE_KEY, lang);
    render();
  });

  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuBtn.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  render();
})();
