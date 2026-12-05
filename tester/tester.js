/* kubelo.app/tester: sets the links from config.js, picks the language, and switches it. No cookies, no storage, nothing sent anywhere.
   Norwegian shows when navigator.language is nb, nn or no (also nb-NO and so on). ?lang=nb, no or nn, or ?lang=en, overrides it, and the EN | NO buttons in the
   header switch it. The stars come from /site/skyfx.js. */
(function () {
  'use strict';
  var cfg = window.KUBELO_TESTER || {};
  var root = document.documentElement;
  var TITLE = {
    en: 'Test Kubelo before launch – Kubelo',
    nb: 'Test Kubelo før lanseringen – Kubelo'
  };
  var DESC = {
    en: 'Kubelo is a free cube app for Android and iPhone. Become a tester before launch.',
    nb: 'Kubelo er en gratis kubeapp for Android og iPhone. Bli tester før den kommer ut.'
  };

  var links = document.querySelectorAll('[data-link]');
  for (var i = 0; i < links.length; i++) {
    var key = links[i].getAttribute('data-link');
    var url = cfg[key];
    if (typeof url === 'string' && url.indexOf('https://') === 0) {
      links[i].setAttribute('href', url);
      links[i].removeAttribute('hidden');
      var soon = links[i].parentNode.querySelector('[data-soon="' + key + '"]');
      if (soon) soon.setAttribute('hidden', '');
    }
  }

  if (!cfg.PROMISE_APPROVED) {
    ['promise-en', 'promise-nb'].forEach(function (id) {
      var box = document.getElementById(id);
      if (box && box.parentNode) box.parentNode.removeChild(box);
    });
  }

  var mq = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  if (window.KubeloSkyFX) {
    var st = window.KubeloSkyFX.initStars(document.getElementById('stars-canvas'), !!(mq && mq.matches));
    st.setMode('sea');
  }

  function norwegian(tag) {
    return /^(nb|nn|no)(-|_|$)/i.test(tag || '');
  }
  function chooseLang() {
    try {
      var asked = new URLSearchParams(location.search).get('lang');
      if (asked === 'nb' || asked === 'no' || asked === 'nn') return 'nb';
      if (asked === 'en') return 'en';
    } catch (e) {}
    return norwegian(navigator.language) ? 'nb' : 'en';
  }
  function setLang(l) {
    l = l === 'nb' ? 'nb' : 'en';
    root.setAttribute('data-lang', l);
    root.lang = l;
    document.title = TITLE[l];
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute('content', DESC[l]);
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-set-lang') === l);
    });
    document.querySelectorAll('a[data-sync-lang]').forEach(function (a) {
      var base = a.getAttribute('href').split('?')[0];
      a.setAttribute('href', l === 'nb' ? base + '?lang=no' : base);
    });
  }

  setLang(chooseLang());
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-set-lang');
      setLang(next);
      try { history.replaceState(null, '', '?lang=' + next); } catch (err) {}
    });
  });
})();
