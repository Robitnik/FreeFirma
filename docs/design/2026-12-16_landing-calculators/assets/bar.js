// Смужка мокапу: <body data-variant="A · …" data-states="wynik:Wynik,pusty:Pusty,blad:Błąd">
// Елементи з data-show="wynik pusty" показуються лише в цих станах. Мова: <span lang="pl">…</span><span lang="uk">…</span>.
(function () {
  var b = document.body, bar = document.createElement('div');
  bar.className = 'mk-bar';
  var states = (b.dataset.states || '').split(',').filter(Boolean).map(function (s) { return s.split(':'); });
  var html = '<b>Mockup ' + (b.dataset.variant || '') + '</b><a href="../index.html">wszystkie warianty</a>';
  if (states.length) html += '<span>stan:</span>' + states.map(function (s) { return '<button data-state="' + s[0] + '">' + s[1] + '</button>'; }).join('');
  html += '<span class="sp"></span><span>język:</span><button data-lang="pl">PL</button><button data-lang="uk">UK</button><button data-mobile>375 px</button>';
  bar.innerHTML = html;
  b.insertBefore(bar, b.firstChild);
  function setState(s) {
    b.dataset.state = s;
    document.querySelectorAll('[data-show]').forEach(function (e) { e.hidden = e.dataset.show.split(' ').indexOf(s) < 0; });
    bar.querySelectorAll('[data-state]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.state === s); });
  }
  function setLang(l) {
    b.dataset.lang = l; document.documentElement.lang = l;
    bar.querySelectorAll('[data-lang]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.lang === l); });
  }
  bar.addEventListener('click', function (e) {
    var t = e.target;
    if (t.dataset.state) setState(t.dataset.state);
    if (t.dataset.lang) setLang(t.dataset.lang);
    if (t.hasAttribute('data-mobile')) { b.classList.toggle('mobile'); t.setAttribute('aria-pressed', b.classList.contains('mobile')); }
  });
  setLang('pl'); if (states.length) setState(states[0][0]);
})();
