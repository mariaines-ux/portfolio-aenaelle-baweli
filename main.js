(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };
  var read = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var save = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };

  var lang = read('lang') === 'en' ? 'en' : 'fr';
  var currentProject = null;

  /* ---------- Apparition au défilement ---------- */
  var observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  }
  function watch(scope) {
    scope.querySelectorAll('.reveal:not(.is-visible)').forEach(function (el) {
      if (observer) observer.observe(el); else el.classList.add('is-visible');
    });
  }

  /* ---------- Thème clair / sombre ---------- */
  var themeBtn = $('themeBtn');
  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist) save('theme', theme);
    themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    themeBtn.textContent = theme === 'dark' ? UI[lang].toLight : UI[lang].toDark;
  }
  themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  });

  /* ---------- Langue ---------- */
  var i18nNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var phNodes = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-ph]'));
  var metaDesc = document.querySelector('meta[name="description"]');
  // On mémorise le texte français d’origine pour pouvoir y revenir.
  i18nNodes.forEach(function (n) { n.dataset.fr = n.innerHTML; });
  phNodes.forEach(function (n) { n.dataset.phFr = n.getAttribute('placeholder'); });

  function applyStatic() {
    i18nNodes.forEach(function (n) {
      n.innerHTML = lang === 'fr' ? n.dataset.fr : I18N_EN[n.dataset.i18n];
    });
    phNodes.forEach(function (n) {
      n.setAttribute('placeholder', lang === 'fr' ? n.dataset.phFr : I18N_EN[n.dataset.i18nPh]);
    });
    root.lang = lang;
    document.title = UI[lang].title;
    metaDesc.setAttribute('content', UI[lang].desc);
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  function setLang(next) {
    if (next === lang) return;
    lang = next;
    save('lang', lang);
    applyStatic();
    buildFilters();
    render(false);
    setTheme(root.getAttribute('data-theme'), false);
    if ($('dlg').open && currentProject !== null) buildDialog(currentProject);
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  /* ---------- Filtres ---------- */
  function buildFilters() {
    var dom = $('fDom'), typ = $('fType');
    var d = dom.value, t = typ.value;
    dom.innerHTML = '<option value="">' + esc(UI[lang].allDomains) + '</option>' +
      DOMAINS.map(function (x) { return '<option value="' + x.id + '">' + esc(x[lang]) + '</option>'; }).join('');
    typ.innerHTML = '<option value="">' + esc(UI[lang].allTypes) + '</option>' +
      TYPES.map(function (x) { return '<option value="' + x.id + '">' + esc(x[lang]) + '</option>'; }).join('');
    dom.value = d; typ.value = t;
  }
  var label = function (list, id) {
    return list.filter(function (x) { return x.id === id; })[0][lang];
  };

  /* ---------- Cartes ---------- */
  function render(animate) {
    var d = $('fDom').value, t = $('fType').value, q = $('fQ').value.trim().toLowerCase();
    var list = [];
    PROJECTS.forEach(function (p, i) {
      var haystack = (JSON.stringify(p[lang]) + ' ' + p.d.map(function (x) { return label(DOMAINS, x); }).join(' ') +
        ' ' + label(TYPES, p.type)).toLowerCase();
      if ((!d || p.d.indexOf(d) > -1) && (!t || p.type === t) && (!q || haystack.indexOf(q) > -1)) {
        list.push({ p: p, i: i });
      }
    });
    $('count').textContent = list.length + ' ' + (list.length > 1 ? UI[lang].many : UI[lang].one);
    var grid = $('grid');
    grid.innerHTML = list.length ? list.map(function (item, k) {
      var c = item.p[lang];
      return '<article class="card reveal' + (animate ? '' : ' is-visible') + '" style="transition-delay:' + ((k % 3) * 80) + 'ms">' +
        '<span class="kicker">' + esc(c.k) + ' · ' + esc(label(TYPES, item.p.type)) + '</span>' +
        '<h3>' + esc(c.n) + '</h3>' +
        '<p class="doms">' + esc(item.p.d.map(function (x) { return label(DOMAINS, x); }).join(' · ')) + '</p>' +
        '<p class="sum">' + esc(c.short) + '</p>' +
        '<ul>' + c.tags.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<button class="btn" type="button" data-i="' + item.i + '">' + esc(UI[lang].view) + '</button>' +
        '</article>';
    }).join('') : '<div class="empty">' + esc(UI[lang].empty) + '</div>';
    watch(grid);
  }

  /* ---------- Fiche détaillée ---------- */
  function section(title, text) {
    return text ? '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' : '';
  }
  function buildDialog(i) {
    var p = PROJECTS[i], c = p[lang], u = UI[lang], table = '';
    if (p.tab) {
      table = '<h3>' + esc(u.results) + '</h3><div class="tw"><table><thead><tr>' +
        c.th.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        p.tab.map(function (r) {
          return '<tr>' + r.map(function (cell) { return '<td>' + esc(cell) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    }
    var meta = [label(TYPES, p.type)].concat(p.d.map(function (x) { return label(DOMAINS, x); })).join(' · ');
    $('dlgBody').innerHTML = '<button class="close" id="cl" type="button">' + esc(u.close) + '</button>' +
      '<h2>' + esc(c.n) + '</h2><p class="meta">' + esc(meta) + '</p>' +
      section(u.context, c.short) + section(u.missions, c.mis) + section(u.content, c.con) +
      section(u.tools, c.out) + section(u.skills, c.comp) + section(u.analysis, c.ana) + table;
    $('cl').addEventListener('click', function () { $('dlg').close(); });
  }
  $('grid').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]');
    if (!b) return;
    currentProject = +b.dataset.i;
    buildDialog(currentProject);
    $('dlg').showModal();
  });
  $('dlg').addEventListener('click', function (e) { if (e.target === $('dlg')) $('dlg').close(); });
  $('dlg').addEventListener('close', function () { currentProject = null; });

  $('fDom').addEventListener('change', function () { render(true); });
  $('fType').addEventListener('change', function () { render(true); });
  $('fQ').addEventListener('input', function () { render(true); });

  /* ---------- Démarrage ---------- */
  applyStatic();
  buildFilters();
  render(true);
  setTheme(root.getAttribute('data-theme'), false);
  watch(document);
})();
