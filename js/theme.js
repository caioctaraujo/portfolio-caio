/* =========================================================
   theme.js — alterna entre tema escuro e claro.

   O tema fica em `data-theme` no <html> e é lido pelo CSS. A escolha
   persiste em localStorage. O padrão é escuro.

   ATENÇÃO: o trecho que aplica o tema salvo roda inline no <head> das
   páginas, ANTES do CSS pintar. Se esperasse por este arquivo, quem
   escolheu claro veria um flash preto a cada carregamento.
   ========================================================= */

(function () {
  'use strict';

  var CHAVE = 'ct-theme';
  var raiz = document.documentElement;

  function atual() {
    return raiz.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function aplicar(tema) {
    raiz.setAttribute('data-theme', tema);
    try { localStorage.setItem(CHAVE, tema); } catch (e) {}

    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      var claro = tema === 'light';
      btn.setAttribute('aria-pressed', String(claro));
      // O rótulo anuncia a AÇÃO, não o estado: quem usa leitor de tela
      // precisa saber o que o botão faz, não onde ele está.
      btn.setAttribute('aria-label', claro ? 'Ativar tema escuro' : 'Ativar tema claro');
      btn.setAttribute('title', claro ? 'Tema escuro' : 'Tema claro');
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.theme-toggle');
    if (btn) aplicar(atual() === 'dark' ? 'light' : 'dark');
  });

  aplicar(atual());
})();
