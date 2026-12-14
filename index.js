/* index.js : thème, contenu bilingue et logique de la page.
   Fusion de theme-init.js + data.js + main.js (dans cet ordre). */

/* ==========================================================
   1) THÈME : appliqué dès le chargement du fichier
   ========================================================== */

/* Chargé dans <head> : applique le thème enregistré (ou celui du système)
   avant l’affichage, et active les animations d’apparition. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var theme = null;
  try { theme = localStorage.getItem('theme'); } catch (e) {}
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.setAttribute('data-theme', theme);
})();

/* ==========================================================
   2) CONTENU : traductions, filtres et projets
   ========================================================== */

/* ==========================================================
   CONTENU DE LA PAGE
   Le français est lu directement dans index.html ; I18N_EN contient
   les traductions anglaises des textes marqués data-i18n.
   ========================================================== */

const I18N_EN = {
  'nav.profile': 'Profile',
  'nav.projects': 'Projects',
  'nav.contact': 'Contact',
  'hero.title': 'Marketing & <em>customer experience</em>',
  'hero.text': 'Second-year Bachelor student in Marketing & Management at ESC Amiens, I want to work on how a collection is discovered, from its presentation in store to the content that makes it known. My experience in ready-to-wear and digital communication has taught me to listen to customers, to showcase a product and to measure how the public responds.',
  'hero.cta': 'Discover my projects',
  'avail.label': 'Availability',
  'avail.date': 'April 2027',
  'avail.text': '3-month internship to complete my second year of the bachelor’s degree.',
  'avail.tags': 'Marketing, communication, content creation, sales or luxury marketing.',
  'p1.label': 'Academic background',
  'p1.title': 'Education',
  'p1.sub': 'A marketing and management programme, complemented by experience in ready-to-wear and digital communication.',
  'p1.date': 'Second year',
  'p1.name': 'Bachelor in Marketing & Management',
  'p1.desc': 'Three-month internship from April 2027 to complete the second year of the bachelor’s degree.',
  'lang.2': 'Amiens, France',
  'lang.3': 'Email me',
  'p2.label': 'Credentials & tests',
  'p2.title': 'Certifications',
  'p2.sub': 'An Inside LVMH certificate and an English proficiency test.',
  'c1.detail': 'November 2026',
  'c2.kind': 'English proficiency test',
  'c2.detail': 'Score: 855/990',
  'p3.label': 'Know-how',
  'p3.title': 'Skills',
  'p3.sub': 'What I have put into practice in store, on social media and on projects.',
  'k1.t': 'Customer advice',
  'k1.d': 'Around 80 to 100 customers advised per day at Woodin & Vlisco Group.',
  'k2.t': 'Sales activation',
  'k2.d': 'Presenting collections and passing customer feedback to the marketing team.',
  'k3.t': 'Content creation',
  'k3.d': 'Content for TikTok, Facebook and LinkedIn, bilingual scripts and videos.',
  'k4.t': 'Performance analysis',
  'k4.d': 'Reports by platform and tracking of performance indicators.',
  'p4.label': 'Software',
  'p4.title': 'Tools',
  'p4.sub': 'The software I use to design, edit and present my content.',
  'o1.d': 'Graphic design',
  'o2.d': 'Video editing',
  'o3.d': 'Image editing',
  'o4.t': 'Microsoft Office',
  'o4.d': 'Office productivity',
  'p5.label': 'Communication',
  'p5.title': 'Languages',
  'p5.sub': 'French as a native language and English at B2 level, with a TOEIC score of 855/990.',
  'l1.t': 'French',
  'l1.d': 'Native language',
  'l2.t': 'English',
  'l2.d': 'B2 level · TOEIC 855/990',
  'journey.title': 'My journey in practice',
  's1.n': '80 to 100',
  's1.t': 'customers advised per day, approximately',
  's2.n': '6,364',
  's2.t': 'documented TikTok views',
  's3.t': 'ready-to-wear brand created in 2024',
  's3.s': 'Entrepreneurial project · Lomé',
  'projects.title': 'Selected projects',
  'f.domain': 'Domain',
  'f.type': 'Type of experience',
  'f.search': 'Search by keyword',
  'f.ph': 'E.g. TikTok, luxury, UGC',
  'contact.title': 'Let’s talk about your internship offer',
  'contact.text': 'Available for three months from April 2027.',
  'contact.btn': 'Contact Aenaelle',
  'footer': 'Aenaelle Baweli · ESC Amiens · Bachelor 2 Marketing & Management'
};

