/* =========================================================
   main.js — comportamento do site.
   01. Idioma (PT/EN)
   02. Render dos projetos
   03. Filtro por categoria
   04. Header sticky + menu mobile
   05. Scrollspy (link ativo)
   06. Reveal on scroll
   07. Halo do cursor nos cards
   08. Relógio de Recife (card do mapa)
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 01. IDIOMA ---------- */
  const STORAGE_KEY = 'ct-lang';
  let lang = localStorage.getItem(STORAGE_KEY) || (navigator.language.startsWith('pt') ? 'pt' : 'en');

  function applyLang(next) {
    lang = next;
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en';

    // troca todo texto marcado com data-i18n
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const value = I18N[next][el.dataset.i18n];
      if (value) el.textContent = value;
    });

    // botão PT / EN
    document.querySelectorAll('.lang-opt').forEach(function (opt) {
      opt.classList.toggle('is-active', opt.dataset.lang === next);
    });

    renderProjects();
  }

  document.getElementById('langToggle').addEventListener('click', function () {
    applyLang(lang === 'pt' ? 'en' : 'pt');
  });

  /* ---------- 02. RENDER DOS PROJETOS ---------- */
  const grid = document.getElementById('projectGrid');
  let activeFilter = 'all';

  function renderProjects() {
    grid.innerHTML = PROJECTS.map(function (p) {
      const t = p[lang];
      const hidden = activeFilter === 'all' || activeFilter === p.category ? '' : ' is-hidden';

      return [
        '<article class="card reveal' + hidden + '" data-category="' + p.category + '">',
          '<a class="card-cover-link" href="case.html?p=' + p.id + '" aria-label="' + t.title + '">',
          '<div class="card-media">',
            '<span class="card-year">' + p.year + '</span>',
            '<img src="' + p.cover + '" alt="Capa do projeto ' + t.title + '" loading="lazy" />',
          '</div>',
          '</a>',
          '<div class="card-body">',
            '<h3 class="card-title">' + t.title + '</h3>',
            '<p class="card-subtitle">' + t.subtitle + '</p>',
            '<p class="card-desc">' + t.desc + '</p>',
            '<ul class="card-tags">' + p.tags.map(function (tag) {
              return '<li>' + tr(tag, lang) + '</li>';
            }).join('') + '</ul>',
            '<a class="card-link" href="case.html?p=' + p.id + '">',
              I18N[lang]['work.view'],
              '<span class="arrow" aria-hidden="true">&rarr;</span>',
            '</a>',
            p.url ? '<a class="card-alt" href="' + p.url + '" target="_blank" rel="noopener">Behance</a>' : '',
          '</div>',
        '</article>'
      ].join('');
    }).join('');

    observeReveals();
    bindCardHalo();
  }

  /* ---------- 03. FILTRO ---------- */
  document.querySelectorAll('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter').forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      activeFilter = btn.dataset.filter;

      document.querySelectorAll('.card').forEach(function (card) {
        const show = activeFilter === 'all' || card.dataset.category === activeFilter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- 04. HEADER + MENU MOBILE ---------- */
  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');

  window.addEventListener('scroll', function () {
    header.classList.toggle('is-stuck', window.scrollY > 24);
  }, { passive: true });

  menuBtn.addEventListener('click', function () {
    const open = nav.classList.toggle('is-open');
    menuBtn.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  nav.addEventListener('click', function (e) {
    if (e.target.classList.contains('nav-link')) {
      nav.classList.remove('is-open');
      menuBtn.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- 05. SCROLLSPY ---------- */
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-link');

  const spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (l) {
        l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(function (s) { spy.observe(s); });

  /* ---------- 06. REVEAL ON SCROLL ---------- */
  const revealObserver = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry, i) {
      if (!entry.isIntersecting) return;
      entry.target.style.transitionDelay = (i * 70) + 'ms';
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  function observeReveals() {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- 07. HALO DO CURSOR ---------- */
  function bindCardHalo() {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- BOOT ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
  applyLang(lang);
  observeReveals();

  /* ---------- 08. RELÓGIO DE RECIFE ----------
     O card do mapa mostra que horas são aqui agora. O fuso vem fixo
     (America/Recife) e não do relógio de quem visita — senão um
     recrutador em Lisboa veria o horário dele, não o meu. */
  const clock = document.getElementById('localTime');

  if (clock) {
    const fmt = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Recife',
      hour: '2-digit',
      minute: '2-digit'
    });

    const tick = function () { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  }

})();
