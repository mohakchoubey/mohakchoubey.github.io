/* Scroll reveals and number count-ups. Exposes window.Reveal. */
(function () {
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function countUp(el) {
    var target = Number(el.getAttribute('data-count'));
    if (reduceMotion) { el.textContent = target; return; }

    var start = null;
    var duration = 1300;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function init() {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('in');
        if (el.hasAttribute('data-count') && !el.dataset.done) {
          el.dataset.done = '1';
          countUp(el);
        }
        io.unobserve(el);
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.rv, [data-count]').forEach(function (el) { io.observe(el); });

    // Safety net: content stays hidden until its reveal fires. If that never happens,
    // show everything after 1.5 seconds so no section looks empty.
    setTimeout(function () {
        document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
    }, 1500);
  }

  window.Reveal = { init: init, countUp: countUp };
})();
