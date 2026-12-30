/* ============================================================
   صفحة الدعوة — بترسم مصفوفة الأقسام (sections) بالقالب والثيم
   نفس الرسم للوضع السريع والاستوديو.
   ============================================================ */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search);
  var isPreview = params.get('preview') === '1';
  var invitation = null;
  var template = null;
  var timer = null;
  var opened = false;
  var sectionsWired = false;

  var TYPE_TEXT = {
    wedding:     { ar: 'دعوة زفاف',  en: 'Wedding invitation', tagAr: 'يتشرفان بدعوتكم لحضور حفل زفافهما', tagEn: 'request the pleasure of your company at their wedding celebration' },
    engagement:  { ar: 'دعوة خطوبة', en: 'Engagement',         tagAr: 'يتشرفان بدعوتكم لحضور حفل خطوبتهما', tagEn: 'request the pleasure of your company at their engagement' },
    birthday:    { ar: 'عيد ميلاد',  en: 'Birthday',           tagAr: 'تعالوا نحتفل سوا', tagEn: 'come and celebrate with us' },
    anniversary: { ar: 'ذكرى جواز',  en: 'Anniversary',        tagAr: 'بنتشرف بدعوتكم للاحتفال بذكرى جوازنا', tagEn: 'please join us to celebrate our anniversary' },
    graduation:  { ar: 'حفل تخرج',   en: 'Graduation',         tagAr: 'بنتشرف بحضوركم في حفل التخرج', tagEn: 'please join us to celebrate the graduation' },
    other:       { ar: 'دعوة',       en: 'Invitation',         tagAr: 'بنتشرف بدعوتكم', tagEn: 'you are invited' }
  };

  var L = function (obj) { return i18n.lang() === 'en' ? obj.en : obj.ar; };
  var typeOf = function (inv) { return TYPE_TEXT[inv.event_type] || TYPE_TEXT.other; };

  function slugFromUrl() {
    var m = location.pathname.match(/\/i\/([^\/?#]+)/);
    if (m) return decodeURIComponent(m[1]);
    return params.get('slug') || '';
  }

  var LEGACY = {
    'classic-romantic': 'ivory-elegance',
    'floral': 'floral-garden',
    'gold-elegance': 'luxury-beige',
    'contemporary-arabic': 'modern-typography'
  };

  function findTemplate(id) {
    var list = window.FH_TEMPLATES || [];
    var found = list.filter(function (t) { return t.id === id; })[0];
    if (found) return found;
    var alias = LEGACY[id];
    if (alias) found = list.filter(function (t) { return t.id === alias; })[0];
    return found || list[0];
  }

  /* ---------- الثيم ---------- */
  function typographyFor(inv) {
    var saved = inv && inv.theme && inv.theme.typography;
    if (saved && saved.names) return saved;
    var tpl = findTemplate(inv && inv.template_id);
    // القالب ممكن يحدد خطوطه بنفسه (زي القالب البريميوم)
    if (tpl && tpl.typography && tpl.typography.names) {
      return Object.assign(FH_FONTS.defaultTypography((tpl && tpl.pairing) || 'luxury'), tpl.typography);
    }
    return FH_FONTS.defaultTypography((tpl && tpl.pairing) || 'luxury');
  }

  function applyTypography(inv) {
    var typo = typographyFor(inv);
    // معاينة سريعة بخط معيّن: ?ar=<id>&en=<id> (بتُستخدم من لوحة الخطوط للمعاينة)
    var arId = params.get('ar'), enId = params.get('en');
    if ((arId || enId) && window.FH_FONTS) {
      typo = JSON.parse(JSON.stringify(typo));
      ['names', 'headings'].forEach(function (slot) {
        if (!typo[slot]) return;
        if (arId && FH_FONTS.byId(arId)) typo[slot].font = arId;
        if (enId && FH_FONTS.byId(enId)) typo[slot].latinFont = enId;
      });
      if (arId && FH_FONTS.byId(arId) && typo.body) typo.body.font = arId;
      typo.pairing = 'custom';
    }
    var fams = FH_FONTS.usedFamilies(typo);
    var faces = $('fontFaces');
    if (faces) faces.textContent = FH_FONTS.facesFor(fams);
    var vars = $('typoVars');
    if (vars) vars.textContent = FH_FONTS.cssVars(typo);
    document.body.setAttribute('data-pairing', typo.pairing || 'custom');
  }

  function applyTheme(inv) {
    template = findTemplate(inv.template_id);
    var theme = Object.assign({}, template.theme || {}, inv.theme || {});
    $('templateCss').textContent = template.css || '';
    document.body.setAttribute('data-template', template.id);
    document.body.setAttribute('data-layout', template.layout || 'centered');

    var vars = [
      '--bg:' + theme.bg, '--bg-2:' + theme.bg2, '--ink:' + theme.ink, '--muted:' + theme.muted,
      '--accent:' + theme.accent, '--accent-2:' + (theme.accent2 || theme.accent), '--line:' + theme.line,
      '--card:' + theme.card, '--radius:' + theme.radius,
      '--display:' + theme.display, '--body:' + theme.body
    ].join(';');
    $('themeOverride').textContent = '.inv-page{' + vars + '}';

    var dark = /^#(0|1|2|3)/.test(String(theme.bg || '#fff'));
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', theme.bg || '#faf6ee');
    document.body.classList.toggle('dark-theme', dark);
    document.body.className += ' anim-' + (theme.anim || 'fade');
  }

  /* ---------- بناء الأقسام ---------- */
  function sectionEl(tag, cls) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    return el;
  }

  function renderSections(inv) {
    var root = $('inv');
    root.innerHTML = '';
    var sections = (inv.sections && inv.sections.length) ? inv.sections : FH_SECTIONS.defaultSections();
    var type = typeOf(inv);
    var isEn = i18n.lang() === 'en';

    sections.forEach(function (sec) {
      if (sec.hidden) return;
      var node = buildSection(sec, inv, type, isEn);
      if (node) {
        node.setAttribute('data-section', sec.type);
        node.setAttribute('data-anim', (template.theme || {}).anim || 'fade');
        root.appendChild(node);
      }
    });
  }

  function buildSection(sec, inv, type, isEn) {
    var p = sec.props || {};
    switch (sec.type) {
      case 'hero': return heroSection(inv, type, isEn, p);
      case 'countdown': return countdownSection();
      case 'cover': return coverSection(inv);
      case 'details': return detailsSection(inv, p, isEn);
      case 'gallery': return gallerySection(inv, p);
      case 'video': return videoSection(inv, p);
      case 'message': return messageSection(inv, p);
      case 'calendar': return calendarSection(inv, p);
      case 'closing': return closingSection(p);
      default: return null;
    }
  }

  function headingNode(text, fallback) {
    var h = document.createElement('h2');
    h.textContent = text || fallback;
    return h;
  }

  function heroSection(inv, type, isEn, props) {
    var sec = sectionEl('section', 'hero');
    var kicker = sectionEl('div', 'kicker');
    kicker.textContent = L(type);
    sec.appendChild(kicker);

    var names = sectionEl('h1', 'names');
    var n1 = document.createElement('span'); n1.textContent = inv.name1 || '';
    names.appendChild(n1);
    if (inv.name2) {
      var em = document.createElement('em');
      em.textContent = isEn ? 'and' : 'و';
      names.appendChild(em);
      var n2 = document.createElement('span'); n2.textContent = inv.name2;
      names.appendChild(n2);
    }
    sec.appendChild(names);

    if (props.showTagline !== false) {
      var tag = sectionEl('p', 'tagline');
      tag.textContent = inv.tagline || (isEn ? type.tagEn : type.tagAr);
      sec.appendChild(tag);
    }

    sec.appendChild(sectionEl('div', 'rule')).appendChild(document.createElement('span'));

    var when = sectionEl('div', 'when');
    var d = sectionEl('div', 'when-date');
    d.textContent = isEn ? FH.fmtDateEn(inv.starts_at, inv.timezone) : FH.fmtDateAr(inv.starts_at, inv.timezone);
    var t = sectionEl('div', 'when-time');
    t.textContent = (isEn ? FH.fmtTimeEn(inv.starts_at, inv.timezone) : FH.fmtTimeAr(inv.starts_at, inv.timezone)) + ' · ' + FH.cityName(inv.timezone, isEn);
    when.appendChild(d); when.appendChild(t);
    sec.appendChild(when);
    return sec;
  }

  function countdownSection() {
    var sec = sectionEl('section', 'countdown');
    [['cdD', 'invite.days'], ['cdH', 'invite.hours'], ['cdM', 'invite.minutes'], ['cdS', 'invite.seconds']].forEach(function (pair) {
      var cd = sectionEl('div', 'cd');
      var b = document.createElement('b'); b.id = pair[0]; b.textContent = '—';
      var s = document.createElement('span'); s.setAttribute('data-i18n', pair[1]);
      cd.appendChild(b); cd.appendChild(s);
      sec.appendChild(cd);
    });
    var cel = sectionEl('section', 'celebrate');
    cel.id = 'celebrate';
    cel.hidden = true;
    cel.setAttribute('data-i18n', 'invite.celebrated');
    var frag = document.createDocumentFragment();
    frag.appendChild(sec); frag.appendChild(cel);
    var wrap = sectionEl('div', 'countdown-wrap');
    wrap.appendChild(frag);
    return wrap;
  }

  function coverSection(inv) {
    if (!inv.cover_url) return null;
    var sec = sectionEl('figure', 'cover');
    var frame = sectionEl('div', 'frame');
    var img = document.createElement('img');
    img.src = inv.cover_url; img.alt = '';
    frame.appendChild(img);
    sec.appendChild(frame);
    return sec;
  }

  function detailsSection(inv, props, isEn) {
    if (!inv.venue && !inv.address) return null;
    var sec = sectionEl('section', 'details');
    sec.appendChild(headingNode(props.heading, i18n.t('invite.place')));
    var v = sectionEl('div', 'venue'); v.textContent = inv.venue || '';
    var a = sectionEl('div', 'addr'); a.textContent = inv.address || '';
    sec.appendChild(v); sec.appendChild(a);

    var acts = sectionEl('div', 'actions');
    var map = document.createElement('a');
    map.className = 'btn'; map.target = '_blank'; map.rel = 'noopener';
    map.href = inv.map_url || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([inv.venue, inv.address].filter(Boolean).join(' - ')));
    map.textContent = i18n.t('invite.map');
    acts.appendChild(map);
    sec.appendChild(acts);
    return sec;
  }

  function gallerySection(inv, props) {
    var items = (inv.media && inv.media.length)
      ? inv.media.slice().sort(function (a, b) { return (a.position || 0) - (b.position || 0); })
      : (inv.photos || []).filter(Boolean).map(function (u) { return { url: u, kind: 'photo' }; });
    if (!items.length) return null;
    var sec = sectionEl('section', 'gallery');
    var hasVideo = items.some(function (x) { return x.kind === 'video'; });
    sec.appendChild(headingNode(props.heading, i18n.t(hasVideo ? 'invite.galleryMedia' : 'invite.gallery')));
    var grid = sectionEl('div', 'gal-grid');
    items.forEach(function (item) {
      if (!item.url) return;
      var fig = document.createElement('figure');
      if (item.kind === 'video') {
        fig.className = 'is-video';
        var v = document.createElement('video');
        v.src = item.url; v.controls = true; v.playsInline = true; v.preload = 'metadata';
        fig.appendChild(v);
      } else {
        var img = document.createElement('img');
        img.src = item.url; img.loading = 'lazy'; img.alt = '';
        fig.appendChild(img);
        fig.onclick = function () { openLightbox(item.url); };
      }
      grid.appendChild(fig);
    });
    sec.appendChild(grid);
    return sec;
  }

  function videoSection(inv, props) {
    if (!inv.video_url) return null;
    var sec = sectionEl('section', 'video');
    sec.appendChild(headingNode(props.heading, i18n.t('invite.video')));
    var v = document.createElement('video');
    v.src = inv.video_url; v.controls = true; v.playsInline = true; v.preload = 'metadata';
    sec.appendChild(v);
    return sec;
  }

  function messageSection(inv, props) {
    if (!inv.message) return null;
    var sec = sectionEl('section', 'message');
    sec.appendChild(headingNode(props.heading, i18n.t('invite.message')));
    var p = document.createElement('p');
    p.textContent = inv.message;
    sec.appendChild(p);
    return sec;
  }

  function calendarSection(inv, props) {
    var sec = sectionEl('section', 'calendar');
    sec.appendChild(headingNode(props.heading, i18n.t('invite.calendar.heading')));

    var note = sectionEl('p', 'cal-note');
    note.textContent = i18n.t('invite.calendar.note');
    sec.appendChild(note);

    var acts = sectionEl('div', 'cal-actions');

    var ics = document.createElement('button');
    ics.type = 'button';
    ics.className = 'btn solid';
    ics.innerHTML = '<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-inline-end:6px"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/></svg>' + i18n.t('invite.calendar.ics');
    ics.onclick = function () { FH_CAL.downloadIcs(inv, i18n.lang()); };
    acts.appendChild(ics);

    if (props.showGoogle !== false) {
      var g = document.createElement('a');
      g.className = 'btn';
      g.target = '_blank';
      g.rel = 'noopener';
      g.href = FH_CAL.googleUrl(inv, i18n.lang());
      g.innerHTML = '<span aria-hidden="true">＋</span> ' + i18n.t('invite.calendar.google');
      acts.appendChild(g);
    }
    sec.appendChild(acts);

    var when = sectionEl('div', 'cal-when');
    var isEn = i18n.lang() === 'en';
    when.textContent = (isEn ? FH.fmtDateEn(inv.starts_at, inv.timezone) : FH.fmtDateAr(inv.starts_at, inv.timezone)) +
      ' · ' + (isEn ? FH.fmtTimeEn(inv.starts_at, inv.timezone) : FH.fmtTimeAr(inv.starts_at, inv.timezone));
    sec.appendChild(when);
    return sec;
  }

  function closingSection(props) {
    var sec = sectionEl('footer', 'closing');
    var line = sectionEl('div', 'closing-line');
    line.textContent = props.text || i18n.t('invite.closing');
    var mono = sectionEl('div', 'mono');
    mono.textContent = 'فرحتي';
    sec.appendChild(line);

    // سطر التواصل — نفس اللينكات اللي في فوتر الموقع
    var social = sectionEl('div', 'inv-social');
    var ig = document.createElement('a');
    ig.href = 'https://www.instagram.com/farhati.invitation';
    ig.target = '_blank'; ig.rel = 'noopener';
    ig.className = 'inv-soc';
    ig.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg><span>' + i18n.t('invite.follow') + '</span>';
    var wa = document.createElement('a');
    wa.href = 'https://wa.me/201022390517';
    wa.target = '_blank'; wa.rel = 'noopener';
    wa.className = 'inv-soc';
    wa.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.4.2-.6.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9 1-.9 2.2 0 1.3.9 2.5 1 2.7.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.3-.6-.4Z"/></svg><span dir="ltr">0102 239 0517</span>';
    social.appendChild(ig); social.appendChild(wa);
    sec.appendChild(social);
    sec.appendChild(mono);
    return sec;
  }

  /* ---------- زخارف القالب البريميوم ---------- */
  function premiumDecor(inv) {
    var hero = document.querySelector('.hero');
    if (!hero || hero.getAttribute('data-decor')) return;
    hero.setAttribute('data-decor', '1');

    if (inv.cover_url) document.body.style.setProperty('--cover', 'url("' + inv.cover_url + '")');

    // دبلتين متشابكتين
    var rings = document.createElement('div');
    rings.className = 'pr-rings';
    rings.innerHTML = '<svg viewBox="0 0 120 60" width="74" height="37" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">' +
      '<circle cx="45" cy="30" r="21"/><circle cx="75" cy="30" r="21"/></svg>';
    hero.insertBefore(rings, hero.firstChild);

    // زخرفة نباتية خطية أعلى اليمين
    var leaf = document.createElement('div');
    leaf.className = 'pr-leaf';
    leaf.innerHTML = '<svg viewBox="0 0 120 150" width="86" height="108" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">' +
      '<path d="M8 148C34 118 58 92 96 66"/><path d="M40 116c-14-6-20-18-16-30 14 2 22 12 24 26"/>' +
      '<path d="M62 96c-4-16 2-28 14-34 6 14 2 26-10 36"/><path d="M84 74c-2-16 6-26 20-30 2 14-6 25-18 31"/>' +
      '<circle cx="100" cy="24" r="7"/><circle cx="112" cy="40" r="4"/></svg>';
    hero.appendChild(leaf);

    // ورق بيتساقط
    var petals = document.createElement('div');
    petals.className = 'pr-petals';
    for (var i = 0; i < 12; i++) {
      var p = document.createElement('i');
      p.style.setProperty('--x', (6 + Math.random() * 88).toFixed(1) + '%');
      p.style.setProperty('--d', (15 + Math.random() * 8).toFixed(1) + 's');
      p.style.setProperty('--dl', (-Math.random() * 18).toFixed(1) + 's');
      p.style.setProperty('--s', (5 + Math.random() * 5).toFixed(1) + 'px');
      petals.appendChild(p);
    }
    hero.appendChild(petals);

    // زر «استكشف تفاصيل الدعوة» — بينزل لقسم العد التنازلي
    var cta = document.createElement('button');
    cta.type = 'button';
    cta.className = 'pr-cta';
    cta.innerHTML = '<span>' + i18n.t('invite.explore') + '</span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    cta.onclick = function () {
      var target = document.querySelector('.countdown') || document.querySelector('[data-section="details"]');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    hero.appendChild(cta);
  }

  function openLightbox(url) {
    $('lightboxImg').src = url;
    $('lightbox').hidden = false;
  }
  $('lightbox').addEventListener('click', function () { $('lightbox').hidden = true; });

  /* ---------- عدّاد ---------- */
  function startCountdown(iso) {
    var target = FH.toDate(iso);
    var cel = $('celebrate');
    if (timer) clearInterval(timer);
    if (!target) return;

    function tick() {
      var cd = document.querySelector('.countdown');
      if (!cd) return;
      var diff = target.getTime() - Date.now();
      if (diff <= 0) {
        cd.hidden = true;
        if (cel) cel.hidden = false;
        clearInterval(timer);
        return;
      }
      /* كل مرة بنحسب من الساعة الحقيقية، فلو التاب كان نايم الأرقام بتتصلح لوحدها */
      var total = Math.max(0, Math.floor(diff / 1000));
      var d = Math.floor(total / 86400);
      var h = Math.floor((total % 86400) / 3600);
      var m = Math.floor((total % 3600) / 60);
      var s = total % 60;
      var set = function (id, val) { var el = $(id); if (el) el.textContent = val; };
      set('cdD', String(d));
      set('cdH', FH.pad2(h));
      set('cdM', FH.pad2(m));
      set('cdS', FH.pad2(s));
    }
    tick();
    timer = setInterval(tick, 1000);
  }

  /* ---------- حركة الظهور ---------- */
  function observeSections() {
    var nodes = [].slice.call(document.querySelectorAll('[data-section]'));
    if (sectionsWired) { checkSections(); return; }
    sectionsWired = true;

    function checkSections() {
      var vh = window.innerHeight || 800;
      nodes = [].slice.call(document.querySelectorAll('[data-section]'));
      nodes.forEach(function (n) {
        if (n.classList.contains('in')) return;
        var r = n.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > -60) n.classList.add('in');
      });
    }
    var queued = false;
    function onScroll() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; checkSections(); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    checkSections();
    [60, 300, 900, 1600].forEach(function (t) { setTimeout(checkSections, t); });
    window.fhCheckSections = checkSections;
  }

  /* ---------- الفتح ---------- */
  function openInvitation() {
    if (opened) return;
    opened = true;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    $('openScreen').classList.add('gone');
    document.body.classList.remove('locked');
    $('inv').hidden = false;
    requestAnimationFrame(function () { $('inv').classList.add('ready'); });
    setTimeout(function () { if (window.fhCheckSections) window.fhCheckSections(); }, 80);
    setTimeout(function () { $('openScreen').style.display = 'none'; }, reduce ? 0 : 800);
    if (!$('musicBtn').hidden) startMusic();
  }
  $('openBtn').addEventListener('click', openInvitation);

  function startMusic() {
    var audio = $('audio');
    if (!audio.src) return;
    audio.play().then(function () {
      $('musicBtn').classList.add('playing');
      $('musicBtn').textContent = '❚❚';
    }).catch(function () {});
  }
  $('musicBtn').addEventListener('click', function () {
    var audio = $('audio');
    if (audio.paused) startMusic();
    else { audio.pause(); $('musicBtn').classList.remove('playing'); $('musicBtn').textContent = '♪'; }
  });

  /* ---------- رسم كامل ---------- */

  /* ---------- التفاصيل المتحركة (تلج/نجوم/لمعة) ---------- */
  function startAmbient(inv) {
    if (!window.FH_AMBIENT) return;
    var fx = (inv && inv.theme && inv.theme.fx) || (template && template.theme && template.theme.fx) || null;
    var host = document.querySelector('.hero');
    if (!fx || fx.effect === 'none' || !host) { FH_AMBIENT.stop(); return; }
    FH_AMBIENT.start(host, { effect: fx.effect, intensity: fx.intensity });
  }

  function render(inv) {
    invitation = inv;
    applyTheme(inv);
    applyTypography(inv);
    renderSections(inv);
    i18n.apply(document);

    var isEn = i18n.lang() === 'en';
    var type = typeOf(inv);
    $('openKicker').textContent = L(type);
    $('openNames').textContent = inv.name2 ? (inv.name1 + ' ' + (isEn ? '&' : 'و') + ' ' + inv.name2) : inv.name1;
    document.title = (inv.name2 ? inv.name1 + ' و' + inv.name2 : inv.name1) + ' · فرحتي';

    if (inv.music_enabled && inv.music_url) {
      $('audio').src = inv.music_url;
      $('musicBtn').hidden = false;
    } else {
      $('musicBtn').hidden = true;
    }

    startCountdown(inv.starts_at);
    startAmbient(inv);
    if (document.body.getAttribute('data-layout') === 'premium') {
      premiumDecor(inv);
      var calSec = document.querySelector('.calendar');
      if (calSec) calSec.hidden = true;           /* المشاركة بتبقى في بلوك بريميوم مخصص */
      var coverSec = document.querySelector('.cover');
      if (coverSec) coverSec.hidden = true;       /* الغلاف والصورة اتحادّوا في الهيرو */
      var galSec = document.querySelector('.gallery');
      if (galSec) galSec.hidden = true;           /* البريميوم له غاليري ٢×٢ خاص */
      if (window.FH_PREMIUM) FH_PREMIUM.enhance(inv);
    }
    observeSections();
    if (document.body.classList.contains('thumb-mode')) {
      [].forEach.call(document.querySelectorAll('[data-section]'), function (n) { n.classList.add('in'); });
    }
    document.documentElement.lang = i18n.lang();
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
  }

  function unavailable() {
    $('openScreen').classList.add('gone');
    $('openScreen').style.display = 'none';
    $('inv').hidden = true;
    $('unavailable').hidden = false;
    document.title = i18n.t('invite.notfound.title');
    document.body.classList.remove('locked');
  }

  /* ---------- اللغة ---------- */
  document.addEventListener('fh:lang', function () {
    if (!invitation) return;
    render(invitation);
    if (opened) { $('inv').hidden = false; $('inv').classList.add('ready'); $('openScreen').style.display = 'none'; }
  });

  function addLangToggle() {
    if (isPreview) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'langToggle';
    btn.textContent = i18n.lang() === 'ar' ? 'EN' : 'ع';
    btn.style.cssText = 'position:fixed;inset-inline-end:14px;top:14px;z-index:50;width:38px;height:38px;border-radius:50%;border:1px solid rgba(128,128,128,.35);background:rgba(255,255,255,.62);backdrop-filter:blur(6px);font-size:12px;color:#333;';
    btn.onclick = function () {
      i18n.setLang(i18n.lang() === 'ar' ? 'en' : 'ar');
      btn.textContent = i18n.lang() === 'ar' ? 'EN' : 'ع';
    };
    document.body.appendChild(btn);
  }

  /* ---------- تشغيل ---------- */
  function boot() {
    i18n.init();
    if (params.get('thumb') === '1') document.body.classList.add('thumb-mode');
    addLangToggle();

    if (isPreview && !params.get('template') && !params.get('id')) {
      document.body.classList.remove('locked');
      $('openScreen').style.display = 'none';
      $('inv').hidden = false;
      $('inv').classList.add('ready');
      opened = true;
      window.addEventListener('message', function (e) {
        if (e.data && e.data.type === 'fh:preview' && e.data.invitation) {
          render(e.data.invitation);
          $('openScreen').style.display = 'none';
          $('inv').hidden = false;
          $('inv').classList.add('ready');
        }
      });
      window.parent.postMessage({ type: 'fh:preview-ready' }, '*');
      return;
    }

    var demoId = params.get('template');
    if (demoId) {
      var t = findTemplate(demoId);
      var demo = Object.assign({
        id: 'demo', template_id: t.id, photos: [], cover_url: '', video_url: '', music_url: '',
        music_enabled: false, timezone: 'Africa/Cairo', sections: FH_SECTIONS.defaultSections()
      }, t.demo || {});
      render(demo);
      if (isPreview) {
        document.body.classList.remove('locked');
        $('openScreen').style.display = 'none';
        $('inv').hidden = false;
        $('inv').classList.add('ready');
        opened = true;
      }
      return;
    }

    if (isPreview && params.get('id')) {
      api.invitations.get(params.get('id')).then(function (inv) {
        if (!inv) return unavailable();
        render(inv);
        document.body.classList.remove('locked');
        $('openScreen').style.display = 'none';
        $('inv').hidden = false;
        $('inv').classList.add('ready');
        opened = true;
      }).catch(unavailable);
      return;
    }

    var slug = slugFromUrl();
    if (!slug) return unavailable();
    api.invitations.getBySlug(slug).then(function (inv) {
      if (!inv || inv.published === false) return unavailable();
      render(inv);
    }).catch(unavailable);
  }

  boot();
})();
