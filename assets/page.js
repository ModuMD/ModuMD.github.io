// Guide pages (open-md-file, typora-alternative): header shadow on scroll and the
// demo animation's pause button. The home pages keep their own inline script.
(function () {
  var d = document, h = d.getElementById('top');
  function f() { h.classList.toggle('scrolled', scrollY > 8); }
  addEventListener('scroll', f, { passive: true }); f();
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.querySelectorAll('.demo-frame').forEach(function (fr) {
    var img = fr.querySelector('img'), b = fr.querySelector('.demo-toggle'), anim = img.getAttribute('src');
    if (!b) return;
    function set(paused) {
      img.src = paused ? img.dataset.poster : anim;
      b.setAttribute('aria-pressed', paused); b.setAttribute('aria-label', paused ? b.dataset.play : b.dataset.pause);
      fr.classList.toggle('paused', paused);
    }
    b.addEventListener('click', function () { set(!fr.classList.contains('paused')); });
    if (still) set(true);
  });
  // Articles list: filter the cards by title and summary as you type.
  var q = d.getElementById('post-q');
  if (q) {
    var items = [].slice.call(d.querySelectorAll('.post-list li')), empty = d.querySelector('.post-empty');
    q.addEventListener('input', function () {
      var words = q.value.toLowerCase().split(/\s+/).filter(Boolean), shown = 0;
      items.forEach(function (li) {
        var text = li.textContent.toLowerCase();
        var hit = words.every(function (w) { return text.indexOf(w) !== -1; });
        li.hidden = !hit; if (hit) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  }
})();
