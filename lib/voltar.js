/* Aba mínima de retorno ao Atlas das Cidades Eternas. */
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
    s.left = '6px';
    s.top = '22%';
    s.bottom = 'auto';
    s.transform = 'translateY(-50%)';
    s.zIndex = '2147483647';
    s.display = 'inline-flex';
    s.alignItems = 'center';
    s.justifyContent = 'center';
    s.height = '27px';
    s.minHeight = '27px';
    s.width = 'auto';
    s.minWidth = '0';
    s.padding = '0 7px 0 5px';
    s.margin = '0';
    s.border = '1px solid rgba(225,190,110,.68)';
    s.borderRadius = '0 8px 8px 0';
    s.background = 'rgba(28,22,14,.84)';
    s.color = '#f7e7c2';
    s.boxShadow = '0 2px 6px rgba(0,0,0,.28)';
    s.font = '600 10px/1 Inter, system-ui, sans-serif';
    s.letterSpacing = '0';
    s.cursor = 'pointer';
    s.touchAction = 'manipulation';
    s.webkitTapHighlightColor = 'transparent';
    s.pointerEvents = 'auto';

    var aberto = false;
    var timer = null;

    function fechar() {
      aberto = false;
      btn.textContent = '‹ Cidades';
      s.background = 'rgba(28,22,14,.84)';
      clearTimeout(timer);
    }
    function abrir() {
      aberto = true;
      btn.textContent = '‹ Menu de cidades';
      s.background = 'rgba(92,60,24,.96)';
      clearTimeout(timer);
      timer = setTimeout(fechar, 5000);
    }

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (!aberto) abrir();
      else location.href = '../index.html';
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
