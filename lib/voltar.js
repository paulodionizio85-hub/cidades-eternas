/* Aba discreta na borda esquerda para voltar ao menu de cidades.
   Primeiro toque abre a aba; segundo toque volta ao menu (evita sair sem querer). */
(function () {
  'use strict';
  if (window.__voltarMenu) return;
  window.__voltarMenu = true;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Voltar ao menu de cidades');
  btn.textContent = '\u2039';
  var s = btn.style;
  s.position = 'fixed';
  s.left = 'env(safe-area-inset-left, 0px)';
  s.top = '56%';
  s.transform = 'translateY(-50%)';
  s.zIndex = '2147483000';
  s.height = '64px';
  s.minWidth = '22px';
  s.padding = '0 6px';
  s.margin = '0';
  s.border = '1px solid rgba(201,162,90,.55)';
  s.borderLeft = '0';
  s.borderRadius = '0 14px 14px 0';
  s.background = 'rgba(22,48,42,.78)';
  s.color = '#e6dfcf';
  s.font = '600 20px/1 Inter, system-ui, sans-serif';
  s.opacity = '.6';
  s.cursor = 'pointer';
  s.touchAction = 'manipulation';
  s.webkitTapHighlightColor = 'transparent';
  s.whiteSpace = 'nowrap';

  var aberto = false, timer = null;

  function fechar() {
    aberto = false;
    btn.textContent = '\u2039';
    s.opacity = '.6';
    s.font = '600 20px/1 Inter, system-ui, sans-serif';
    s.padding = '0 6px';
  }
  function abrir() {
    aberto = true;
    btn.textContent = '\u2039 Menu de cidades';
    s.opacity = '1';
    s.font = '600 14px/1 Inter, system-ui, sans-serif';
    s.padding = '0 14px 0 10px';
    clearTimeout(timer);
    timer = setTimeout(fechar, 3500);
  }

  var comecouNoBotao = false;
  btn.addEventListener('pointerdown', function (e) { comecouNoBotao = true; e.stopPropagation(); }, true);
  btn.addEventListener('pointerup', function (e) {
    e.stopPropagation();
    if (!comecouNoBotao) return;
    comecouNoBotao = false;
    if (!aberto) { abrir(); return; }
    location.href = '../index.html';
  }, true);
  btn.addEventListener('pointercancel', function () { comecouNoBotao = false; });
  btn.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!aberto) abrir(); else location.href = '../index.html'; }
  });

  function montar() { if (document.body) document.body.appendChild(btn); }
  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
})();
