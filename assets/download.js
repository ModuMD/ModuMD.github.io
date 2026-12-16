// Download buttons: count each click as a GoatCounter event, e.g. "download-zh-hero",
// or "download-en-typora-hero" on a guide page.
// The buttons link releases/latest/download/Modu_x64-setup.exe, a fixed-name copy that
// modu's release.yml uploads with every release, so nothing here calls the GitHub API.
(function () {
  var GC = 'https://modumd.goatcounter.com/count';
  var lang = /^en/i.test(document.documentElement.lang) ? 'en' : 'zh';

  // count.js sends with sendBeacon, so the hit survives the page navigating away
  function track(l) {
    var where = l.closest('#download') ? 'bottom' : l.closest('header') ? 'header' : 'hero';
    var page = document.body.dataset.page; // guide pages set data-page, e.g. "typora"
    var path = 'download-' + lang + (page ? '-' + page : '') + '-' + where;
    var title = 'Download (' + lang + (page ? ', ' + page : '') + ', ' + where + ')';
    try {
      if (window.goatcounter && goatcounter.count) {
        goatcounter.count({ path: path, title: title, event: true });
      } else if (navigator.sendBeacon && !/^(localhost|127\.|\[::1\])/.test(location.hostname)) {
        // count.js not loaded yet (or blocked): hit the endpoint directly
        navigator.sendBeacon(GC + '?e=true&p=' + encodeURIComponent(path) + '&t=' + encodeURIComponent(title));
      }
    } catch (err) { }
  }

  document.querySelectorAll('a[data-dl]').forEach(function (l) {
    l.addEventListener('click', function () { track(l); });
  });
})();
