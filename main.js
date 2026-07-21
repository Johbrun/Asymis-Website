// Marque le lien de nav correspondant à la page courante (fond actif).
// Les sous-pages /prestations/* surlignent l'entrée « Prestations ».
(function () {
  var path = location.pathname.replace(/index\.html$/, '');
  if (path.charAt(path.length - 1) !== '/') path += '/';
  var best = null, bestLen = -1;
  var links = document.querySelectorAll('.nav-menu a');
  for (var i = 0; i < links.length; i++) {
    var href = links[i].getAttribute('href') || '';
    if (href === '/' || href.charAt(0) !== '/') continue;      // ignore l'accueil / liens externes
    if (path.indexOf(href) === 0 && href.length > bestLen) {   // préfixe le plus long = plus spécifique
      best = links[i];
      bestLen = href.length;
    }
  }
  if (best) best.setAttribute('aria-current', 'page');
})();

// Menu mobile
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  // Referme le menu après un clic sur un lien
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu');
    }
  });
})();

// Transition de page - repli pour les navigateurs sans View Transitions
// inter-documents natives (Firefox, anciens navigateurs). Sur Chrome/Edge/Safari,
// le CSS @view-transition prend le relais, donc ce script ne fait rien.
(function () {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Support natif des transitions inter-documents : on laisse le CSS gérer.
  var hasNativeCrossDoc = 'CSSViewTransitionRule' in window;
  if (hasNativeCrossDoc || reduceMotion) return;

  var DURATION = 260; // doit correspondre à .pt-leaving dans styles.css

  function isInternalNav(a) {
    if (!a) return false;
    if (a.target && a.target !== '_self') return false;       // nouvel onglet
    if (a.hasAttribute('download')) return false;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#') return false;         // ancre sur la page
    if (/^(mailto:|tel:|javascript:)/i.test(href)) return false;
    var url;
    try { url = new URL(a.href, location.href); } catch (e) { return false; }
    if (url.origin !== location.origin) return false;          // lien externe
    if (url.href === location.href) return false;              // page courante
    if (url.pathname === location.pathname && url.hash) return false; // ancre interne
    return true;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // ouvrir dans un onglet, etc.
    var a = e.target.closest && e.target.closest('a');
    if (!isInternalNav(a)) return;
    e.preventDefault();
    var dest = a.href;
    root.classList.add('pt-leaving');
    // Filet de sécurité si la navigation traîne
    window.setTimeout(function () { window.location.href = dest; }, DURATION);
  });

  // Retour arrière / restauration depuis le bfcache : réafficher le contenu.
  window.addEventListener('pageshow', function () {
    root.classList.remove('pt-leaving');
  });
})();
