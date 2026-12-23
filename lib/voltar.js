/* Navegação de retorno ao Atlas das Cidades Eternas.
   Botão lateral visível e confortável para toque em telas móveis. */
(function () {
  'use strict';
  if (window.__voltarMenuAtlas) return;
  window.__voltarMenuAtlas = true;

  function montar() {
    if (!document.body || document.getElementById('voltar-menu-atlas')) return;

    var btn = document.createElement('button');
    btn.id = 'voltar-menu-atlas';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Voltar ao menu de cidades');
    btn.textContent = '‹ Cidades';

    var s = btn.style;
    s.position = 'fixed';
    s.left = 'max(10px, env(safe-area-inset-left))';
    s.bottom = '96px';
    s.top = 'auto';
    s.transform = 'none';
    s.zIndex = '2147483647';
    s.display = 'flex';
    s.alignItems = 'center';
    s.justifyContent = 'center';
    s.minHeight = '48px';
    s.minWidth = '104px';
    s.padding = '0 15px 0 11px';
    s.margin = '0';
    s.border = '1px solid rgba(225,190,110,.85)';
    s.borderRadius = '0 14px 14px 0';
    s.background = 'rgba(28,22,14,.94)';
    s.color = '#f7e7c2';
    s.boxShadow = '0 4px 18px rgba(0,0,0,.55)';
    s.font = '600 14px/1.1 Inter, system-ui, sans-serif';
    s.letterSpacing = '.02em';
    s.cursor = 'pointer';
    s.touchAction = 'manipulation';
    s.webkitTapHighlightColor = 'transparent';
    s.pointerEvents = 'auto';

    var aberto = false;
    var timer = null;

    function fechar() {
      aberto = false;
      btn.textContent = '‹ Cidades';
      s.background = 'rgba(28,22,14,.94)';
      clearTimeout(timer);
    }
    function abrir() {
      aberto = true;
      btn.textContent = '‹ Menu de cidades';
      s.background = 'rgba(92, sixty, 24, .98)'.replace('sixty', '60');
      clearTimeout(timer);
      timer = setTimeout(fechar, 5000);
    }

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (!aberto) {
        abrir();
      } else {
        location.href = '../index.html';
      }
    }, true);

    btn.addEventListener('pointerdown', function (e) {
      e.stopPropagation();
    }, true);

    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', montar, { once: true });
  } else {
    montar();
  }
})();
