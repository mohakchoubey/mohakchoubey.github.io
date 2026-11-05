/* Theme: follows the system until the visitor picks one, then remembers the pick.
   Exposes window.Theme. */
(function () {
  var KEY = 'theme';
  var root = document.documentElement;

  function setTheme(t) { root.setAttribute('data-theme', t); }

  function savedChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function init(toggleId) {
    var toggle = document.getElementById(toggleId);
    var mql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    // If the system theme changes and the visitor has not chosen one, follow it.
    if (mql) {
      var onSystemChange = function (e) {
        if (!savedChoice()) setTheme(e.matches ? 'dark' : 'light');
      };
      if (mql.addEventListener) mql.addEventListener('change', onSystemChange);
      else if (mql.addListener) mql.addListener(onSystemChange);
    }

    if (toggle) {
      toggle.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(next);
        try { localStorage.setItem(KEY, next); } catch (e) {}
      });
    }
  }

  window.Theme = { init: init, set: setTheme };
})();
