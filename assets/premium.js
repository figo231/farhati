/* ============================================================
   فرحتي — طبقة القالب «بريميوم»
   بتبني الأجزاء اللي مش موجودة في الريندر العام:
   شريط علوي ثابت، شهادة الدعوة، صورة المكان، المشاركة + QR،
   شريط سفلي ثابت. كل حاجة من بيانات الدعوة الحقيقية.
   ============================================================ */
(function () {
  'use strict';

  function isEn() { try { return i18n.lang() === 'en'; } catch (e) { return false; } }
  function pick(ar, en) { return isEn() ? en : ar; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function namesLine(inv) {
    if (!inv.name2) return inv.name1 || '';
    return inv.name1 + ' ' + (isEn() ? '&' : 'و') + ' ' + inv.name2;
  }

  function latinNames(inv) {
    var th = inv.theme || {};
    return { a: inv.name1_en || th.latin1 || '', b: inv.name2_en || th.latin2 || '' };
  }

  function fmtDate(iso) {
    var d = window.FH && FH.toDate ? FH.toDate(iso) : new Date(iso);
    if (!d || isNaN(d.getTime())) return '';
    try {
      return d.toLocaleDateString(isEn() ? 'en-GB' : 'ar-EG', {
        day: 'numeric', month: 'long', year: 'numeric'
      });
    } catch (e) { return d.toDateString(); }
  }

  function fmtTime(iso) {
    var d = window.FH && FH.toDate ? FH.toDate(iso) : new Date(iso);
    if (!d || isNaN(d.getTime())) return '';
    try {
      return d.toLocaleTimeString(isEn() ? 'en-GB' : 'ar-EG', { hour: 'numeric', minute: '2-digit' });
    } catch (e) { return ''; }
  }


  /* ---------- زخارف: فروع نباتية + فواصل ذهبية ---------- */
  var BRANCH_SVG = '<svg viewBox="0 0 140 190" width="96" height="130" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">' +
    '<path d="M12 186C40 150 66 118 108 84"/><path d="M46 150c-16-8-22-22-17-36 16 3 25 15 27 32"/>' +
    '<path d="M70 124c-5-18 3-32 16-38 6 16 1 29-12 41"/><path d="M94 98c-3-18 7-30 22-34 2 16-7 28-20 35"/>' +
    '<circle cx="114" cy="34" r="8"/><circle cx="128" cy="54" r="4.5"/><circle cx="100" cy="20" r="3.5"/></svg>';

  /* فاصل زخرفي: عقدة + غصنين — شبكة 60×24 */
  var KNOT_SVG = '<svg viewBox="0 0 60 24" width="60" height="24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">' +
    '<path d="M2 12h14M44 12h14"/><path d="M16 12c4-6 9-6 14 0 5 6 10 6 14 0"/>' +
    '<path d="M16 12c4 6 9 6 14 0 5-6 10-6 14 0"/><circle cx="30" cy="12" r="1.8" fill="currentColor" stroke="none"/></svg>';

  var CORNER_SVG = '<svg viewBox="0 0 48 48" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">' +
    '<path d="M1 16V1h15"/><path d="M5 22V5h17" opacity=".55"/><circle cx="9" cy="9" r="1.4" fill="currentColor" stroke="none"/></svg>';

  function addCorners(host, cls) {
    if (!host || host.querySelector('.pr-corner')) return;
    ['tl', 'tr', 'bl', 'br'].forEach(function (pos) {
      var c = el('div', 'pr-corner ' + pos + (cls ? ' ' + cls : ''));
      c.innerHTML = CORNER_SVG;
      host.appendChild(c);
    });
  }

  function addGrain(hero) {
    if (!hero || hero.querySelector('.pr-grain')) return;
    hero.appendChild(el('div', 'pr-grain'));
  }

  function addBranches(hero) {
    if (hero.querySelector('.pr-branch')) return;
    ['tl', 'br'].forEach(function (pos) {
      var b = el('div', 'pr-branch ' + pos);
      b.innerHTML = BRANCH_SVG;
      hero.appendChild(b);
    });
  }

  function addCoverOrnament(hero, inv) {
    if (inv.cover_url || hero.querySelector('.pr-cover-orn')) return;
    var orn = el('div', 'pr-cover-orn');
    orn.innerHTML = '<svg viewBox="0 0 400 400" width="86%" height="86%" fill="none" stroke="currentColor" stroke-width=".8" aria-hidden="true">' +
      '<circle cx="200" cy="200" r="168"/><circle cx="200" cy="200" r="150" stroke-dasharray="2 6"/>' +
      '<circle cx="200" cy="200" r="96"/><path d="M200 32v56M200 312v56M32 200h56M312 200h56"/>' +
      '<path d="M120 200c26-34 54-52 80-52s54 18 80 52c-26 34-54 52-80 52s-54-18-80-52Z"/>' +
      '<circle cx="200" cy="200" r="16"/></svg>';
    hero.appendChild(orn);
  }

  function divider() {
    var d = el('div', 'pr-divider');
    d.innerHTML = '<span></span>' + KNOT_SVG + '<span></span>';
    return d;
  }

  function addDividers() {
    var targets = ['.pr-cert', '.details', '.pr-share', '.closing'];
    targets.forEach(function (sel) {
      var node = document.querySelector(sel);
      if (!node || !node.parentNode) return;
      if (node.previousElementSibling && node.previousElementSibling.classList.contains('pr-divider')) return;
      node.parentNode.insertBefore(divider(), node);
    });
  }


  /* ---------- تصغير الخط لحد ما الاسم يدخل في سطر واحد ---------- */
  function fitName(elm, maxPx, minPx) {
    if (!elm) return;
    elm.style.whiteSpace = 'nowrap';
    var size = maxPx;
    elm.style.fontSize = size + 'px';
    var guard = 0;
    while (elm.scrollWidth > elm.clientWidth + 1 && size > minPx && guard < 60) {
      size -= 1;
      elm.style.fontSize = size + 'px';
      guard++;
    }
  }

  function fitNames() {
    var mobile = window.innerWidth < 820;
    var heroNames = document.querySelectorAll('.hero .names span');
    var certNames = document.querySelectorAll('.pr-cert-names span');
    [].forEach.call(heroNames, function (n) {
      n.style.fontSize = '';
      if (mobile) fitName(n, 40, 18);
    });
    [].forEach.call(certNames, function (n) {
      n.style.fontSize = '';
      if (mobile) fitName(n, 34, 16);
    });
  }

  /* ---------- ١. الشريط العلوي الثابت ---------- */
  function buildTopbar(inv, keepToggle) {
    var bar = el('div', 'pr-topbar');
    /* الشريط على الموبايل بيعرض الاسم الأول بس، والديسكتوب الأسماء الكاملة */
    var first1 = String(inv.name1 || '').trim().split(/\s+/)[0] || '';
    var first2 = String(inv.name2 || '').trim().split(/\s+/)[0] || '';
    var shortLine = inv.name2 ? (first1 + ' ' + (isEn() ? '&' : 'و') + ' ' + first2) : first1;
    var names = el('span', 'pr-topbar-names');
    names.innerHTML = '<span class="pr-nm-full">' + namesLine(inv) + '</span>' +
                      '<span class="pr-nm-short">' + shortLine + '</span>';
    var save = el('button', 'pr-save');
    save.type = 'button';
    save.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/></svg><span>' +
      pick('احفظ الموعد', 'Save the date') + '</span>';
    save.onclick = function () {
      if (window.FH_CAL) FH_CAL.downloadIcs(inv, isEn() ? 'en' : 'ar');
    };
    bar.appendChild(names);

    var actions = el('div', 'pr-topbar-actions');
    actions.appendChild(save);

    /* شيب اللغة بيتنقل جوّه الشريط — بعيد عن الزرار بمسافة 12px */
    var lang = keepToggle || document.getElementById('langToggle');
    if (lang) {
      lang.style.cssText = 'position:static;inset:auto;margin:0;width:34px;height:34px;border-radius:50%;' +
        'border:1px solid rgba(232,213,181,.5);background:transparent;color:#f0dfbe;' +
        'backdrop-filter:none;font-size:12px;line-height:1;cursor:pointer;flex:0 0 auto';
      actions.appendChild(lang);
    }
    bar.appendChild(actions);
    document.body.appendChild(bar);
    return bar;
  }

  /* ---------- أسماء لاتينية في الغلاف ---------- */
  function addLatinToHero(inv) {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var ln = latinNames(inv);
    if (!ln.a && !ln.b) return;
    var wrap = el('div', 'pr-latin');
    wrap.textContent = ln.a && ln.b ? ln.a + ' & ' + ln.b : (ln.a || ln.b);
    var kicker = hero.querySelector('.kicker');
    if (kicker && kicker.nextSibling) hero.insertBefore(wrap, kicker.nextSibling);
    else hero.insertBefore(wrap, hero.firstChild.nextSibling || null);
    var ar = hero.querySelector('.names');
    if (ar) ar.classList.add('pr-ar-names');
  }

  /* ---------- سطر رومانسي في الغلاف ---------- */
  function addRomantic(inv) {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var tag = hero.querySelector('.tagline');
    var line = inv.tagline || pick('بقلوب مليانة فرح، بنشارككم أجمل يوم في حياتنا',
      'With hearts full of joy, we share the happiest day of our lives');
    if (tag) { tag.textContent = line; return; }
    var p = el('p', 'tagline pr-romantic', line);
    var cta = hero.querySelector('.pr-cta');
    if (cta) hero.insertBefore(p, cta); else hero.appendChild(p);
  }

  /* ---------- سطر صغير تحت العدّاد ---------- */
  function addCountdownNote(inv) {
    var cd = document.querySelector('.countdown');
    if (!cd) return;
    var note = el('p', 'pr-cd-note');
    var d = fmtDate(inv.starts_at);
    note.textContent = pick('باقي على الفرح', 'Counting down to the day') + (d ? ' · ' + d : '');
    cd.parentNode.insertBefore(note, cd.nextSibling);
  }

  /* ---------- ٤. شهادة الدعوة ---------- */
  function buildCertificate(inv) {
    var th = inv.theme || {};
    var sec = el('section', 'pr-cert');
    sec.setAttribute('data-section', 'certificate');
    sec.setAttribute('data-anim', 'fade');

    var card = el('div', 'pr-cert-card');
    var frame = el('div', 'pr-cert-frame');

    var verse = el('p', 'pr-verse', th.verse || pick(
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
      'And among His signs is that He created for you mates from among yourselves, that you may dwell in tranquillity with them, and He has put love and mercy between your hearts'));
    frame.appendChild(verse);

    var rule = el('div', 'pr-cert-rule');
    rule.innerHTML = '<span></span><svg viewBox="0 0 60 20" width="60" height="20" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">' +
      '<path d="M2 10h16M42 10h16"/><circle cx="30" cy="10" r="5"/><circle cx="30" cy="10" r="1.6" fill="currentColor" stroke="none"/></svg><span></span>';
    frame.appendChild(rule);

    var mono = el('div', 'pr-monogram');
    var i1 = (inv.name1 || '').trim().charAt(0);
    var i2 = (inv.name2 || '').trim().charAt(0);
    mono.innerHTML = '<span>' + i1 + '</span><i></i><span>' + i2 + '</span>';
    frame.appendChild(mono);

    var names = el('div', 'pr-cert-names');
    var n1 = el('span', null, inv.name1 || '');
    var amp = el('em', null, isEn() ? 'and' : 'و');
    var n2 = el('span', null, inv.name2 || '');
    names.appendChild(n1);
    if (inv.name2) { names.appendChild(amp); names.appendChild(n2); }
    frame.appendChild(names);

    var ln = latinNames(inv);
    if (ln.a || ln.b) {
      frame.appendChild(el('div', 'pr-cert-latin', ln.a && ln.b ? ln.a + ' & ' + ln.b : (ln.a || ln.b)));
    }

    var families = el('p', 'pr-families', th.families || pick('بمباركة أهالي العروسين', 'With the blessing of both families'));
    frame.appendChild(families);

    var when = el('div', 'pr-cert-when');
    when.innerHTML = '<span>' + fmtDate(inv.starts_at) + '</span>' +
      (fmtTime(inv.starts_at) ? '<i></i><span>' + fmtTime(inv.starts_at) + '</span>' : '');
    frame.appendChild(when);

    card.appendChild(frame);
    sec.appendChild(card);
    return sec;
  }

  /* ---------- ٥. صورة المكان ---------- */
  function addVenuePhoto(inv) {
    var details = document.querySelector('.details');
    if (!details) return;
    var th = inv.theme || {};
    var src = th.venue_image || '';
    if (!src && inv.media && inv.media.length) {
      var imgs = inv.media.filter(function (m) {
        return m && (m.kind === 'image' || /^image\//.test(m.mime || ''));
      }).sort(function (a, b) { return (a.position || 0) - (b.position || 0); });
      /* أول صورة غالبًا الغلاف، فبناخد اللي بعدها لو موجودة */
      src = (imgs[1] || imgs[0] || {}).url || '';
    }
    if (!src) return;
    var fig = el('figure', 'pr-venue-photo');
    var img = document.createElement('img');
    img.src = src;
    img.alt = inv.venue || '';
    img.loading = 'lazy';
    fig.appendChild(img);
    details.insertBefore(fig, details.firstChild);
    details.classList.add('pr-has-photo');
  }

  /* ---------- ٦. المشاركة + QR ---------- */
  function buildShare(inv) {
    var sec = el('section', 'pr-share');
    sec.setAttribute('data-section', 'share');
    sec.setAttribute('data-anim', 'fade');
    sec.appendChild(el('h2', null, pick('شارك الدعوة', 'Share the invitation')));

    var url = location.origin + location.pathname + '?slug=' + encodeURIComponent(inv.slug || '');

    var grid = el('div', 'pr-share-grid');

    function btn(href, label, svg, onclick) {
      var a = document.createElement(href ? 'a' : 'button');
      if (href) { a.href = href; a.target = '_blank'; a.rel = 'noopener'; }
      else a.type = 'button';
      a.className = 'pr-share-btn';
      a.innerHTML = svg + '<span>' + label + '</span>';
      if (onclick) a.onclick = onclick;
      return a;
    }

    var waSvg = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.4.2-.6.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9 1-.9 2.2 0 1.3.9 2.5 1 2.7.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.3-.6-.4Z"/></svg>';
    var gcalSvg = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18M12 14v4M10 16h4"/></svg>';
    var copySvg = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6a3 3 0 0 0-3 3v6.5A2.5 2.5 0 0 0 5.5 15"/></svg>';
    var icsSvg = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>';

    grid.appendChild(btn('https://wa.me/?text=' + encodeURIComponent((inv.name1 + ' و' + (inv.name2 || '') + ' — ' + url)),
      pick('واتساب', 'WhatsApp'), waSvg));
    grid.appendChild(btn(window.FH_CAL ? FH_CAL.googleUrl(inv, isEn() ? 'en' : 'ar') : '#',
      pick('جوجل كالندر', 'Google Calendar'), gcalSvg));

    var copyBtn = btn(null, pick('نسخ الرابط', 'Copy link'), copySvg, function () {
      var label = copyBtn.querySelector('span');
      var done = function () {
        label.textContent = pick('اتنسخ ✓', 'Copied ✓');
        setTimeout(function () { label.textContent = pick('نسخ الرابط', 'Copy link'); }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = url; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta); done();
      }
    });
    grid.appendChild(copyBtn);

    grid.appendChild(btn(null, pick('ملف ICS', 'ICS file'), icsSvg, function () {
      if (window.FH_CAL) FH_CAL.downloadIcs(inv, isEn() ? 'en' : 'ar');
    }));

    sec.appendChild(grid);

    /* QR — بيتولّد في المتصفح، مفيش أي طلب خارجي */
    if (window.qrcode) {
      try {
        var qr = window.qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        var box = el('div', 'pr-qr');
        box.innerHTML = qr.createSvgTag(4, 2);
        var cap = el('span', null, pick('امسح الكود لفتح الدعوة', 'Scan to open the invitation'));
        box.appendChild(cap);
        sec.appendChild(box);
      } catch (e) { /* لو فشل التوليد بنشيل البلوك بدل ما نعرض مربع فاضي */ }
    }
    return sec;
  }


  /* ---------- ٦ب. صور العروسين ---------- */
  function buildGallery(inv) {
    var imgs = (inv.media || []).filter(function (m) {
      return m && (m.kind === 'image' || /^image\//.test(m.mime || '')) && m.url;
    }).sort(function (a, b) { return (a.position || 0) - (b.position || 0); });
    /* أول صورة غالبًا الغلاف — بنشيلها من الشبكة */
    if (inv.cover_url) imgs = imgs.filter(function (m) { return m.url !== inv.cover_url; });
    if (!imgs.length) return null;

    var sec = el('section', 'pr-gallery');
    sec.setAttribute('data-section', 'gallery');
    sec.setAttribute('data-anim', 'fade');
    sec.appendChild(el('h2', null, pick('صور العروسين', 'The couple')));
    var grid = el('div', 'pr-gallery-grid');
    imgs.slice(0, 4).forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button';
      var img = document.createElement('img');
      img.src = m.url;
      img.alt = '';
      img.loading = 'lazy';
      b.appendChild(img);
      b.onclick = function () {
        var lb = el('div', 'pr-lightbox');
        var big = document.createElement('img');
        big.src = m.url;
        lb.appendChild(big);
        lb.onclick = function () { lb.remove(); };
        document.body.appendChild(lb);
      };
      grid.appendChild(b);
    });
    sec.appendChild(grid);
    return sec;
  }

  /* ---------- ٧. سطر الأسماء في الفوتر ---------- */
  function addFooterLine(inv) {
    var foot = document.querySelector('.closing');
    if (!foot) return;
    var line = el('div', 'pr-foot-names', namesLine(inv));
    var date = el('div', 'pr-foot-date', fmtDate(inv.starts_at));
    foot.insertBefore(date, foot.firstChild);
    foot.insertBefore(line, foot.firstChild);
  }

  /* ---------- ٨. الشريط السفلي الثابت ---------- */
  function buildBottom(inv) {
    var bar = el('div', 'pr-bottom');
    var music = el('button', 'pr-music');
    music.type = 'button';
    music.setAttribute('aria-label', pick('الموسيقى', 'Music'));
    music.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">' +
      '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>';
    var hint = el('button', 'pr-scroll-hint');
    hint.type = 'button';
    hint.innerHTML = '<span>' + pick('اسحب للأسفل للتفاصيل', 'Scroll for details') + '</span>' +
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

    var audio = document.getElementById('audio');
    var nativeBtn = document.getElementById('musicBtn');
    var playing = false;

    if (!inv.music_enabled || !inv.music_url || !audio) {
      music.hidden = true;
      if (nativeBtn) nativeBtn.hidden = true;
    } else {
      if (nativeBtn) nativeBtn.hidden = true;
      music.onclick = function () {
        if (playing) { audio.pause(); } else { audio.play().catch(function () {}); }
        playing = !playing;
        music.classList.toggle('on', playing);
      };
      audio.addEventListener('play', function () { playing = true; music.classList.add('on'); });
      audio.addEventListener('pause', function () { playing = false; music.classList.remove('on'); });
    }

    hint.onclick = function () {
      var next = document.querySelector('.countdown, .pr-cert, .details');
      if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    bar.appendChild(music);
    bar.appendChild(hint);
    document.body.appendChild(bar);
    return bar;
  }

  /* ---------- تجميع ---------- */
  /* تنظيف أي بلوك بريميوم قديم — بيخلّي الـenhance آمن يتكرر (تغيير اللغة مثلًا) */
  function clearPremium() {
    ['.pr-topbar', '.pr-cert', '.pr-share', '.pr-gallery', '.pr-bottom',
     '.pr-divider', '.pr-cd-note', '.pr-lightbox'].forEach(function (sel) {
      [].forEach.call(document.querySelectorAll(sel), function (n) { n.remove(); });
    });
    document.querySelectorAll('.pr-venue-photo').forEach(function (n) { n.remove(); });
  }

  function enhance(inv) {
    /* شيب اللغة بيتخلق مرة واحدة في boot — بنحتفظ بيه قبل التنظيف ونرجّعه للشريط */
    var keepToggle = document.getElementById('langToggle');
    clearPremium();
    document.body.setAttribute('data-premium', '1');

    var topbar = buildTopbar(inv, keepToggle);
    var heroEl = document.querySelector('.hero');
    if (heroEl) { addBranches(heroEl); addCoverOrnament(heroEl, inv); addCorners(heroEl); addGrain(heroEl); }
    addLatinToHero(inv);
    addRomantic(inv);

    var cert = buildCertificate(inv);
    var cd = document.querySelector('.countdown-wrap') || document.querySelector('.countdown');
    if (cd && cd.parentNode) cd.parentNode.insertBefore(cert, cd.nextSibling);
    else document.getElementById('inv').appendChild(cert);
    addCountdownNote(inv);

    addVenuePhoto(inv);

    var share = buildShare(inv);
    var cal = document.querySelector('.calendar');
    if (cal && cal.parentNode) cal.parentNode.insertBefore(share, cal.nextSibling);
    else document.getElementById('inv').appendChild(share);

    var gallery = buildGallery(inv);
    if (gallery) {
      var detailsSec = document.querySelector('.details');
      if (detailsSec && detailsSec.parentNode) detailsSec.parentNode.insertBefore(gallery, detailsSec.nextSibling);
    }
    var certCard = document.querySelector('.pr-cert-frame');
    if (certCard) addCorners(certCard, 'cert');
    addDividers();
    fitNames();
    window.addEventListener('resize', function () { fitNames(); });
    addFooterLine(inv);
    var bottom = buildBottom(inv);

    /* الشريطين بيظهروا بعد ما الصفحة تتحرك شوية */
    var onScroll = function () {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      topbar.classList.toggle('in', y > 80);
      bottom.classList.toggle('in', y < (window.innerHeight * 0.9));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  window.FH_PREMIUM = { enhance: enhance };
})();
