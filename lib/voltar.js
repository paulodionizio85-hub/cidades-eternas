/* Navegação compacta de retorno ao Atlas das Cidades Eternas. */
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
    s.left = 'max(8px, env(safe-area-inset-left))';
    s.top = '54%';
    s.bottom = 'auto';
    s.transform = 'translateY(-50%)';
    s.zIndex = '2147483647';
    s.display = 'inline-flex';
    s.alignItems = 'center';
    s.justifyContent = 'center';
    s.height = '42px';
    s.minHeight = '42px';
    s.minWidth = '0';
    s.padding = '0 12px 0 9px';
    s.margin = '0';
    s.border = '1px solid rgba(225,190,110,.75)';
    s.borderRadius = '0 12px 12px 0';
    s.background = 'rgba(28,22,14,.92)';
    s.color = '#f7e7c2';
    s.boxShadow = '0 3px 12px rgba(0,0,0,.38)';
    s.font = '600 13px/1 Inter, system-ui, sans-serif';
    s.letterSpacing = '.01em';
    s.cursor = 'pointer';
    s.touchAction = 'manipulation';
    s.webkitTapHighlightColor = 'transparent';
    s.pointerEvents = 'auto';

    var aberto = false;
    var timer = null;

    function fechar() {
      aberto = false;
      btn.textContent = '‹ Cidades';
      s.background = 'rgba(28,22,14,.92)';
      clearTimeout(timer);
    }
    function abrir() {
      aberto = true;
      btn.textContent = '‹ Menu de cidades';
      s.background = 'rgba(92,60,24,.98)';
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
