// Vai q Ai · interações leves
var EN = (document.documentElement.lang || '').indexOf('en') === 0;
(function () {
  var top = document.getElementById('top');
  var menu = document.getElementById('menu');
  window.addEventListener('scroll', function () { top.classList.toggle('is-scrolled', window.scrollY > 8); }, { passive: true });
  if (menu) menu.addEventListener('click', function () {
    var open = top.classList.toggle('open');
    menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.textContent = open ? (EN ? 'Close' : 'Fechar') : 'Menu';
  });
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

// Vídeos: loops que tocam ao aparecer, e o player do processo com botões abaixo
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var auto = document.querySelectorAll('video[data-autoplay]');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function(){}); } else v.pause(); });
    }, { threshold: 0.25 });
    auto.forEach(function (v) { io.observe(v); });
  }
  if (reduce) document.querySelectorAll('video[data-loop]').forEach(function (v) { v.pause(); v.removeAttribute('autoplay'); });
  document.querySelectorAll('.vid').forEach(function (box) {
    var v = box.querySelector('video'), bp = box.querySelector('.vc-play'), bs = box.querySelector('.vc-sound');
    function sync() { bp.textContent = v.paused ? (EN ? 'Play' : 'Assistir') : (EN ? 'Pause' : 'Pausar'); bs.textContent = v.muted ? (EN ? 'Sound on' : 'Ativar som') : (EN ? 'Sound off' : 'Desativar som'); }
    function toggle() { if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function(){}); } else v.pause(); }
    bp.addEventListener('click', toggle); v.addEventListener('click', toggle);
    bs.addEventListener('click', function () { v.muted = !v.muted; if (!v.muted && v.paused) toggle(); sync(); });
    ['play', 'pause', 'volumechange'].forEach(function (ev) { v.addEventListener(ev, sync); });
    sync();
  });
})();

// Quin: recomeça do primeiro gesto quando aparece e pausa quando sai da tela
(function () {
  var v = document.getElementById('quin-video');
  if (!v || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var started = false;
  new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        if (!started) { try { v.currentTime = 0; } catch (x) {} started = true; }
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else v.pause();
    });
  }, { threshold: 0.5 }).observe(v);
})();
