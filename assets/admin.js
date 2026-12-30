/* ============================================================
   لوحة التحكم — وضع سريع + استوديو، على نفس سجل الدعوة
   ============================================================ */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var state = {
    view: 'invitations',
    invitations: [],
    clients: [],
    draft: null,
    isNew: false,
    tab: 'quick',
    device: 'mobile',
    search: '',
    status: 'all',
    loading: true,
    previewReady: false
  };

  var t = function (k) { return i18n.t(k); };

  /* ============================================================
     التراجع والإعادة — تاريخ ٥٠ خطوة على مسودة الدعوة
     ============================================================ */
  var hist = { list: [], i: -1, limit: 50, applying: false, lastKey: null, lastAt: 0 };

  function snap() {
    if (!state.draft) return null;
    try { return JSON.stringify(state.draft); } catch (e) { return null; }
  }

  function resetHistory() {
    var s = snap();
    hist.list = s ? [s] : [];
    hist.i = s ? 0 : -1;
    hist.lastKey = null;
    hist.lastAt = 0;
    updateHistButtons();
  }

  /* key: اسم الحقل — التعديلات المتتابعة على نفس الحقل في أقل من ٩٠٠ms بتتحسب خطوة واحدة */
  function pushHistory(key) {
    if (hist.applying || !state.draft) return;
    var s = snap();
    if (!s) return;
    var now = Date.now();
    if (key && key === hist.lastKey && now - hist.lastAt < 900 && hist.i >= 0) {
      hist.list[hist.i] = s;
      hist.lastAt = now;
      updateHistButtons();
      return;
    }
    if (hist.list[hist.i] === s) return;
    hist.list = hist.list.slice(0, hist.i + 1);      /* أي تعديل جديد بعد تراجع بيمسح الإعادة */
    hist.list.push(s);
    if (hist.list.length > hist.limit + 1) hist.list.shift();
    hist.i = hist.list.length - 1;
    hist.lastKey = key || null;
    hist.lastAt = now;
    updateHistButtons();
  }

  function restoreAt(i) {
    if (i < 0 || i >= hist.list.length) return;
    hist.applying = true;
    hist.i = i;
    hist.lastKey = null;
    try {
      state.draft = withDefaults(JSON.parse(hist.list[i]));
    } catch (e) { hist.applying = false; return; }
    renderEditor();
    pushPreview();
    hist.applying = false;
    updateHistButtons();
  }

  function undo() {
    if (state.view !== 'editor') return;
    if (hist.i > 0) restoreAt(hist.i - 1);
  }

  function redo() {
    if (state.view !== 'editor') return;
    if (hist.i < hist.list.length - 1) restoreAt(hist.i + 1);
  }

  function updateHistButtons() {
    var u = document.querySelector('[data-act="undo"]');
    var r = document.querySelector('[data-act="redo"]');
    var canUndo = hist.i > 0;
    var canRedo = hist.i < hist.list.length - 1;
    if (u) { u.disabled = !canUndo; u.setAttribute('aria-disabled', String(!canUndo)); }
    if (r) { r.disabled = !canRedo; r.setAttribute('aria-disabled', String(!canRedo)); }
  }


  /* ---------------- توست ---------------- */
  function toast(msg, kind) {
    var el = document.createElement('div');
    el.className = 'toast' + (kind === 'error' ? ' error' : '');
    el.textContent = msg;
    $('toasts').appendChild(el);
    setTimeout(function () { el.remove(); }, 3200);
  }

  function copy(text) {
    var done = function () { toast(t('toast.copied')); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done).catch(fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast(text); }
      ta.remove();
    }
  }

  /* ---------------- الحالة ---------------- */
  function loadAll() {
    state.loading = true;
    return Promise.all([
      api.invitations.list({ search: state.search, status: state.status }),
      api.clients.list({})
    ]).then(function (res) {
      state.invitations = res[0] || [];
      state.clients = res[1] || [];
      state.loading = false;
      render();
    }).catch(function (e) {
      state.loading = false;
      toast(e.message || t('toast.error'), 'error');
      render();
    });
  }

  /* ---------------- مشترك ---------------- */
  function templateById(id) {
    return (window.FH_TEMPLATES || []).filter(function (x) { return x.id === id; })[0] || window.FH_TEMPLATES[0];
  }

  function currentTypography(d) {
    if (d.theme && d.theme.typography && d.theme.typography.names) return d.theme.typography;
    var tpl = templateById(d.template_id);
    return FH_FONTS.defaultTypography((tpl && tpl.pairing) || 'luxury');
  }

  function fontOptions(script, selected) {
    return FH_FONTS.FONTS.filter(function (f) { return f.script === script; }).map(function (f) {
      return '<option value="' + f.id + '" ' + (selected === f.id ? 'selected' : '') + '>' + (i18n.lang() === 'en' ? f.labelEn : f.labelAr) + '</option>';
    }).join('');
  }

  function typographyPanel(d) {
    var typo = currentTypography(d);
    var slotNames = {
      names: 'الأسماء', headings: 'العناوين الرئيسية', sectionHeadings: 'عناوين الأقسام',
      body: 'النص الأساسي', buttons: 'الأزرار'
    };
    var presets = Object.keys(FH_FONTS.PAIRINGS).map(function (k) {
      var p = FH_FONTS.PAIRINGS[k];
      var on = typo.pairing === k ? ' on' : '';
      return '<button type="button" class="pair-btn' + on + '" data-pairing="' + k + '">' +
        (i18n.lang() === 'en' ? p.labelEn : p.labelAr) +
        '<small>' + FH_FONTS.byId(p.ar).labelEn + ' + ' + FH_FONTS.byId(p.en).labelEn + '</small></button>';
    }).join('');

    var rows = FH_FONTS.SLOTS.map(function (slot) {
      var v = typo[slot] || {};
      var font = FH_FONTS.byId(v.font);
      return '<div class="type-row">' +
        '<div class="type-name">' + slotNames[slot] + '</div>' +
        '<div class="type-controls">' +
          '<label class="tc"><span>عربي</span><select data-typo="' + slot + '" data-prop="font">' + fontOptions('ar', v.font) + '</select></label>' +
          '<label class="tc"><span>إنجليزي</span><select data-typo="' + slot + '" data-prop="latinFont">' + fontOptions('en', v.latinFont) + '</select></label>' +
          '<label class="tc"><span>وزن</span><select data-typo="' + slot + '" data-prop="weight">' +
            FH_FONTS.weightOptions(v.font, v.latinFont).map(function (w) {
              return '<option value="' + w + '" ' + (Number(v.weight) === w ? 'selected' : '') + '>' + w + '</option>';
            }).join('') + '</select></label>' +
          '<label class="tc"><span>حجم</span><input type="number" min="8" max="90" step="1" data-typo="' + slot + '" data-prop="size" value="' + (v.size || 15) + '"></label>' +
          '<label class="tc"><span>سطر</span><input type="number" min="1" max="3" step="0.05" data-typo="' + slot + '" data-prop="lineHeight" value="' + (v.lineHeight || 1.8) + '"></label>' +
          '<label class="tc"><span>تباعد</span><input type="number" min="-0.1" max="0.6" step="0.01" data-typo="' + slot + '" data-prop="tracking" value="' + (v.tracking || 0) + '"></label>' +
          '<label class="tc"><span>محاذاة</span><select data-typo="' + slot + '" data-prop="align">' +
            [['center','وسط'],['right','يمين'],['left','شمال']].map(function (a) {
              return '<option value="' + a[0] + '" ' + ((v.align || 'center') === a[0] ? 'selected' : '') + '>' + a[1] + '</option>';
            }).join('') + '</select></label>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="card">' +
      '<h3>الخطوط — لكل دعوة اختيارها</h3>' +
      '<div class="pair-presets">' + presets + '</div>' +
      '<div class="type-table">' + rows + '</div>' +
      '<div style="margin-top:10px"><button class="link-btn" type="button" data-act="typo-reset">رجّع خطوط القالب</button></div>' +
    '</div>';
  }

  function blankInvitation() {
    var tpl = window.FH_TEMPLATES[0];
    return {
      id: null, client_id: '', template_id: tpl.id, event_type: 'wedding',
      name1: '', name2: '', tagline: '',
      starts_at: new Date(Date.now() + 60 * 86400000).toISOString(),
      timezone: 'Africa/Cairo', venue: '', address: '', map_url: '', message: '',
      cover_url: '', video_url: '', music_url: '', music_enabled: false,
      published: false, reminder_hours: 24, duration_hours: 4,
      sections: FH_SECTIONS.defaultSections(), theme: {}, photos: []
    };
  }

  function withDefaults(inv) {
    var copyInv = JSON.parse(JSON.stringify(inv || {}));
    if (!copyInv.sections || !copyInv.sections.length) copyInv.sections = FH_SECTIONS.defaultSections();
    copyInv.theme = copyInv.theme || {};
    copyInv.reminder_hours = copyInv.reminder_hours || 24;
    copyInv.duration_hours = copyInv.duration_hours || 4;
    copyInv.photos = copyInv.photos || [];
    return copyInv;
  }

  function localInput(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var parts = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false
    }).format(d);
    return parts.replace(' ', 'T');
  }
  function fromLocal(value) {
    if (!value) return '';
    var d = new Date(value + ':00');
    return isNaN(d.getTime()) ? '' : d.toISOString();
  }

  /* ---------------- الرسم ---------------- */
  function render() {
    document.querySelectorAll('[data-nav]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.nav === state.view || (state.view === 'editor' && b.dataset.nav === 'invitations'));
    });
    if (state.view === 'editor') return renderEditor();
    if (state.view === 'clients') return renderClients();
    if (state.view === 'templates') return renderTemplates();
    if (state.view === 'fonts') return renderFonts();
    return renderList();
  }

  function renderList() {
    $('pageTitle').textContent = t('admin.nav.invitations');
    $('pageSub').textContent = state.invitations.length + ' دعوة';
    var rows = state.invitations.map(function (v) {
      return '' +
        '<tr>' +
          '<td><div class="names">' + (v.name1 || '—') + (v.name2 ? ' و' + v.name2 : '') + '</div>' +
            '<div class="slug">/i/' + v.slug + '</div></td>' +
          '<td>' + (v.client_name || (state.clients.filter(function (c) { return c.id === v.client_id; })[0] || {}).name || '—') + '</td>' +
          '<td>' + (templateById(v.template_id).nameAr) + '</td>' +
          '<td>' + FH.fmtDateShort(v.starts_at, v.timezone, i18n.lang()) + '</td>' +
          '<td><span class="pill dot ' + (v.published ? 'live' : 'off') + '">' + (v.published ? t('admin.inv.status.live') : t('admin.inv.status.off')) + '</span></td>' +
          '<td><div class="acts">' +
            '<button class="icon-btn" data-act="edit" data-id="' + v.id + '">' + t('common.edit') + '</button>' +
            '<button class="icon-btn" data-act="copy" data-slug="' + v.slug + '">' + t('admin.inv.copy') + '</button>' +
            '<button class="icon-btn" data-act="open" data-slug="' + v.slug + '">' + t('common.open') + '</button>' +
            '<button class="icon-btn ' + (v.published ? 'danger' : '') + '" data-act="toggle" data-id="' + v.id + '" data-pub="' + (v.published ? '1' : '') + '">' +
              (v.published ? t('admin.inv.deactivate') : t('admin.inv.activate')) + '</button>' +
          '</div></td>' +
        '</tr>';
    }).join('');

    $('view').innerHTML =
      '<div class="toolbar">' +
        '<input type="search" id="searchInput" placeholder="' + t('admin.inv.search') + '" value="' + state.search + '">' +
        '<div class="seg">' +
          '<button data-status="all" class="' + (state.status === 'all' ? 'on' : '') + '">' + t('admin.inv.filter.all') + '</button>' +
          '<button data-status="live" class="' + (state.status === 'live' ? 'on' : '') + '">' + t('admin.inv.filter.live') + '</button>' +
          '<button data-status="off" class="' + (state.status === 'off' ? 'on' : '') + '">' + t('admin.inv.filter.off') + '</button>' +
        '</div>' +
      '</div>' +
      (state.loading
        ? '<div class="skeleton" style="height:180px"></div>'
        : (state.invitations.length
          ? '<table class="tbl"><thead><tr>' +
              '<th>' + t('admin.inv.col.event') + '</th><th>' + t('admin.inv.col.client') + '</th>' +
              '<th>' + t('admin.inv.col.template') + '</th><th>' + t('admin.inv.col.date') + '</th>' +
              '<th>' + t('admin.inv.col.status') + '</th><th></th>' +
            '</tr></thead><tbody>' + rows + '</tbody></table>'
          : '<div class="empty-state">' + t('admin.inv.empty') + '<br><span class="muted">' + t('admin.inv.empty.hint') + '</span></div>'));

    var si = $('searchInput');
    if (si) {
      var timer = null;
      si.oninput = function () {
        state.search = si.value;
        clearTimeout(timer);
        timer = setTimeout(function () { api.invitations.list({ search: state.search, status: state.status }).then(function (rows) { state.invitations = rows; renderList(); }); }, 250);
      };
    }
  }

  function renderClients() {
    $('pageTitle').textContent = t('admin.nav.clients');
    $('pageSub').textContent = state.clients.length + ' عميل';
    var rows = state.clients.map(function (c) {
      var count = state.invitations.filter(function (v) { return v.client_id === c.id; }).length;
      return '<tr><td><div class="names">' + c.name + '</div></td>' +
        '<td class="mono" style="direction:ltr;text-align:start">' + (c.phone || '—') + '</td>' +
        '<td>' + count + '</td>' +
        '<td><span class="pill dot ' + (c.active !== false ? 'live' : 'off') + '">' + (c.active !== false ? t('admin.clients.status.active') : t('admin.clients.status.off')) + '</span></td>' +
        '<td><div class="acts"><button class="icon-btn" data-act="client-toggle" data-id="' + c.id + '" data-active="' + (c.active !== false ? '1' : '') + '">' +
          (c.active !== false ? t('admin.clients.deactivate') : t('admin.clients.activate')) + '</button></div></td></tr>';
    }).join('');

    $('view').innerHTML =
      '<div class="toolbar"><button class="btn sm primary" id="newClientBtn">' + t('admin.clients.new') + '</button></div>' +
      (state.clients.length
        ? '<table class="tbl"><thead><tr><th>' + t('admin.clients.col.name') + '</th><th>' + t('admin.clients.col.phone') + '</th><th>' + t('admin.clients.col.count') + '</th><th>' + t('admin.clients.col.status') + '</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>'
        : '<div class="empty-state">' + t('admin.clients.empty') + '</div>');

    var nb = $('newClientBtn');
    if (nb) nb.onclick = function () {
      var name = prompt('اسم العميل');
      if (!name) return;
      var phone = prompt('رقم الموبايل') || '';
      api.clients.create({ name: name, phone: phone }).then(loadAll).then(function () { toast(t('toast.saved')); });
    };
  }

  function renderTemplates() {
    $('pageTitle').textContent = t('admin.templates.title');
    $('pageSub').textContent = t('admin.templates.sub');
    $('view').innerHTML = '<div class="tpl-pick">' + window.FH_TEMPLATES.map(function (tpl) {
      var th = tpl.theme || {};
      return '<div class="t"><div class="sw" style="background:' + th.bg + ';color:' + th.accent + ';font-family:' + th.display + '">' +
        (i18n.lang() === 'en' ? tpl.nameEn : tpl.nameAr) + '</div>' +
        '<div class="n">' + (i18n.lang() === 'en' ? tpl.nameEn : tpl.nameAr) + '</div></div>';
    }).join('') + '</div>';
  }

  function renderFonts() {
    var lang = i18n.lang();
    $('pageTitle').textContent = t('admin.fonts.title');
    $('pageSub').textContent = t('admin.fonts.sub');
    function card(f) {
      var name = lang === 'en' ? f.labelEn : f.labelAr;
      var sample = f.script === 'ar' ? 'أحمد وسارة' : 'Ahmed & Sara';
      return '<div class="font-card">' +
        '<div class="fc-top"><span class="fc-name">' + name + '</span>' +
          (f.italic ? '<span class="fc-tag">' + t('admin.fonts.italic') + '</span>' : '') + '</div>' +
        '<div class="fc-sample" style="font-family:\'' + f.family + '\', ' + f.fallback + '">' + sample + '</div>' +
        '<div class="fc-weights">' + f.weights.map(function (w) {
          return '<span style="font-family:\'' + f.family + '\', ' + f.fallback + ';font-weight:' + w + '">' + w + '</span>';
        }).join('') + '</div>' +
        '<div class="fc-foot">' + f.family + ' · ' + f.licence + '</div>' +
      '</div>';
    }
    var ar = FH_FONTS.list('ar'), en = FH_FONTS.list('en');
    $('view').innerHTML =
      '<div class="font-summary">' +
        '<div><b>' + ar.length + '</b><span>' + t('admin.fonts.arabic') + '</span></div>' +
        '<div><b>' + en.length + '</b><span>' + t('admin.fonts.english') + '</span></div>' +
        '<div class="fs-note">' + t('admin.fonts.licence') + '</div>' +
      '</div>' +
      '<h3 class="font-h">' + t('admin.fonts.arabic') + '</h3>' +
      '<div class="font-grid" dir="rtl">' + ar.map(card).join('') + '</div>' +
      '<h3 class="font-h">' + t('admin.fonts.english') + '</h3>' +
      '<div class="font-grid" dir="ltr">' + en.map(card).join('') + '</div>';
  }

  var compressToBlob = FH.compressToBlob;

  /* ---------------- مكتبة الميديا ---------------- */
  function fmtSize(bytes) {
    if (!bytes) return '—';
    if (bytes < 1024 * 1024) return Math.max(1, Math.round(bytes / 1024)) + ' ك.ب';
    return (bytes / (1024 * 1024)).toFixed(1) + ' م.ب';
  }

  function mediaKindLabel(item) {
    var mime = item.mime || '';
    if (item.kind === 'video') return 'فيديو · ' + (mime.split('/')[1] || 'mp4').toUpperCase();
    return 'صورة · ' + (mime.split('/')[1] || 'jpg').replace('jpeg', 'JPG').toUpperCase();
  }

  function mediaCard(d) {
    var L = api.media.limits;
    var items = d.media || [];
    var rows = items.map(function (m, i) {
      var thumb = m.kind === 'video'
        ? '<video src="' + m.url + '" muted playsinline preload="metadata"></video><span class="mv-badge">▶</span>'
        : '<img src="' + m.url + '" alt="" loading="lazy">';
      return '<div class="media-row" data-media="' + m.id + '">' +
        '<div class="mv-thumb">' + thumb + '</div>' +
        '<div class="mv-meta"><b>' + mediaKindLabel(m) + '</b><span>' + fmtSize(m.size) + '</span></div>' +
        '<div class="mv-actions">' +
          '<button type="button" data-act="media-up" data-id="' + m.id + '"' + (i === 0 ? ' disabled' : '') + ' title="لأعلى">↑</button>' +
          '<button type="button" data-act="media-down" data-id="' + m.id + '"' + (i === items.length - 1 ? ' disabled' : '') + ' title="لأسفل">↓</button>' +
          '<button type="button" class="danger" data-act="media-del" data-id="' + m.id + '" title="امسح">×</button>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="card" id="mediaCard">' +
      '<h3>مكتبة الميديا</h3>' +
      '<p class="hint">صور لحد ' + (L.imageBytes / 1048576) + ' ميجا (JPG، PNG، WebP)، فيديو لحد ' +
        (L.videoBytes / 1048576) + ' ميجا (MP4، MOV، WebM)، وبحد أقصى ' + L.perInvitation +
        ' عنصر للدعوة. الترتيب هنا هو ترتيب ظهورها في الدعوة.</p>' +
      '<div class="media-head">' +
        '<label class="upload big"><input type="file" id="mediaFiles" accept="' +
          L.imageTypes.concat(L.videoTypes).join(',') + '" multiple hidden>+ ارفع صور أو فيديو</label>' +
        '<span class="media-count" id="mediaCount">' + items.length + ' / ' + L.perInvitation + '</span>' +
      '</div>' +
      '<div class="media-list" id="mediaList">' + (rows || '<p class="hint">مفيش ميديا لسه — الدعوة بتشتغل عادي من غيرها.</p>') + '</div>' +
      '<div class="upload-queue" id="uploadQueue"></div>' +
    '</div>';
  }

  function mediaLimitError(file, kind, count) {
    var L = api.media.limits;
    if (count >= L.perInvitation) return 'وصلت لحد ' + L.perInvitation + ' عنصر للدعوة — امسح حاجة قبل ما ترفع.';
    if (kind === 'photo' && L.imageTypes.indexOf(file.type) === -1) return 'الصور المسموحة: JPG، PNG، WebP، AVIF. الملف ده نوعه مش مدعوم.';
    if (kind === 'video' && L.videoTypes.indexOf(file.type) === -1) return 'الفيديو المسموح: MP4، MOV، WebM. الملف ده نوعه مش مدعوم.';
    if (kind === 'photo' && file.size > L.imageBytes) return 'الصورة ' + (file.size / 1048576).toFixed(1) + ' ميجا — الحد ' + (L.imageBytes / 1048576) + ' ميجا. صغّرها وارفعها تاني.';
    if (kind === 'video' && file.size > L.videoBytes) return 'الفيديو ' + (file.size / 1048576).toFixed(1) + ' ميجا — الحد ' + (L.videoBytes / 1048576) + ' ميجا. قصّره أو اضغطه وارفع تاني.';
    return '';
  }

  function uploadErrorText(err) {
    var m = (err && err.message) || '';
    if (m === 'too-large') return 'التخزين رفض الملف لأنه أكبر من الحد المسموح.';
    if (m === 'denied') return 'التخزين رفض الرفع — صلاحيات الحساب مش مظبوطة.';
    return 'الرفع فشل — جرّب تاني.';
  }

  /* الدعوة لازم يكون ليها id قبل ما الميديا تترفع في مجلدها */
  function ensureSaved() {
    if (state.draft.id) return Promise.resolve(state.draft.id);
    var payload = Object.assign({}, state.draft);
    if (!payload.client_id) payload.client_id = null;
    if (!payload.template_id) payload.template_id = 'wedding';
    if (!payload.event_type) payload.event_type = 'wedding';
    delete payload.id; delete payload.created_at; delete payload.updated_at; delete payload.client_name;
    delete payload.photos; delete payload.media;
    if (!payload.slug) payload.slug = FH.slugFromNames(payload.name1, payload.name2);
    return api.invitations.create(payload).then(function (v) {
      state.isNew = false;
      state.draft = withDefaults(v);
      return loadAll().then(function () { return state.draft.id; });
    });
  }

  function wireMedia() {
    var input = $('mediaFiles');
    if (input) input.onchange = function (e) {
      var files = Array.prototype.slice.call(e.target.files || []);
      e.target.value = '';
      if (!files.length) return;
      var queue = $('uploadQueue');
      ensureSaved().then(function (invId) {
        return files.reduce(function (p, file) {
          return p.then(function () {
            var kind = /^video\//.test(file.type) ? 'video' : 'photo';
            var count = (state.draft.media || []).length;
            var err = mediaLimitError(file, kind, count);
            if (err) { toast(err, 'error'); return; }
            var row = document.createElement('div');
            row.className = 'upload-row';
            row.innerHTML = '<div class="ur-name">' + file.name + '</div>' +
              '<div class="ur-bar"><i></i></div><div class="ur-pct">0%</div>';
            queue.appendChild(row);
            var bar = row.querySelector('i'), pct = row.querySelector('.ur-pct');
            return api.media.upload(file, invId, kind, function (v) {
              var pc = Math.round(v * 100);
              bar.style.width = pc + '%';
              pct.textContent = pc + '%';
            }).then(function (res) {
              return api.media.add(invId, { kind: kind, url: res.url, path: res.path, size: res.size, mime: res.mime });
            }).then(function (saved) {
              state.draft.media = (state.draft.media || []).concat([{
                id: saved.id, kind: kind, url: saved.url, path: saved.path || '',
                size: saved.size || file.size, mime: saved.mime || file.type
              }]);
              state.draft.photos = (state.draft.photos || []).concat([resUrl(saved)]);
              row.classList.add('done');
              pct.textContent = 'تم';
            }).catch(function (err2) {
              row.classList.add('fail');
              pct.textContent = 'فشل';
              toast(uploadErrorText(err2), 'error');
            });
          });
        }, Promise.resolve());
      }).then(function () {
        pushHistory();
        renderEditor();
        pushPreview();
      }).catch(function (err3) {
        toast(uploadErrorText(err3), 'error');
      });
    };
  }

  function resUrl(row) { return row.url || ''; }

  /* ---------------- المحرر ---------------- */
  function renderEditor() {
    var d = state.draft;
    $('pageTitle').textContent = state.isNew ? t('admin.editor.new') : t('admin.editor.edit');
    $('pageSub').textContent = d.slug ? '/i/' + d.slug : '';

    var tplOptions = window.FH_TEMPLATES.map(function (tpl) {
      var th = tpl.theme || {};
      return '<div class="t ' + (d.template_id === tpl.id ? 'on' : '') + '" data-act="tpl" data-id="' + tpl.id + '">' +
        '<div class="sw" style="background:' + th.bg + ';color:' + th.accent + ';font-family:' + th.display + '">' + (d.name1 || 'أ ب') + '</div>' +
        '<div class="n">' + (i18n.lang() === 'en' ? tpl.nameEn : tpl.nameAr) + '</div></div>';
    }).join('');

    var clientOptions = ['<option value="">—</option>'].concat(state.clients.map(function (c) {
      return '<option value="' + c.id + '" ' + (d.client_id === c.id ? 'selected' : '') + '>' + c.name + '</option>';
    })).join('');

    var quick = '' +
      '<div class="card">' +
        '<h3>البيانات الأساسية</h3>' +
        '<div class="form-grid">' +
          '<div class="row2">' +
            '<div class="field"><label>' + t('admin.editor.client') + '</label><select data-bind="client_id">' + clientOptions + '</select></div>' +
            '<div class="field"><label>' + t('admin.editor.event') + '</label><select data-bind="event_type">' +
              ['wedding', 'engagement', 'birthday', 'anniversary', 'graduation', 'other'].map(function (k) {
                return '<option value="' + k + '" ' + (d.event_type === k ? 'selected' : '') + '>' + k + '</option>';
              }).join('') + '</select></div>' +
          '</div>' +
          '<div class="row2">' +
            '<div class="field"><label>' + t('admin.editor.name1') + '</label><input type="text" data-bind="name1" value="' + (d.name1 || '') + '"></div>' +
            '<div class="field"><label>' + t('admin.editor.name2') + '</label><input type="text" data-bind="name2" value="' + (d.name2 || '') + '"></div>' +
          '</div>' +
          '<div class="row2">' +
            '<div class="field"><label>' + t('admin.editor.date') + '</label><input type="datetime-local" data-bind="starts_at" value="' + localInput(d.starts_at) + '"></div>' +
            '<div class="field"><label>مدة الحفل (ساعات)</label><input type="number" min="1" max="12" data-bind="duration_hours" value="' + (d.duration_hours || 4) + '"></div>' +
          '</div>' +
          '<div class="row2">' +
            '<div class="field"><label>' + t('admin.editor.venue') + '</label><input type="text" data-bind="venue" value="' + (d.venue || '') + '"></div>' +
            '<div class="field"><label>' + t('admin.editor.address') + '</label><input type="text" data-bind="address" value="' + (d.address || '') + '"></div>' +
          '</div>' +
          '<div class="row2">' +
            '<div class="field"><label>' + t('admin.editor.map') + '</label><input type="url" dir="ltr" data-bind="map_url" value="' + (d.map_url || '') + '"></div>' +
            '<div class="field"><label>تذكير في تقويم الضيف</label><select data-bind="reminder_hours">' +
              [1, 3, 24, 48].map(function (h) {
                var label = h === 1 ? 'قبل ساعة' : h === 3 ? 'قبل 3 ساعات' : h === 24 ? 'قبل يوم' : 'قبل يومين';
                return '<option value="' + h + '" ' + (Number(d.reminder_hours) === h ? 'selected' : '') + '>' + label + '</option>';
              }).join('') + '</select></div>' +
          '</div>' +
          '<div class="field"><label>' + t('admin.editor.message') + '</label><textarea data-bind="message">' + (d.message || '') + '</textarea></div>' +
          '<div class="field"><label>' + t('admin.editor.tagline') + '</label><input type="text" data-bind="tagline" value="' + (d.tagline || '') + '"></div>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<h3>' + t('admin.editor.template') + '</h3>' +
        '<div class="tpl-pick">' + tplOptions + '</div>' +
      '</div>' +
      typographyPanel(d) +

      '<div class="card">' +
        '<h3>الغلاف والموسيقى</h3>' +
        '<div class="form-grid">' +
          '<div class="field"><label>' + t('admin.editor.cover') + '</label>' +
            '<div class="thumbs">' + (d.cover_url ? '<div class="thumb"><img src="' + d.cover_url + '"><button data-act="clear-cover">×</button></div>' : '') +
            '<label class="upload"><input type="file" accept="image/*" id="coverFile" hidden>ارفع صورة الغلاف</label></div>' +
          '</div>' +
          '<div class="row2">' +
            '<div class="field"><label>' + t('admin.editor.music.url') + '</label><input type="url" dir="ltr" data-bind="music_url" value="' + (d.music_url || '') + '"></div>' +
          '</div>' +
          '<div class="field"><label><input type="checkbox" data-bind="music_enabled" ' + (d.music_enabled ? 'checked' : '') + '> ' + t('admin.editor.music') + '</label></div>' +
        '</div>' +
      '</div>' +
      mediaCard(d);

    var studio = renderStudio(d);

    $('view').innerHTML =
      '<div class="editor">' +
        '<div>' +
          '<div class="tabs">' +
            '<button data-tab="quick" class="' + (state.tab === 'quick' ? 'on' : '') + '">الوضع السريع</button>' +
            '<button data-tab="studio" class="' + (state.tab === 'studio' ? 'on' : '') + '">استوديو متقدم</button>' +
          '</div>' +
          (state.tab === 'quick' ? quick : studio) +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">' +
            '<button class="btn hist" data-act="undo" disabled title="تراجع (Ctrl+Z)">↶ تراجع</button>' +
            '<button class="btn hist" data-act="redo" disabled title="إعادة (Ctrl+Shift+Z)">↷ إعادة</button>' +
            '<button class="btn primary" data-act="save">' + t('common.save') + '</button>' +
            '<button class="btn ghost" data-act="publish">' + (d.published ? t('admin.editor.unpublish') : t('admin.editor.publish')) + '</button>' +
            (d.id ? '<button class="btn ghost" data-act="copy" data-slug="' + d.slug + '">' + t('admin.inv.copy') + '</button>' +
                    '<button class="btn ghost" data-act="open" data-slug="' + d.slug + '">' + t('common.open') + '</button>' : '') +
            '<button class="btn ghost" data-act="back">' + t('common.back') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="preview-col">' +
          '<div class="preview-head"><span>' + t('admin.editor.preview') + '</span>' +
            '<span class="device"><button data-device="mobile" class="' + (state.device === 'mobile' ? 'on' : '') + '">موبايل</button>' +
            '<button data-device="desktop" class="' + (state.device === 'desktop' ? 'on' : '') + '">كمبيوتر</button></span></div>' +
          '<div class="' + (state.device === 'mobile' ? 'frame-phone' : 'frame-desk') + '">' +
            '<iframe id="previewFrame" src="invite.html?preview=1"></iframe>' +
          '</div>' +
        '</div>' +
      '</div>';

    bindEditor();
    wireMedia();
    updateHistButtons();
    pushPreview();
  }

  function renderStudio(d) {
    var rows = (d.sections || []).map(function (sec, i) {
      var def = FH_SECTIONS.TYPES[sec.type] || {};
      var fields = (def.fields || []).map(function (f) {
        var val = (sec.props || {})[f.key];
        if (f.type === 'bool') {
          return '<label style="display:flex;gap:8px;align-items:center;font-size:12px;margin:6px 0">' +
            '<input type="checkbox" data-sec="' + i + '" data-prop="' + f.key + '" ' + (val !== false ? 'checked' : '') + '> ' +
            (i18n.lang() === 'en' ? f.labelEn : f.labelAr) + '</label>';
        }
        return '<div class="field" style="margin:6px 0"><label>' + (i18n.lang() === 'en' ? f.labelEn : f.labelAr) + '</label>' +
          '<input type="text" data-sec="' + i + '" data-prop="' + f.key + '" value="' + (val || '') + '"></div>';
      }).join('');

      return '<div class="sec-row ' + (sec.hidden ? 'off' : '') + '">' +
          '<span class="grip">≡</span>' +
          '<div><div class="nm">' + FH_SECTIONS.label(sec.type, i18n.lang()) + '</div><div class="ty">' + sec.type + '</div></div>' +
          '<div class="ctl">' +
            '<button data-act="sec-up" data-i="' + i + '" title="فوق">↑</button>' +
            '<button data-act="sec-down" data-i="' + i + '" title="تحت">↓</button>' +
            '<button data-act="sec-dup" data-i="' + i + '" title="نسخ">⧉</button>' +
            '<button data-act="sec-hide" data-i="' + i + '" title="إظهار/إخفاء">' + (sec.hidden ? '◌' : '◉') + '</button>' +
            '<button data-act="sec-del" data-i="' + i + '" title="حذف">✕</button>' +
          '</div>' +
        '</div>' +
        (fields ? '<div class="sec-body">' + fields + '</div>' : '');
    }).join('');

    var addBtns = FH_SECTIONS.list().map(function (type) {
      return '<button data-act="sec-add" data-type="' + type + '">+ ' + FH_SECTIONS.label(type, i18n.lang()) + '</button>';
    }).join('');

    var theme = d.theme || {};
    var tplTheme = templateById(d.template_id).theme || {};
    var fx = (theme.fx || tplTheme.fx || { effect: 'none', intensity: 0.6 });
    var eff = Object.assign({}, tplTheme, theme);

    return '<div class="studio">' +
      '<div class="card"><h3>الأقسام — الترتيب والنصوص</h3>' + rows + '<div class="add-sec">' + addBtns + '</div></div>' +
      '<div class="card"><h3>الثيم — الخطوط والألوان والحركة</h3>' +
        '<div class="theme-grid">' +
          '<div class="field"><label>اللون الأساسي</label><div class="color-field"><input type="color" data-theme="accent" value="' + (eff.accent || '#a4813f') + '"><span class="mono muted">' + (eff.accent || '') + '</span></div></div>' +
          '<div class="field"><label>الخلفية</label><div class="color-field"><input type="color" data-theme="bg" value="' + (eff.bg || '#ffffff') + '"><span class="mono muted">' + (eff.bg || '') + '</span></div></div>' +
          '<div class="field"><label>لون النص</label><div class="color-field"><input type="color" data-theme="ink" value="' + (eff.ink || '#111111') + '"><span class="mono muted">' + (eff.ink || '') + '</span></div></div>' +
          '<div class="field"><label>خط العناوين</label><select data-theme="display">' +
            [["'Amiri', serif", 'Amiri'], ["'Cairo', sans-serif", 'Cairo']].map(function (f) {
              return '<option value="' + f[0] + '" ' + (eff.display === f[0] ? 'selected' : '') + '>' + f[1] + '</option>';
            }).join('') + '</select></div>' +
          '<div class="field"><label>الحركة</label><select data-theme="anim">' +
            [['fade', 'ظهور ناعم'], ['rise', 'صعود'], ['zoom', 'تكبير']].map(function (a) {
              return '<option value="' + a[0] + '" ' + (eff.anim === a[0] ? 'selected' : '') + '>' + a[1] + '</option>';
            }).join('') + '</select></div>' +
        '</div>' +
        '<div style="margin-top:10px"><button class="link-btn" data-act="theme-reset">رجّع ألوان القالب</button></div>' +
      '</div>' +
      '<div class="card"><h3>تفاصيل متحركة (تلج / نجوم / لمعة)</h3>' +
        '<div class="theme-grid">' +
          '<div class="field"><label>التأثير</label><select data-fx="effect">' +
            [['snow', 'تلج نازل'], ['sparkle', 'نجوم بتلمع'], ['shimmer', 'لمعة دهب هادية'], ['none', 'مفيش']].map(function (o) {
              return '<option value="' + o[0] + '" ' + ((fx.effect || 'none') === o[0] ? 'selected' : '') + '>' + o[1] + '</option>';
            }).join('') + '</select></div>' +
          '<div class="field"><label>الشدة — ' + Math.round((fx.intensity == null ? 0.6 : fx.intensity) * 100) + '%</label>' +
            '<input type="range" min="0.15" max="1" step="0.05" value="' + (fx.intensity == null ? 0.6 : fx.intensity) + '" data-fx="intensity"></div>' +
        '</div>' +
        '<p class="muted" style="font-size:12px;margin:8px 0 0">بيشتغل على غلاف الدعوة، وبيقف لوحده لو المستخدم طالب تقليل الحركة.</p>' +
      '</div>' +
    '</div>';
  }

  /* ---------------- ربط المحرر ---------------- */
  function bindEditor() {
    document.querySelectorAll('[data-bind]').forEach(function (el) {
      var key = el.dataset.bind;
      var handler = function () {
        if (el.type === 'checkbox') state.draft[key] = el.checked;
        else if (key === 'starts_at') state.draft.starts_at = fromLocal(el.value);
        else if (key === 'duration_hours' || key === 'reminder_hours') state.draft[key] = Number(el.value);
        else state.draft[key] = el.value;
        pushHistory('bind:' + key);
        if (key === 'template_id' || key === 'name1') renderEditor();
        pushPreview();
      };
      el.addEventListener(el.tagName === 'SELECT' || el.type === 'checkbox' || el.type === 'datetime-local' ? 'change' : 'input', handler);
    });

    var cover = $('coverFile');
    if (cover) cover.onchange = function (e) {
      var f = e.target.files[0];
      if (!f) return;
      if (f.size > api.media.limits.imageBytes) { toast('صورة الغلاف أكبر من ' + (api.media.limits.imageBytes / 1048576) + ' ميجا.', 'error'); return; }
      ensureSaved().then(function (invId) {
        return compressToBlob(f, 1500, 0.78).then(function (blob) {
          return api.media.upload(blob, invId, 'cover', function () {});
        });
      }).then(function (res) {
        state.draft.cover_url = res.url;
        pushHistory();
        renderEditor();
        pushPreview();
      }).catch(function (err) { toast(uploadErrorText(err), 'error'); });
    };

    document.querySelectorAll('[data-theme]').forEach(function (el) {
      el.addEventListener('change', function () {
        state.draft.theme = state.draft.theme || {};
        state.draft.theme[el.dataset.theme] = el.value;
        pushHistory('theme:' + el.dataset.theme);
        if (el.dataset.theme === 'anim') renderEditor();
        pushPreview();
      });
    });

    document.querySelectorAll('[data-sec]').forEach(function (el) {
      el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', function () {
        var i = Number(el.dataset.sec);
        var prop = el.dataset.prop;
        var sec = state.draft.sections[i];
        sec.props = sec.props || {};
        sec.props[prop] = el.type === 'checkbox' ? el.checked : el.value;
        pushHistory('sec:' + i + ':' + prop);
        pushPreview();
      });
    });

    document.querySelectorAll('[data-typo]').forEach(function (el) {
      el.addEventListener('change', function () {
        var slot = el.dataset.typo;
        var prop = el.dataset.prop;
        var typo = currentTypography(state.draft);
        typo[slot] = typo[slot] || {};
        typo[slot][prop] = (prop === 'font' || prop === 'latinFont' || prop === 'align') ? el.value : Number(el.value);
        typo.pairing = typo.pairing || 'custom';
        state.draft.theme = state.draft.theme || {};
        state.draft.theme.typography = typo;
        pushHistory('typo:' + slot + ':' + prop);
        if (prop === 'font') renderEditor();
        pushPreview();
      });
    });

    document.querySelectorAll('[data-fx]').forEach(function (el) {
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', function () {
        var cur = (state.draft.theme && state.draft.theme.fx) || Object.assign({}, (templateById(state.draft.template_id).theme || {}).fx || {});
        cur = Object.assign({ effect: 'none', intensity: 0.6 }, cur);
        if (el.dataset.fx === 'effect') cur.effect = el.value;
        else cur.intensity = Number(el.value);
        state.draft.theme = state.draft.theme || {};
        state.draft.theme.fx = cur;
        pushHistory('theme:fx:' + el.dataset.fx);
        if (el.dataset.fx === 'effect') renderEditor();
        pushPreview();
      });
    });

    document.querySelectorAll('[data-pairing]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.draft.theme = state.draft.theme || {};
        state.draft.theme.typography = FH_FONTS.defaultTypography(b.dataset.pairing);
        pushHistory();
        renderEditor();
        pushPreview();
      });
    });

    document.querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { state.tab = b.dataset.tab; renderEditor(); };
    });
    document.querySelectorAll('[data-device]').forEach(function (b) {
      b.onclick = function () { state.device = b.dataset.device; renderEditor(); };
    });

    window.addEventListener('message', onPreviewReady);
  }

  function onPreviewReady(e) {
    if (e.data && e.data.type === 'fh:preview-ready') { state.previewReady = true; pushPreview(); }
  }

  var previewTimer = null;
  function pushPreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(function () {
      var frame = $('previewFrame');
      if (!frame || !frame.contentWindow || !state.draft) return;
      frame.contentWindow.postMessage({ type: 'fh:preview', invitation: withDefaults(state.draft) }, '*');
    }, 140);
  }

  /* ---------------- أفعال ---------------- */
  function save() {
    var payload = Object.assign({}, state.draft);
    if (!payload.client_id) payload.client_id = null;
    if (!payload.template_id) payload.template_id = 'classic-romantic';
    if (!payload.event_type) payload.event_type = 'wedding';
    delete payload.id; delete payload.created_at; delete payload.updated_at; delete payload.client_name;
    // الميديا بتتدار من مكتبة الميديا (صفوف invitation_media) — مش بتتبعت مع الحفظ
    delete payload.photos; delete payload.media;
    if (state.isNew) {
      if (!payload.slug) payload.slug = FH.slugFromNames(payload.name1, payload.name2);
      api.invitations.create(payload).then(function (v) {
        state.isNew = false;
        state.draft = withDefaults(v);
        toast(t('toast.saved'));
        return loadAll().then(function () { resetHistory(); renderEditor(); });
      }).catch(function (e) { toast(e.message || t('toast.error'), 'error'); });
    } else {
      api.invitations.update(state.draft.id, payload).then(function (v) {
        state.draft = withDefaults(v);
        toast(t('toast.saved'));
        return loadAll().then(function () { resetHistory(); renderEditor(); });
      }).catch(function (e) { toast(e.message || t('toast.error'), 'error'); });
    }
  }

  function publish() {
    if (state.isNew || !state.draft.id) {
      toast('احفظ الدعوة الأول', 'error');
      return;
    }
    var next = !state.draft.published;
    api.invitations.setPublished(state.draft.id, next).then(function (v) {
      state.draft = withDefaults(v);
      toast(next ? t('toast.published') : t('toast.unpublished'));
      return loadAll().then(function () { resetHistory(); renderEditor(); });
    }).catch(function () { toast(t('toast.error'), 'error'); });
  }

  /* ---------------- أحداث عامة ---------------- */
  document.addEventListener('click', function (e) {
    var nav = e.target.closest('[data-nav]');
    if (nav) {
      state.view = nav.dataset.nav;
      render();
      return;
    }
    var tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) { state.tab = tabBtn.dataset.tab; renderEditor(); return; }

    var st = e.target.closest('[data-status]');
    if (st) {
      state.status = st.dataset.status;
      api.invitations.list({ search: state.search, status: state.status }).then(function (rows) {
        state.invitations = rows; renderList();
      });
      return;
    }

    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.dataset.act;

    if (act === 'edit') {
      api.invitations.get(el.dataset.id).then(function (v) {
        state.draft = withDefaults(v);
        state.isNew = false;
        state.view = 'editor';
        state.tab = 'quick';
        resetHistory();
        render();
      });
    }
    if (act === 'copy') copy(api.publicUrl(el.dataset.slug));
    if (act === 'open') window.open(api.publicUrl(el.dataset.slug), '_blank');
    if (act === 'toggle') {
      api.invitations.setPublished(el.dataset.id, !el.dataset.pub).then(function () {
        toast(el.dataset.pub ? t('toast.unpublished') : t('toast.published'));
        loadAll();
      });
    }
    if (act === 'client-toggle') {
      api.clients.update(el.dataset.id, { active: !el.dataset.active }).then(loadAll);
    }
    if (act === 'undo') { undo(); return; }
    if (act === 'redo') { redo(); return; }
    if (act === 'save') save();
    if (act === 'publish') publish();
    if (act === 'back') { state.view = 'invitations'; render(); }
    if (act === 'tpl') {
      state.draft.template_id = el.dataset.id;
      if (state.isNew) state.draft.sections = FH_SECTIONS.defaultSections();
      state.draft.theme = {};
      state.draft.theme.typography = FH_FONTS.defaultTypography((templateById(el.dataset.id) || {}).pairing || 'luxury');
      pushHistory();
      renderEditor();
      pushPreview();
    }
    if (act === 'clear-cover') { state.draft.cover_url = ''; pushHistory(); renderEditor(); pushPreview(); }
    if (act === 'media-del') {
      var mid = el.dataset.id;
      var item = (state.draft.media || []).filter(function (m) { return m.id === mid; })[0];
      if (!item) return;
      if (!confirm('تمسح الملف ده من الدعوة ومن التخزين؟')) return;
      api.media.remove(item).then(function () {
        state.draft.media = (state.draft.media || []).filter(function (m) { return m.id !== mid; });
        state.draft.photos = (state.draft.media || []).map(function (m) { return m.url; });
        pushHistory(); renderEditor(); pushPreview(); toast('اتمسح');
      }).catch(function (err) { toast(uploadErrorText(err), 'error'); });
    }
    if (act === 'media-up' || act === 'media-down') {
      var list = (state.draft.media || []).slice();
      var idx = list.map(function (m) { return m.id; }).indexOf(el.dataset.id);
      var to = act === 'media-up' ? idx - 1 : idx + 1;
      if (idx < 0 || to < 0 || to >= list.length) return;
      var tmp = list[idx]; list[idx] = list[to]; list[to] = tmp;
      state.draft.media = list;
      state.draft.photos = list.map(function (m) { return m.url; });
      pushHistory(); renderEditor(); pushPreview();
      api.media.reorder(list.map(function (m) { return m.id; }), list).catch(function () { toast(t('toast.error'), 'error'); });
    }

    if (act && act.indexOf('sec-') === 0) {
      var i = Number(el.dataset.i);
      var secs = state.draft.sections;
      if (act === 'sec-up' && i > 0) secs.splice(i - 1, 0, secs.splice(i, 1)[0]);
      if (act === 'sec-down' && i < secs.length - 1) secs.splice(i + 1, 0, secs.splice(i, 1)[0]);
      if (act === 'sec-dup') secs.splice(i + 1, 0, Object.assign({}, JSON.parse(JSON.stringify(secs[i])), { id: 'sec_' + Math.random().toString(36).slice(2, 8) }));
      if (act === 'sec-hide') secs[i].hidden = !secs[i].hidden;
      if (act === 'sec-del') secs.splice(i, 1);
      if (act === 'sec-add') secs.push(FH_SECTIONS.newSection(el.dataset.type));
      pushHistory();
      renderEditor();
      pushPreview();
    }
    if (act === 'theme-reset') { state.draft.theme = {}; pushHistory(); renderEditor(); pushPreview(); }
    if (act === 'typo-reset') {
      state.draft.theme = state.draft.theme || {};
      delete state.draft.theme.typography;
      pushHistory();
      renderEditor();
      pushPreview();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (state.view !== 'editor') return;
    var mod = e.ctrlKey || e.metaKey;
    if (!mod) return;
    var k = (e.key || '').toLowerCase();
    if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); return; }
    if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); redo(); return; }
  });

  $('newInvBtn').onclick = function () {
    /* الدعوة الجديدة بتبدأ بتاريخ فاضي */
    state.draft = blankInvitation();
    state.isNew = true;
    state.view = 'editor';
    state.tab = 'quick';
    resetHistory();
    render();
  };

  $('resetBtn').onclick = function () {
    if (!confirm('ترجّع بيانات الديمو زي الأول؟')) return;
    api.reset().then(loadAll).then(function () { toast('رجعت'); });
  };

  /* ---------------- تشغيل ---------------- */
  function boot() {
    i18n.init();
    $('modeBadge').innerHTML = api.mode === 'supabase'
      ? 'متصل بـ <b>Supabase</b>'
      : 'وضع الديمو — <b>data/db.json</b>';
    if (api.mode === 'supabase') {
      var rb = $('resetBtn');
      if (rb) rb.remove();          // مفيش ديمو على قاعدة حقيقية
    }

    if (api.mode === 'supabase') {
      api.auth.user().then(function (u) {
        if (!u) { $('login').hidden = false; return; }
        $('app').hidden = false;
        loadAll();
      });
      $('loginForm').onsubmit = function (e) {
        e.preventDefault();
        api.auth.signIn($('loginEmail').value, $('loginPassword').value).then(function () {
          $('login').hidden = true;
          $('app').hidden = false;
          loadAll();
        }).catch(function () {
          $('loginErr').hidden = false;
          $('loginErr').textContent = t('admin.login.error');
        });
      };
    } else {
      $('app').hidden = false;
      loadAll();
    }

    document.addEventListener('fh:lang', function () { render(); });
  }

  boot();
})();
