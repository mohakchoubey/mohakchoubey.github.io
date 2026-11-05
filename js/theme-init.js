/* Runs in <head> before the page paints.
   A saved choice wins; otherwise the theme follows the system (dark or light). */
(function () {
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  var systemDark = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = saved || (systemDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();