/* Textes générés par le script (boutons, compteur, fiches…) */
const UI = {
  fr: {
    title: 'Aenaelle Baweli · Marketing & expérience client',
    desc: 'Portfolio d’Aenaelle Baweli. Marketing, création de contenu et expérience client. Stage de trois mois à partir d’avril 2027.',
    allDomains: 'Tous les domaines', allTypes: 'Tous les types',
    one: 'projet', many: 'projets',
    empty: 'Aucun projet ne correspond à ces filtres. Essayez un autre domaine ou un autre mot-clé.',
    view: 'Voir la fiche', close: 'Fermer',
    context: 'Contexte', missions: 'Missions', content: 'Contenus créés', tools: 'Outils utilisés',
    skills: 'Compétences mobilisées', analysis: 'Analyse', results: 'Résultats chiffrés',
    toDark: 'Mode sombre', toLight: 'Mode clair'
  },
  en: {
    title: 'Aenaelle Baweli · Marketing & customer experience',
    desc: 'Portfolio of Aenaelle Baweli. Marketing, content creation and customer experience. Three-month internship from April 2027.',
    allDomains: 'All domains', allTypes: 'All types',
    one: 'project', many: 'projects',
    empty: 'No project matches these filters. Try another domain or keyword.',
    view: 'View details', close: 'Close',
    context: 'Context', missions: 'Responsibilities', content: 'Content created', tools: 'Tools used',
    skills: 'Skills used', analysis: 'Analysis', results: 'Key figures',
    toDark: 'Dark mode', toLight: 'Light mode'
  }
};

const DOMAINS = [
  { id: 'marketing', fr: 'Marketing', en: 'Marketing' },
  { id: 'communication', fr: 'Communication', en: 'Communication' },
  { id: 'content', fr: 'Création de contenu', en: 'Content creation' },
  { id: 'sales', fr: 'Vente', en: 'Sales' },
  { id: 'luxury', fr: 'Marketing du luxe', en: 'Luxury marketing' }
];

const TYPES = [
  { id: 'internship', fr: 'Stage', en: 'Internship' },
  { id: 'ugc', fr: 'Mission UGC', en: 'UGC assignment' },
  { id: 'school', fr: 'Projet scolaire', en: 'School project' },
  { id: 'event', fr: 'Événement', en: 'Event' },
  { id: 'creative', fr: 'Réalisation créative', en: 'Creative work' },
  { id: 'entre', fr: 'Projet entrepreneurial', en: 'Entrepreneurial project' }
];

/* Chaque projet : identifiants partagés + un bloc fr et un bloc en.
   short = description affichée sur la carte et dans « Contexte ». */
