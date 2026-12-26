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
