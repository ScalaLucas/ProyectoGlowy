// GLOWY — comportamiento del sitio (vanilla JS, sin dependencias)
document.addEventListener('DOMContentLoaded', function () {
  var WHATSAPP_NUMBER = '5491126321652'; // TODO: confirmar número definitivo

  function buildWhatsAppLink(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  // Arma automáticamente los links de WhatsApp con mensaje predefinido
  document.querySelectorAll('[data-wa-message]').forEach(function (el) {
    var message = el.getAttribute('data-wa-message');
    el.setAttribute('href', buildWhatsAppLink(message));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  // Menú mobile
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.classList.toggle('is-active', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.classList.toggle('nav-open', isOpen);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      });
    });
  }

  // Header con sombra al scrollear
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Animación al entrar en viewport
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Filtro de categorías (Glowy Moda)
  var filterButtons = document.querySelectorAll('[data-filter]');
  var products = document.querySelectorAll('[data-category]');
  if (filterButtons.length && products.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        var filter = btn.getAttribute('data-filter');
        products.forEach(function (p) {
          var show = filter === 'todo' || p.getAttribute('data-category') === filter;
          p.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // Carrusel horizontal (Inspo)
  document.querySelectorAll('[data-scroller]').forEach(function (scroller) {
    var track = scroller.querySelector('[data-scroller-track]');
    var prev = scroller.querySelector('[data-scroller-prev]');
    var next = scroller.querySelector('[data-scroller-next]');
    if (!track) return;
    var scrollAmount = function () { return track.clientWidth * 0.8; };
    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: scrollAmount(), behavior: 'smooth' }); });
  });
});
