/* Entry point. Loaded last with defer, so the DOM is ready.
   Order: theme -> render content from data -> start animations. */
(function () {
  window.Theme.init('themeToggle');

  window.Render.projects(document.getElementById('projectList'));
  window.Render.tools(document.getElementById('toolList'));
  window.Render.experiments(document.getElementById('expList'));
  window.Render.linkButtons(document.getElementById('heroLinks'), ['', '']);
  window.Render.linkButtons(document.getElementById('contactLinks'), ['', 'dark']);

  window.Reveal.init();
})();
