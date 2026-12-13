// Show one language: ?lang=hant|hans|en, else the browser's language. Without JavaScript all three show.
(function () {
  var all = ['hant', 'hans', 'en'];
  var q = (location.search.match(/[?&]lang=(\w+)/) || [])[1];
  var pick = all.indexOf(q) >= 0 ? q : null;
  if (!pick) {
    var langs = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < langs.length && !pick; i++) {
      var l = String(langs[i]).toLowerCase();
      if (/^zh-(cn|sg|my)|^zh-hans/.test(l)) pick = 'hans';
      else if (/^zh/.test(l)) pick = 'hant';
      else if (l) pick = 'en';
    }
  }
  function show(id) {
    for (var k = 0; k < all.length; k++) {
      var s = document.getElementById(all[k]);
      if (s) s.hidden = all[k] !== id;
      var a = document.querySelector('nav.lang a[href="?lang=' + all[k] + '"]');
      if (a) a.className = all[k] === id ? 'on' : '';
    }
    var links = document.querySelectorAll('footer a, a.keep');
    for (var j = 0; j < links.length; j++) links[j].href = links[j].getAttribute('href').split('?')[0] + '?lang=' + id;
    document.documentElement.lang = id === 'hant' ? 'zh-Hant' : id === 'hans' ? 'zh-Hans' : 'en';
  }
  show(pick || 'en');
})();
