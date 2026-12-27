// Templo Ara — menu mobile (hambúrguer)
(function () {
  function iniciar() {
    var inner = document.querySelector('.site-nav-inner');
    var nav = document.querySelector('.site-nav nav');
    var marca = document.querySelector('.site-nav .marca');
    if (!inner || !nav || !marca || inner.querySelector('.menu-toggle')) return;
    document.documentElement.classList.add('tem-menu');
    var botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'menu-toggle';
    botao.setAttribute('aria-label', 'Abrir menu');
    botao.setAttribute('aria-expanded', 'false');
    botao.innerHTML = '<span></span><span></span><span></span>';
    marca.after(botao);
    function fechar() {
      nav.classList.remove('aberto');
      botao.setAttribute('aria-expanded', 'false');
      botao.setAttribute('aria-label', 'Abrir menu');
    }
    botao.addEventListener('click', function () {
      var aberto = nav.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
      window.dispatchEvent(new Event('resize'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { fechar(); window.dispatchEvent(new Event('resize')); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();

// Live da Sacerdotisa Daiane — Magias Coletivas (hoje, 27/12/2026)
// PREPARADO E OCULTO: troque false por true quando ela avisar que abriu a live.
var LIVE_DAIANE_MAGIAS_COLETIVAS_ATIVA = false;
(function () {
  if (!LIVE_DAIANE_MAGIAS_COLETIVAS_ATIVA) return;
  function mostrarBotaoLiveDaiane() {
    if (document.querySelector('.live-daiane-banner')) return;
    var nav = document.querySelector('.site-nav');
    if (!nav) return;
    var botao = document.createElement('a');
    botao.className = 'live-daiane-banner';
    botao.href = '/magias-coletivas/';
    botao.textContent = '🔴 AO VIVO AGORA — Sacerdotisa Daiane · Live de Magias Coletivas — Toque para contratar →';
    nav.after(botao);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mostrarBotaoLiveDaiane);
  else mostrarBotaoLiveDaiane();
})();

// Posiciona o botão da Daiane logo abaixo do menu (e abaixo do botão do Thiago, se ele estiver visível).
(function () {
  function posicionarLiveDaiane() {
    var botao = document.querySelector('.live-daiane-banner');
    var nav = document.querySelector('.site-nav');
    if (!botao || !nav) return;
    var topo = nav.getBoundingClientRect().bottom + 8;
    var thiago = document.getElementById('live-banner');
    if (thiago && !thiago.hidden && getComputedStyle(thiago).display !== 'none') topo = Math.max(topo, thiago.getBoundingClientRect().bottom + 8);
    document.documentElement.style.setProperty('--live-daiane-magias-top', topo + 'px');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', posicionarLiveDaiane);
  else posicionarLiveDaiane();
  window.addEventListener('resize', posicionarLiveDaiane);
})();
