/* أدوات مشتركة: تحويل الأسماء للينك، تنسيق التاريخ، حماية النص */
window.FH = (function () {
  var MAP = {
    'ا':'a','أ':'a','إ':'e','آ':'a','ٱ':'a','ب':'b','ت':'t','ث':'th','ج':'g','ح':'h','خ':'kh',
    'د':'d','ذ':'z','ر':'r','ز':'z','س':'s','ش':'sh','ص':'s','ض':'d','ط':'t','ظ':'z','ع':'a',
    'غ':'gh','ف':'f','ق':'k','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'o','ي':'e','ى':'a',
    'ة':'a','ئ':'e','ؤ':'o','ء':'','\u064B':'','\u064C':'','\u064D':'','\u064E':'','\u064F':'','\u0650':'','\u0651':'','\u0652':''
  };

  function translit(text) {
    var out = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      out += (MAP[ch] !== undefined ? MAP[ch] : ch);
    }
    return out;
  }

  function slugify(text) {
    return translit(String(text || ''))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .replace(/-{2,}/g, '-')
      .slice(0, 40);
  }

  function slugFromNames(groom, bride) {
    var a = slugify(String(groom || '').trim().split(/\s+/)[0] || '');
    var b = slugify(String(bride || '').trim().split(/\s+/)[0] || '');
    var base = [a, b].filter(Boolean).join('-');
    return base || 'wedding';
  }

  function toDate(iso) {
    var d = new Date(iso);
    return isNaN(d.getTime()) ? null : d;
  }

  function fmt(iso, tz, opts) {
    var d = toDate(iso);
    if (!d) return '';
    try {
      return new Intl.DateTimeFormat('ar-EG-u-nu-latn', Object.assign({
        timeZone: tz || 'Africa/Cairo'
      }, opts || {})).format(d);
    } catch (e) {
      return d.toLocaleString('ar-EG');
    }
  }

  function fmtDateAr(iso, tz) {
    return fmt(iso, tz, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function fmtDateLatin(iso, tz) {
    return fmt(iso, tz, { day: 'numeric', month: 'long', year: 'numeric', digits: 'latin' });
  }
  function fmtTime(iso, tz) {
    return fmt(iso, tz, { hour: 'numeric', minute: '2-digit', digits: 'latin' });
  }

  function arNum(n, pad) {
    var s = String(n);
    if (pad) s = (s.length < pad ? new Array(pad - s.length + 1).join('0') : '') + s;
    return s.replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  function fmtTimeAr(iso, tz) {
    return fmt(iso, tz, { hour: 'numeric', minute: '2-digit' });
  }

  function fmtIn(locale, iso, tz, opts) {
    var d = toDate(iso);
    if (!d) return '';
    try {
      return new Intl.DateTimeFormat(locale, Object.assign({ timeZone: tz || 'Africa/Cairo' }, opts || {})).format(d);
    } catch (e) { return d.toLocaleString(locale); }
  }

  function fmtDateEn(iso, tz) {
    return fmtIn('en-GB', iso, tz, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function fmtTimeEn(iso, tz) {
    return fmtIn('en-GB', iso, tz, { hour: '2-digit', minute: '2-digit', hour12: true });
  }
  function fmtDateShort(iso, tz, lang) {
    return fmtIn(lang === 'en' ? 'en-GB' : 'ar-EG', iso, tz, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function cityName(tz, en) {
    tz = tz || 'Africa/Cairo';
    var map = { 'Africa/Cairo': { ar: 'القاهرة', en: 'Cairo' }, 'Africa/Alexandria': { ar: 'الإسكندرية', en: 'Alexandria' } };
    return map[tz] ? (en ? map[tz].en : map[tz].ar) : tz.split('/').pop().replace(/_/g, ' ');
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function uid(prefix) {
    var s = Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
    return (prefix || 'evt') + '_' + s;
  }

  function digits(s) { return String(s || '').replace(/[^\d]/g, ''); }

  /* تصغير صورة قبل الرفع — بيرجّع Blob */
  function compressToBlob(file, maxW, quality) {
    return new Promise(function (resolve, reject) {
      if (!/^image\//.test(file.type) || /svg/.test(file.type)) { resolve(file); return; }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var scale = Math.min(1, (maxW || 1600) / img.width);
        var w = Math.round(img.width * scale), h = Math.round(img.height * scale);
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        c.toBlob(function (blob) { blob ? resolve(blob) : reject(new Error('compress failed')); },
                 file.type === 'image/png' ? 'image/png' : 'image/jpeg', quality || 0.8);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('bad image')); };
      img.src = url;
    });
  }

  return {
    compressToBlob: compressToBlob,
    slugify: slugify,
    slugFromNames: slugFromNames,
    fmtDateAr: fmtDateAr,
    fmtDateLatin: fmtDateLatin,
    fmtTime: fmtTime,
    fmtTimeAr: fmtTimeAr,
    fmtDateEn: fmtDateEn,
    fmtTimeEn: fmtTimeEn,
    fmtDateShort: fmtDateShort,
    arNum: arNum,
    cityName: cityName,
    esc: esc,
    uid: uid,
    digits: digits,
    pad2: pad2,
    toDate: toDate
  };
})();
