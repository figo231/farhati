/* ============================================================
   مكتبة الخطوط — سجل واحد بيستخدمه الاستوديو ولوحة التحكم
   كل عائلة: أوزان متاحة + الاستخدام المقترح + بديل احتياطي
   الملفات ذاتية الاستضافة في assets/fonts/ (WOFF2) — مفيش أي طلب خارجي
   ============================================================ */
(function () {
  var FONTS = [
    /* ---------- عربي ---------- */
    { id: 'amiri', file: 'amiri',        family: 'Amiri',                script: 'ar', weights: [400, 700],      use: 'names',    labelAr: 'أميري',              labelEn: 'Amiri',              fallback: 'serif',     pairing: ['cormorant-garamond'] },
    { id: 'alexandria', file: 'alexandria',   family: 'Alexandria',           script: 'ar', weights: [300, 500, 700], use: 'headings', labelAr: 'الإسكندرية',          labelEn: 'Alexandria',         fallback: 'sans-serif', pairing: ['dm-sans', 'manrope'] },
    { id: 'plex-arabic', file: 'ibm-plex-sans-arabic',  family: 'IBM Plex Sans Arabic', script: 'ar', weights: [300, 400, 600], use: 'body',     labelAr: 'IBM بلكس عربي',      labelEn: 'IBM Plex Sans Arabic', fallback: 'sans-serif', pairing: ['montserrat'] },
    { id: 'noto-naskh', file: 'noto-naskh-arabic',   family: 'Noto Naskh Arabic',    script: 'ar', weights: [400, 700],      use: 'names',    labelAr: 'نوتو نسخ',           labelEn: 'Noto Naskh Arabic',  fallback: 'serif',     pairing: ['playfair-display'] },

    /* ---------- إنجليزي ---------- */
    { id: 'cormorant-garamond', file: 'cormorant-garamond', family: 'Cormorant Garamond', script: 'en', weights: [300, 400, 600], use: 'names',    labelAr: 'كورمورانت جاراموند', labelEn: 'Cormorant Garamond', fallback: 'serif',      pairing: ['amiri'] },
    { id: 'playfair-display', file: 'playfair-display',   family: 'Playfair Display',   script: 'en', weights: [400, 600, 700], use: 'headings', labelAr: 'بلايفير',            labelEn: 'Playfair Display',   fallback: 'serif',      pairing: ['noto-naskh'] },
    { id: 'montserrat', file: 'montserrat',         family: 'Montserrat',         script: 'en', weights: [300, 400, 600], use: 'buttons',  labelAr: 'مونتسيرات',          labelEn: 'Montserrat',         fallback: 'sans-serif', pairing: ['plex-arabic'] },
    { id: 'dm-sans', file: 'dm-sans',            family: 'DM Sans',            script: 'en', weights: [400, 500, 700], use: 'body',     labelAr: 'دي إم سانس',         labelEn: 'DM Sans',            fallback: 'sans-serif', pairing: ['alexandria'] }
  ];

  /* الأزواج الجاهزة: كل زوج = عربي + إنجليزي بيتكملوا */
  var PAIRINGS = {
    luxury:  { ar: 'amiri',       en: 'cormorant-garamond', labelAr: 'فاخر كلاسيك',  labelEn: 'Classic luxury' },
    modern:  { ar: 'alexandria',  en: 'dm-sans',            labelAr: 'حديث',         labelEn: 'Modern' },
    elegant: { ar: 'noto-naskh',  en: 'playfair-display',   labelAr: 'أنيق تقليدي',  labelEn: 'Traditional elegant' },
    minimal: { ar: 'plex-arabic', en: 'montserrat',         labelAr: 'مينيمال',      labelEn: 'Minimal' }
  };

  var SLOTS = ['names', 'headings', 'sectionHeadings', 'body', 'buttons'];

  function byId(id) {
    for (var i = 0; i < FONTS.length; i++) if (FONTS[i].id === id) return FONTS[i];
    return null;
  }

  function cssStack(id, weight) {
    var f = byId(id);
    if (!f) return "'Cairo', sans-serif";
    return "'" + f.family + "', " + f.fallback;
  }

  /* تيبوغرافي دعوة: لكل خانة عائلة + وزن + حجم + ارتفاع سطر + تباعد حروف + محاذاة */
  function defaultTypography(pairingKey) {
    var pair = PAIRINGS[pairingKey] || PAIRINGS.luxury;
    return {
      pairing: pairingKey || 'luxury',
      names:    { font: pair.ar, weight: 700, size: 52, lineHeight: 1.25, tracking: 0, align: 'center', latinFont: pair.en },
      headings: { font: pair.ar, weight: 500, size: 26, lineHeight: 1.5, tracking: 0, align: 'center', latinFont: pair.en },
      sectionHeadings: { font: 'plex-arabic', weight: 600, size: 11, lineHeight: 1.6, tracking: 0.3, align: 'center', latinFont: 'montserrat' },
      body:     { font: 'plex-arabic', weight: 400, size: 15, lineHeight: 2, tracking: 0, align: 'center', latinFont: 'dm-sans' },
      buttons:  { font: 'plex-arabic', weight: 600, size: 13, lineHeight: 1.4, tracking: 0.02, align: 'center', latinFont: 'montserrat' }
    };
  }

  /* الأوزان المطلوبة فعليًا لدعوة واحدة — عشان الصفحة تحمّل اللي بتستخدمه بس */
  function usedFamilies(typography) {
    var set = {};
    if (!typography) return [];
    SLOTS.forEach(function (slot) {
      var s = typography[slot];
      if (!s) return;
      if (s.font) set[s.font] = true;
      if (s.latinFont) set[s.latinFont] = true;
    });
    return Object.keys(set).filter(byId);
  }

  /* بناء @font-face المطلوبة بس، من ملفات assets/fonts/ */
  function facesFor(families) {
    var out = [];
    (families || []).forEach(function (id) {
      var f = byId(id);
      if (!f) return;
      f.weights.forEach(function (w) {
        var subset = f.script === 'ar' ? 'arabic' : 'latin';
        out.push("@font-face{font-family:'" + f.family + "';font-style:normal;font-weight:" + w +
          ";font-display:swap;src:url('assets/fonts/" + f.file + "-" + w + "-" + subset + ".woff2') format('woff2');}");
      });
    });
    return out.join('\n');
  }

  /* CSS variables من التيبوغرافي — الصفحة العامة بتستهلكها */
  function cssVars(typography) {
    if (!typography) return '';
    var v = [];
    SLOTS.forEach(function (slot) {
      var s = typography[slot];
      if (!s) return;
      v.push('--typo-' + slot + '-font:' + cssStack(s.font, s.weight));
      v.push('--typo-' + slot + '-latin:' + cssStack(s.latinFont || s.font, s.weight));
      v.push('--typo-' + slot + '-weight:' + (s.weight || 400));
      v.push('--typo-' + slot + '-size:' + (s.size || 15) + 'px');
      v.push('--typo-' + slot + '-lh:' + (s.lineHeight || 1.8));
      v.push('--typo-' + slot + '-track:' + (s.tracking || 0) + 'em');
      v.push('--typo-' + slot + '-align:' + (s.align || 'center'));
    });
    return '.inv-page{' + v.join(';') + '}';
  }

  window.FH_FONTS = {
    FONTS: FONTS,
    PAIRINGS: PAIRINGS,
    SLOTS: SLOTS,
    byId: byId,
    cssStack: cssStack,
    defaultTypography: defaultTypography,
    usedFamilies: usedFamilies,
    facesFor: facesFor,
    cssVars: cssVars
  };
})();
