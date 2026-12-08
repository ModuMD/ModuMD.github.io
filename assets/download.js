// Point every [data-dl] link straight at the latest release's setup.exe, so clicking
// "Download" starts the download instead of opening GitHub. The href in the HTML
// (releases/latest) stays as the fallback when the API is unreachable or rate-limited.
(function () {
  var API = 'https://api.github.com/repos/ModuMD/modu-release/releases/latest';
  var KEY = 'modu-latest', TTL = 10 * 60 * 1000;
  var links = document.querySelectorAll('a[data-dl]');
  if (!links.length || !window.fetch) return;

  function cached() {
    try {
      var c = JSON.parse(sessionStorage.getItem(KEY));
      if (c && Date.now() - c.t < TTL) return Promise.resolve(c);
    } catch (e) { }
    return null;
  }

  var latest = cached() || fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
    .then(function (j) {
      var a = (j.assets || []).filter(function (x) { return /_x64-setup\.exe$/i.test(x.name); })[0];
      if (!a) throw 'no setup asset';
      var c = { t: Date.now(), url: a.browser_download_url, ver: j.tag_name };
      try { sessionStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { }
      return c;
    })
    .catch(function () { return null; });

  var ready = null;
  latest.then(function (c) {
    ready = c || false;
    if (!c) return;
    links.forEach(function (l) { l.href = c.url; });
    document.querySelectorAll('[data-ver]').forEach(function (el) { el.textContent = c.ver; });
  });

  // a click before the lookup finishes waits for it rather than falling through to GitHub
  links.forEach(function (l) {
    l.addEventListener('click', function (e) {
      if (ready !== null || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault();
      latest.then(function (c) { location.href = c ? c.url : l.href; });
    });
  });
})();
