/* ============================================================
   الأقسام — مصدر الحقيقة الوحيد للدعوة
   سجل الدعوة فيه sections: [{ id, type, props, hidden }]
   نفس المصفوفة بتترسم في الصفحة العامة، وبتتعدل في الوضع السريع والاستوديو.
   ============================================================ */
(function () {
  var TYPES = {
    hero: {
      labelAr: 'الأسماء والتاريخ', labelEn: 'Names & date', icon: '✦',
      defaults: { showTagline: true },
      fields: [{ key: 'showTagline', labelAr: 'الجملة الافتتاحية', labelEn: 'Opening line', type: 'bool' }]
    },
    countdown: {
      labelAr: 'العدّاد التنازلي', labelEn: 'Countdown', icon: '◷',
      defaults: {},
      fields: []
    },
    cover: {
      labelAr: 'صورة الغلاف', labelEn: 'Cover photo', icon: '▣',
      defaults: {},
      fields: []
    },
    details: {
      labelAr: 'المكان والخريطة', labelEn: 'Venue & map', icon: '⌖',
      defaults: { heading: '' },
      fields: [{ key: 'heading', labelAr: 'عنوان القسم', labelEn: 'Section heading', type: 'text' }]
    },
    gallery: {
      labelAr: 'غاليري الصور', labelEn: 'Photo gallery', icon: '❏',
      defaults: { heading: '' },
      fields: [{ key: 'heading', labelAr: 'عنوان القسم', labelEn: 'Section heading', type: 'text' }]
    },
    video: {
      labelAr: 'فيديو', labelEn: 'Video', icon: '▶',
      defaults: { heading: '' },
      fields: [{ key: 'heading', labelAr: 'عنوان القسم', labelEn: 'Section heading', type: 'text' }]
    },
    message: {
      labelAr: 'رسالة للضيوف', labelEn: 'Message', icon: '❝',
      defaults: { heading: '' },
      fields: [{ key: 'heading', labelAr: 'عنوان القسم', labelEn: 'Section heading', type: 'text' }]
    },
    calendar: {
      labelAr: 'أضف إلى التقويم', labelEn: 'Add to calendar', icon: '▤',
      defaults: { heading: '', showGoogle: true },
      fields: [
        { key: 'heading', labelAr: 'عنوان القسم', labelEn: 'Section heading', type: 'text' },
        { key: 'showGoogle', labelAr: 'زرار جوجل كالندر', labelEn: 'Google Calendar button', type: 'bool' }
      ]
    },
    closing: {
      labelAr: 'الخاتمة', labelEn: 'Closing', icon: '❦',
      defaults: { text: '' },
      fields: [{ key: 'text', labelAr: 'نص الخاتمة', labelEn: 'Closing line', type: 'text' }]
    }
  };

  function newSection(type, props) {
    var def = TYPES[type] || TYPES.hero;
    return {
      id: 'sec_' + Math.random().toString(36).slice(2, 8),
      type: type,
      hidden: false,
      props: Object.assign({}, def.defaults, props || {})
    };
  }

  function defaultSections(order) {
    return (order || window.FH_DEFAULT_SECTIONS).map(function (t) { return newSection(t); });
  }

  window.FH_SECTIONS = {
    TYPES: TYPES,
    list: function () { return Object.keys(TYPES); },
    newSection: newSection,
    defaultSections: defaultSections,
    label: function (type, lang) {
      var d = TYPES[type];
      if (!d) return type;
      return lang === 'en' ? d.labelEn : d.labelAr;
    }
  };
})();
