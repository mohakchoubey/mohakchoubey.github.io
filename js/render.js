/* Builds the repeated sections from SiteData. Exposes window.Render. */
(function () {
  var D = window.SiteData;

  // "https://a.github.io/x/" -> "a.github.io/x"
  function displayUrl(url) {
    var u = new URL(url);
    return (u.host + u.pathname).replace(/\/$/, '');
  }

  function renderProjects(el) {
    el.innerHTML = D.projects.map(function (p, i) {
      var num = String(i + 1).padStart(2, '0');
      return '' +
        '<a class="pcard rv' + (i % 2 ? ' d1' : '') + '" href="' + p.url + '" target="_blank" rel="noopener">' +
          '<div class="top"><span class="cat">' + p.cat + '</span><span class="num">' + num + '</span></div>' +
          '<h3>' + p.name + '</h3>' +
          '<p>' + p.desc + '</p>' +
          '<span class="go">' + displayUrl(p.url) + ' ↗</span>' +
        '</a>';
    }).join('');
  }

  function renderTools(el) {
    el.innerHTML = D.tools.map(function (t, i) {
      var delay = ['', ' d1', ' d2'][i % 3];
      return '' +
        '<div class="ticket rv' + delay + '" style="--notch:' + t.notch + '%">' +
          '<span class="n">#' + t.count + '</span>' +
          '<span class="count">' + t.count + '</span>' +
          '<h3>' + t.name + '</h3>' +
          '<p>' + t.desc + '</p>' +
          '<span class="ex">' + t.examples + '</span>' +
        '</div>';
    }).join('');
  }

  function renderExperiments(el) {
    var delays = ['', ' d1', ' d2', ' d3'];
    el.innerHTML = D.experiments.map(function (e, i) {
      return '' +
        '<a class="exp rv' + delays[i] + '" href="' + D.experimentsUrl + '" target="_blank" rel="noopener">' +
          '<b>' + e.name + '</b><span>' + e.desc + '</span>' +
        '</a>';
    }).join('');
  }

  // classes: one class string per link, e.g. ['', 'dark'] for hero vs contact styling.
  function renderLinkButtons(el, classes) {
    el.innerHTML = D.githubs.map(function (g, i) {
      var cls = 'btn' + (classes && classes[i] ? ' ' + classes[i] : '');
      return '<a class="' + cls + '" href="' + g.url + '" target="_blank" rel="noopener">' + g.label + '</a>';
    }).join('');
  }

  window.Render = {
    projects: renderProjects,
    tools: renderTools,
    experiments: renderExperiments,
    linkButtons: renderLinkButtons
  };
})();
