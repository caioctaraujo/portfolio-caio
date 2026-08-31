/* =========================================================
   orb.js — dá vida à bolha do início.

   A imagem é estática; o movimento é todo aqui. São três camadas
   somadas no mesmo requestAnimationFrame:

     1. deriva  — flutuação lenta e contínua, mesmo parado
     2. parallax — a bolha acompanha o mouse, com atraso
     3. wobble   — os eixos X e Y oscilam FORA DE FASE, porque bolha
                   de sabão não é rígida: ela se deforma ao se mover

   Um único rAF em vez de animação CSS + transform inline: os dois
   brigariam pela mesma propriedade e a bolha travaria.
   ========================================================= */

(function () {
  'use strict';

  var bolha = document.querySelector('.hero-orb');
  var hero  = document.getElementById('inicio');
  if (!bolha || !hero) return;

  // Quem pediu menos movimento não recebe nenhum.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // No celular a bolha fica fixa (o CSS já cuida disso) e não há hover.
  var desktop = window.matchMedia('(min-width: 901px)');

  var alvoX = 0, alvoY = 0;   // para onde o mouse aponta, de -1 a 1
  var atualX = 0, atualY = 0; // onde a bolha está agora
  var proximo = 0, agora = 0; // 0 = mouse fora, 1 = mouse dentro
  var t = 0;

  hero.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    var r = hero.getBoundingClientRect();
    alvoX = ((e.clientX - r.left) / r.width  - 0.5) * 2;
    alvoY = ((e.clientY - r.top)  / r.height - 0.5) * 2;
    proximo = 1;
  });

  hero.addEventListener('pointerleave', function () {
    alvoX = 0; alvoY = 0; proximo = 0;
  });

  function quadro() {
    if (!desktop.matches) {
      bolha.style.transform = '';
      bolha.style.filter = '';
      requestAnimationFrame(quadro);
      return;
    }

    t += 0.006;

    // Interpolação preguiçosa: o 0.045 é o atraso. Perseguir o mouse na
    // razão de 1 pareceria um cursor, não um objeto com massa.
    atualX += (alvoX - atualX) * 0.045;
    atualY += (alvoY - atualY) * 0.045;
    agora  += (proximo - agora) * 0.05;

    var derivaX = Math.sin(t * 0.80) * 10;
    var derivaY = Math.cos(t * 0.62) * 14;

    // Frequências diferentes nos dois eixos: é a defasagem que faz
    // parecer membrana e não bola.
    var amp = 0.006 + 0.014 * agora;
    var escalaX = 1 + Math.sin(t * 1.60) * amp + agora * 0.03;
    var escalaY = 1 + Math.cos(t * 1.31) * amp + agora * 0.03;

    var x = derivaX + atualX * 28;
    var y = derivaY + atualY * 24;

    bolha.style.transform =
      'translate3d(' + x.toFixed(2) + 'px, calc(-50% + ' + y.toFixed(2) + 'px), 0)' +
      ' rotate(' + (atualX * 4).toFixed(2) + 'deg)' +
      ' scale(' + escalaX.toFixed(4) + ', ' + escalaY.toFixed(4) + ')';

    // a película fica um pouco mais viva quando o mouse chega perto
    bolha.style.filter = 'saturate(' + (1 + agora * 0.20).toFixed(3) + ')';

    requestAnimationFrame(quadro);
  }

  requestAnimationFrame(quadro);
})();