const PROJECTS = [
  {
    type: 'internship', d: ['sales', 'marketing', 'communication', 'luxury'],
    fr: {
      n: 'Woodin & Vlisco Group', k: 'Mode & retail',
      short: 'Assistante marketing et animation commerciale chez Woodin & Vlisco Group, à Lomé, de juillet à août 2026.',
      tags: ['Conseil client', 'Animation commerciale', 'Lancement de collection', 'Retail mode'],
      mis: 'Présenter les collections, conseiller environ 80 à 100 clients par jour et transmettre leurs retours sur les produits et les prix. Analyser les tendances et les pistes de partenariats avec des influenceurs. Contribuer à la coordination des lancements et à la logistique promotionnelle.',
      con: 'Briefs de communication promotionnelle et calendriers éditoriaux pour les nouvelles collections. Participation au shooting de la collection de prêt-à-porter en tant qu’égérie.',
      comp: 'Conseil client, animation commerciale, analyse de marché et coordination événementielle',
      ana: 'Les échanges en boutique m’ont permis de recueillir des retours sur les collections et les prix, puis de les transmettre à l’équipe marketing.'
    },
    en: {
      n: 'Woodin & Vlisco Group', k: 'Fashion & retail',
      short: 'Marketing and sales activation assistant at Woodin & Vlisco Group in Lomé, from July to August 2026.',
      tags: ['Customer advice', 'Sales activation', 'Collection launch', 'Fashion retail'],
      mis: 'Presenting collections, advising around 80 to 100 customers a day and passing on their feedback on products and prices. Analysing trends and influencer partnership opportunities. Helping coordinate launches and promotional logistics.',
      con: 'Promotional communication briefs and editorial calendars for new collections. Took part in the ready-to-wear collection shoot as a brand face.',
      comp: 'Customer advice, sales activation, market analysis and event coordination',
      ana: 'Conversations in the store let me gather feedback on collections and prices, then pass it on to the marketing team.'
    }
  },
  {
    type: 'internship', d: ['marketing', 'communication', 'content'],
    tab: [['TikTok', '6 364', '1 116', '56', '—'], ['Facebook', '87', '14', '13', '—'], ['LinkedIn', '—', '29', '21', '—']],
    fr: {
      n: 'DiSolution Marketing', k: 'SNI Shipping & Logistics',
      short: 'Stage de community management chez DiSolution Marketing à Lomé, d’octobre à décembre 2025. Le bilan présenté ici concerne SNI Shipping & Logistics.',
      tags: ['Stratégie social media', 'Calendrier éditorial', 'Scripts EN et sous-titres FR', 'Analyse des KPI'],
      mis: 'Animer les réseaux sociaux de plusieurs clients, créer des contenus visuels et vidéo, et participer à la planification éditoriale et aux idées de campagnes.',
      con: 'Calendrier éditorial, scripts en anglais avec sous-titres français et bilans par plateforme.',
      out: 'TikTok, Facebook, LinkedIn',
      comp: 'Rédaction bilingue, stratégie éditoriale, analyse de performance',
      ana: 'TikTok concentre la majorité des vues et des likes documentés. Les bilans par canal permettent de comparer les formats et les audiences.',
      th: ['Plateforme', 'Vues', 'Likes', 'Abonnés', 'Publications']
    },
    en: {
      n: 'DiSolution Marketing', k: 'SNI Shipping & Logistics',
      short: 'Community management internship at DiSolution Marketing in Lomé, from October to December 2025. The review shown here covers SNI Shipping & Logistics.',
      tags: ['Social media strategy', 'Editorial calendar', 'EN scripts and FR subtitles', 'KPI analysis'],
      mis: 'Running social media for several clients, creating visual and video content, and contributing to editorial planning and campaign ideas.',
      con: 'Editorial calendar, English scripts with French subtitles and reports by platform.',
      out: 'TikTok, Facebook, LinkedIn',
      comp: 'Bilingual writing, editorial strategy, performance analysis',
      ana: 'TikTok accounts for most of the documented views and likes. The per-channel reports make it possible to compare formats and audiences.',
      th: ['Platform', 'Views', 'Likes', 'Followers', 'Posts']
    }
  },
  {
    type: 'entre', d: ['marketing', 'communication', 'content', 'sales'],
    fr: {
      n: 'From There', k: 'Mode & entrepreneuriat',
      short: 'Projet personnel de marque de prêt-à-porter lancé en 2024 à Lomé.',
      tags: ['Positionnement de marque', 'Étude de marché', 'Identité visuelle', 'Politique de prix'],
      mis: 'Étudier le marché, définir le positionnement, établir les prix et gérer la relation client. Sélectionner les fournisseurs et les matières, suivre le budget et gérer les stocks.',
      con: 'Identité visuelle et stratégie d’engagement sur les réseaux sociaux.',
      comp: 'Positionnement de marque, étude de marché, identité visuelle, commerce et gestion opérationnelle',
      ana: 'Le projet m’a amenée à relier les choix créatifs et commerciaux aux coûts, aux prix et à la gestion des stocks.'
    },
    en: {
      n: 'From There', k: 'Fashion & entrepreneurship',
      short: 'Personal ready-to-wear brand project launched in 2024 in Lomé.',
      tags: ['Brand positioning', 'Market research', 'Visual identity', 'Pricing policy'],
      mis: 'Researching the market, defining the positioning, setting prices and managing customer relations. Selecting suppliers and materials, tracking the budget and managing stock.',
      con: 'Visual identity and social media engagement strategy.',
      comp: 'Brand positioning, market research, visual identity, sales and operations management',
      ana: 'The project taught me to link creative and commercial choices to costs, prices and stock management.'
    }
  },
  {
    type: 'creative', d: ['communication', 'content', 'luxury'],
    fr: {
      n: 'Villa Médicis', k: 'Vidéo & immobilier',
      short: 'Projet vidéo pour Togolux Properties dans le cadre du stage chez DiSolution Marketing.',
      tags: ['Storytelling vidéo', 'Rédaction en anglais', 'Immobilier premium'],
      mis: 'Valoriser un bien immobilier premium auprès d’un public expatrié.',
      con: 'Vidéo de présentation, caption en anglais et vlog de tournage.',
      comp: 'Rédaction en anglais, création vidéo, ciblage éditorial'
    },
    en: {
      n: 'Villa Médicis', k: 'Video & real estate',
      short: 'Video project for Togolux Properties as part of the internship at DiSolution Marketing.',
      tags: ['Video storytelling', 'Writing in English', 'Premium real estate'],
      mis: 'Showcasing a premium property to an expatriate audience.',
      con: 'Presentation video, English caption and behind-the-scenes shooting vlog.',
      comp: 'Writing in English, video creation, editorial targeting'
    }
  },
  {
    type: 'ugc', d: ['content', 'marketing'],
    fr: {
      n: 'Helfri', k: 'UGC · Helfri',
      short: 'Mission UGC autour de jus naturels.',
      tags: ['UGC', 'Mise en scène produit'],
      mis: 'Mettre le produit en scène dans un format pensé pour les réseaux sociaux.',
      comp: 'Création de contenu, présentation produit'
    },
    en: {
      n: 'Helfri', k: 'UGC · Helfri',
      short: 'UGC assignment around natural juices.',
      tags: ['UGC', 'Product staging'],
      mis: 'Showcasing the product in a format designed for social media.',
      comp: 'Content creation, product presentation'
    }
  },
  {
    type: 'ugc', d: ['communication', 'content'],
    fr: {
      n: 'Parchemex', k: 'UGC · Parchemex',
      short: 'Contenu UGC autour d’un service d’archivage numérique.',
      tags: ['UGC', 'Démonstration produit'],
      mis: 'Tester le service et construire un récit autour de son usage.',
      comp: 'Storytelling, démonstration produit'
    },
    en: {
      n: 'Parchemex', k: 'UGC · Parchemex',
      short: 'UGC content around a digital archiving service.',
      tags: ['UGC', 'Product demonstration'],
      mis: 'Testing the service and building a story around how it is used.',
      comp: 'Storytelling, product demonstration'
    }
  },
  {
    type: 'school', d: ['communication', 'luxury'],
    fr: {
      n: 'Grand oral · La diversité chez Vogue', k: 'Mode & communication',
      short: 'Grand oral LLCER/SES sur la représentation de la diversité chez Vogue.',
      tags: ['Communication de marque', 'Représentation', 'Analyse critique'],
      mis: 'Analyser les stratégies de communication des marques et leurs effets en matière de représentation.',
      con: 'Argumentation et soutenance orale, notée 17/20.',
      comp: 'Analyse critique, argumentation et présentation orale'
    },
    en: {
      n: 'Grand oral · Diversity at Vogue', k: 'Fashion & communication',
      short: 'LLCER/SES oral exam on the representation of diversity at Vogue.',
      tags: ['Brand communication', 'Representation', 'Critical analysis'],
      mis: 'Analysing brands’ communication strategies and their effects on representation.',
      con: 'Argumentation and oral defence, graded 17/20.',
      comp: 'Critical analysis, argumentation and public speaking'
    }
  },
  {
    type: 'school', d: ['marketing', 'communication'],
    fr: {
      n: 'Somnia+', k: 'Innovation & sommeil',
      short: 'Projet d’innovation autour d’un concept de lit connecté pensé pour le sommeil des jeunes.',
      tags: ['Innovation produit', 'Pitch', 'Marketing de l’innovation'],
      mis: 'Formaliser le concept et préparer sa présentation.',
      con: 'Rapport, affiche, support de présentation et pitch.',
      comp: 'Développement de concept, synthèse, présentation orale',
      ana: 'Le projet m’a amenée à relier les fonctionnalités du concept aux besoins du public visé.'
    },
    en: {
      n: 'Somnia+', k: 'Innovation & sleep',
      short: 'Innovation project around a connected bed concept designed for young people’s sleep.',
      tags: ['Product innovation', 'Pitch', 'Innovation marketing'],
      mis: 'Formalising the concept and preparing its presentation.',
      con: 'Report, poster, presentation deck and pitch.',
      comp: 'Concept development, synthesis, public speaking',
      ana: 'The project taught me to link the concept’s features to the needs of the target audience.'
    }
  },
  {
    type: 'event', d: ['communication', 'content'],
    fr: {
      n: 'Chasse aux œufs du BDI', k: 'Événementiel',
      short: 'Événement étudiant de Pâques à l’ESC Amiens.',
      tags: ['Communication événementielle', 'Création graphique'],
      mis: 'Contribuer à l’organisation et à la communication de l’événement.',
      con: 'Affiche de l’événement.',
      out: 'Canva',
      comp: 'Communication événementielle, création graphique, travail en équipe'
    },
    en: {
      n: 'BDI Easter egg hunt', k: 'Events',
      short: 'Student Easter event at ESC Amiens.',
      tags: ['Event communication', 'Graphic design'],
      mis: 'Helping organise and promote the event.',
      con: 'Event poster.',
      out: 'Canva',
      comp: 'Event communication, graphic design, teamwork'
    }
  }
];

/* ==========================================================
   3) LOGIQUE : thème, langue, filtres, fiches, apparition au défilement
   ========================================================== */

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
