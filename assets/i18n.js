/* ============================================================
   الترجمة — عربي افتراضي، إنجليزي كامل
   الاستخدام: data-i18n="key" / data-i18n-ph="key" / data-i18n-html="key"
   ============================================================ */
(function () {
  var DICT = {
    ar: {
      'common.lang': 'English',
      'common.loading': 'لحظة…',
      'common.save': 'حفظ',
      'common.cancel': 'إلغاء',
      'common.delete': 'حذف',
      'common.close': 'إغلاق',
      'common.copy': 'نسخ',
      'common.copied': 'اتنسخ',
      'common.open': 'فتح',
      'common.edit': 'تعديل',
      'common.search': 'بحث',
      'common.optional': 'اختياري',
      'common.required': 'مطلوب',
      'common.back': 'رجوع',
      'common.none': 'بدون',

      'nav.templates': 'القوالب',
      'nav.features': 'المميزات',
      'nav.how': 'إزاي بيشتغل',
      'nav.contact': 'تواصل معانا',
      'nav.cta': 'ابدأ دعوتك',
      'nav.admin': 'لوحة التحكم',

      'hero.kicker': 'دعوات إلكترونية بتفتح على أي موبايل',
      'hero.title': 'دعوة فرحك… على لينك واحد',
      'hero.sub': 'اختار ستايل، اكتب الأسماء والميعاد، وابعت لينك بيفتح عند كل الناس — بصورة، عدّاد، وخريطة، ورد حضور الضيوف بيوصلك لوحده.',
      'hero.cta1': 'شوف القوالب',
      'hero.cta2': 'اتكلم معانا واتساب',
      'hero.note': 'مفيش تطبيق يتحمّل. مفيش تسجيل للضيوف. لينك واحد وخلاص.',
      'hero.badge': 'معاينة حقيقية — جرّب اسكرول جوه الموبايل',

      'gallery.title': 'القوالب',
      'gallery.sub': 'سبعة تصميمات، كل واحد ليه شخصيته. الضغط على «معاينة» بيفتح دعوة شغالة بكل تفاصيلها.',
      'gallery.preview': 'معاينة',
      'gallery.use': 'استخدم القالب',

      'cat.title': 'لكل مناسبة',
      'cat.weddings': 'أفراح',
      'cat.engagements': 'خطوبة',
      'cat.birthdays': 'أعياد ميلاد',
      'cat.anniversaries': 'ذكري جواز',
      'cat.graduations': 'تخرج',
      'cat.other': 'أي مناسبة',

      'feat.title': 'إيه اللي بيميّز الدعوة',
      'feat.1.t': 'لينك ثابت للأبد',
      'feat.1.d': 'لينك الدعوة مبيتغيرش ومبيتقفلش ومبيتنسخش. تعدّل أي حاجة واللينك زي ما هو.',
      'feat.2.t': 'ردود الحضور',
      'feat.2.d': 'الضيف يكتب اسمه ويقول جاي ولا لأ، والرد بيوصلك في لوحة التحكم فورًا.',
      'feat.3.t': 'صور وفيديو',
      'feat.3.d': 'غاليري صور، وفيديو اختياري، وصورة غلاف — كلها بتترفع من الموبايل.',
      'feat.4.t': 'موسيقى وعدّاد',
      'feat.4.d': 'موسيقى خلفية تشتغل بزرار، وعدّاد تنازلي لحد يوم الفرح.',
      'feat.5.t': 'خريطة واتجاهات',
      'feat.5.d': 'زرار واحد بيفتح المكان على خرائط جوجل، ومكتوب العنوان كامل.',
      'feat.6.t': 'عربي وإنجليزي',
      'feat.6.d': 'الدعوة بتفتح بالعربي RTL أو بالإنجليزي LTR، حسب اختيار الضيف.',

      'how.title': 'إزاي بيشتغل',
      'how.1.t': 'اختار القالب',
      'how.1.d': 'سبعة تصميمات جاهزة، وكل واحد بيتظبط بالأسماء والألوان.',
      'how.2.t': 'املأ التفاصيل',
      'how.2.d': 'الأسماء، الميعاد، المكان، الصور، والرسالة — ومعاينة قبل النشر.',
      'how.3.t': 'ابعت اللينك',
      'how.3.d': 'لينك واحد على واتساب. بيفتح عند أي حد، وردود الحضور بتوصلك.',

      'contact.title': 'عندك سؤال أو مناسبة قريبة؟',
      'contact.sub': 'ابعتلنا على واتساب وهنعملك الدعوة جاهزة قبل الميعاد.',
      'contact.whatsapp': 'واتساب',
      'contact.email': 'إيميل',
      'footer.rights': 'كل الحقوق محفوظة',
      'footer.made': 'اتعمل بحب في مصر',

      /* ---------- لوحة التحكم ---------- */
      'admin.title': 'لوحة التحكم',
      'admin.owner': 'للمالك بس',
      'admin.login.title': 'دخول المالك',
      'admin.login.sub': 'الدخول بإيميل وكلمة سر المالك. مفيش حسابات للعملاء.',
      'admin.login.email': 'الإيميل',
      'admin.login.password': 'كلمة السر',
      'admin.login.submit': 'دخول',
      'admin.login.error': 'الإيميل أو كلمة السر غلط',
      'admin.login.stub': 'وضع الديمو — الدخول متخطّي. البيانات محلية على الجهاز.',
      'admin.logout': 'خروج',

      'admin.nav.invitations': 'الدعوات',
      'admin.nav.fonts': 'الخطوط',
      'admin.fonts.title': 'مكتبة الخطوط',
      'admin.fonts.sub': '20 عائلة عربية + 20 إنجليزية، كلها WOFF2 مستضافة مع الموقع — مفيش أي طلب لخطوط من بره.',
      'admin.fonts.arabic': 'خطوط عربية',
      'admin.fonts.english': 'خطوط إنجليزية',
      'admin.fonts.italic': 'مائل',
      'admin.fonts.licence': 'كل الخطوط برخصة SIL Open Font License 1.1 — نص كل ترخيص في assets/fonts/licenses والفهرس في FONTS.md',
      'admin.nav.clients': 'العملاء',
      'admin.nav.templates': 'القوالب',
      'admin.nav.back': 'الموقع',

      'admin.inv.new': 'دعوة جديدة',
      'admin.inv.search': 'ابحث باسم العميل أو الأسماء أو اللينك…',
      'admin.inv.filter.all': 'الكل',
      'admin.inv.filter.live': 'منشورة',
      'admin.inv.filter.off': 'موقوفة',
      'admin.inv.empty': 'مفيش دعوات مطابقة.',
      'admin.inv.empty.hint': 'ابدأ بدعوة جديدة.',
      'admin.inv.col.client': 'العميل',
      'admin.inv.col.event': 'المناسبة',
      'admin.inv.col.date': 'الميعاد',
      'admin.inv.col.template': 'القالب',
      'admin.inv.col.status': 'الحالة',
      'admin.inv.col.actions': 'إجراءات',
      'admin.inv.status.live': 'منشورة',
      'admin.inv.status.off': 'موقوفة',
      'admin.inv.copy': 'انسخ اللينك',
      'admin.inv.deactivate': 'إيقاف',
      'admin.inv.activate': 'تنشيط',

      'admin.editor.new': 'دعوة جديدة',
      'admin.editor.edit': 'تعديل الدعوة',
      'admin.editor.client': 'العميل',
      'admin.editor.client.new': 'عميل جديد',
      'admin.editor.client.name': 'اسم العميل',
      'admin.editor.client.phone': 'رقم الموبايل',
      'admin.editor.event': 'نوع المناسبة',
      'admin.editor.template': 'القالب',
      'admin.editor.names': 'الأسماء',
      'admin.editor.name1': 'الاسم الأول (العريس / صاحب المناسبة)',
      'admin.editor.name2': 'الاسم التاني (العروسة) — اختياري',
      'admin.editor.tagline': 'الجملة الافتتاحية',
      'admin.editor.date': 'التاريخ والوقت',
      'admin.editor.venue': 'المكان',
      'admin.editor.address': 'العنوان',
      'admin.editor.map': 'لينك خرائط جوجل',
      'admin.editor.message': 'رسالة للضيوف',
      'admin.editor.cover': 'صورة الغلاف',
      'admin.editor.gallery': 'غاليري الصور',
      'admin.editor.video': 'فيديو (اختياري)',
      'admin.editor.music': 'موسيقى خلفية',
      'admin.editor.music.url': 'لينك ملف mp3',
      'admin.editor.slug': 'لينك الدعوة (ثابت)',
      'admin.editor.slug.hint': 'بيتولد مرة واحدة ومبيتغيرش بعد كده.',
      'admin.editor.publish': 'نشر',
      'admin.editor.unpublish': 'إيقاف',
      'admin.editor.saved': 'اتحفظت',
      'admin.editor.saving': 'بيحفظ…',
      'admin.editor.error': 'حصلت مشكلة في الحفظ',
      'admin.editor.upload': 'ارفع',
      'admin.editor.preview': 'معاينة',
      'admin.editor.device.mobile': 'موبايل',
      'admin.editor.device.desktop': 'كمبيوتر',
      'admin.editor.hint.publish': 'الدعوة مش هتفتح للناس غير بعد النشر.',

      'admin.clients.new': 'عميل جديد',
      'admin.clients.search': 'ابحث بالاسم أو الموبايل…',
      'admin.clients.empty': 'مفيش عملاء.',
      'admin.clients.col.name': 'الاسم',
      'admin.clients.col.phone': 'الموبايل',
      'admin.clients.col.count': 'عدد الدعوات',
      'admin.clients.col.status': 'الحالة',
      'admin.clients.status.active': 'نشط',
      'admin.clients.status.off': 'موقوف',
      'admin.clients.deactivate': 'إيقاف',
      'admin.clients.activate': 'تنشيط',

      'admin.templates.title': 'القوالب المتاحة',
      'admin.templates.sub': 'اختار القالب من هنا أو من داخل الدعوة.',


      'toast.copied': 'اللينك اتنسخ',
      'toast.saved': 'اتحفظ',
      'toast.published': 'الدعوة اتنشرت',
      'toast.unpublished': 'الدعوة اتوقفت',
      'toast.error': 'حصلت مشكلة، جرّب تاني',

      /* ---------- صفحة الدعوة ---------- */
      'invite.open': 'افتح الدعوة',
      'invite.open.hint': 'اضغط عشان تفتح',
      'invite.kicker': 'دعوة',
      'invite.and': 'و',
      'invite.tagline': 'يتشرفان بدعوتكم لحضور حفل زفافهما',
      'invite.days': 'يوم',
      'invite.hours': 'ساعة',
      'invite.minutes': 'دقيقة',
      'invite.seconds': 'ثانية',
      'invite.when': 'الميعاد',
      'invite.place': 'المكان',
      'invite.map': 'افتح الموقع على الخريطة',
      'invite.explore': 'استكشف تفاصيل الدعوة',
      'invite.follow': 'تابعنا على انستجرام',
      'invite.galleryMedia': 'صور وفيديو',
      'invite.gallery': 'صور',
      'invite.video': 'فيديو',
      'invite.message': 'رسالة',
      'invite.calendar.heading': 'ضيف الفرح على تقويمك',
      'invite.calendar.note': 'التذكير بيظهر في تقويمك انت — التطبيق مش بيبعت إشعارات بعد ما تسيب الصفحة.',
      'invite.calendar.ics': 'حمّل ملف التقويم (.ics)',
      'invite.calendar.google': 'أضف على Google Calendar',
      'invite.celebrated': 'كان يوم جميل… سعدنا إننا احتفلنا معاكم 🤍',
      'invite.closing': 'في انتظاركم',
      'invite.notfound.title': 'الدعوة مش متاحة',
      'invite.notfound.body': 'اللينك ده متوقف أو مش موجود. لو المفروض تشوف الدعوة، اطلب من صاحبها لينك جديد.',
      'invite.music.play': 'شغّل الموسيقى',
      'invite.music.pause': 'اقفل الموسيقى',
      'invite.loading': 'بنجهّز الدعوة…',
      'invite.error': 'حصلت مشكلة في تحميل الدعوة.'
    },

    en: {
      'common.lang': 'العربية',
      'common.loading': 'One moment…',
      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.delete': 'Delete',
      'common.close': 'Close',
      'common.copy': 'Copy',
      'common.copied': 'Copied',
      'common.open': 'Open',
      'common.edit': 'Edit',
      'common.search': 'Search',
      'common.optional': 'optional',
      'common.required': 'required',
      'common.back': 'Back',
      'common.none': 'None',

      'nav.templates': 'Templates',
      'nav.features': 'Features',
      'nav.how': 'How it works',
      'nav.contact': 'Contact',
      'nav.cta': 'Create your invitation',
      'nav.admin': 'Dashboard',

      'hero.kicker': 'Invitations that open on any phone',
      'hero.title': 'Your invitation, on one link',
      'hero.cta1': 'See templates',
      'hero.cta2': 'Chat on WhatsApp',
      'hero.note': 'No app to install. No guest sign-up. One link, done.',
      'hero.badge': 'A real invitation — scroll inside the phone',

      'gallery.title': 'Templates',
      'gallery.sub': 'Seven designs, each with its own character. Preview opens a working invitation.',
      'gallery.preview': 'Preview',
      'gallery.use': 'Use template',

      'cat.title': 'For every occasion',
      'cat.weddings': 'Weddings',
      'cat.engagements': 'Engagements',
      'cat.birthdays': 'Birthdays',
      'cat.anniversaries': 'Anniversaries',
      'cat.graduations': 'Graduations',
      'cat.other': 'Anything',

      'feat.title': 'What the invitation does',
      'feat.1.t': 'A permanent link',
      'feat.1.d': 'The link never changes, never expires and is never reused. Edit anything and the link stays the same.',
      'feat.2.t': 'Guest replies',
      'feat.2.d': 'A guest writes their name and says yes or no. The reply lands in your dashboard immediately.',
      'feat.3.t': 'Photos and video',
      'feat.3.d': 'A photo gallery, an optional video and a cover image — all uploaded from your phone.',
      'feat.4.t': 'Music and countdown',
      'feat.4.d': 'Background music with a play button, and a live countdown to the day.',
      'feat.5.t': 'Map and directions',
      'feat.5.d': 'One button opens the venue in Google Maps, with the full address written out.',
      'feat.6.t': 'Arabic and English',
      'feat.6.d': 'The invitation opens in Arabic (RTL) or English (LTR), whichever the guest prefers.',

      'how.title': 'How it works',
      'how.1.t': 'Pick a template',
      'how.1.d': 'Seven ready designs, tuned to the names and the colours.',
      'how.2.t': 'Fill the details',
      'how.2.d': 'Names, date, venue, photos and message — with a preview before you publish.',
      'how.3.t': 'Send the link',
      'how.3.d': 'One link on WhatsApp. It opens for anyone, and replies come back to you.',

      'contact.title': 'A question, or a date coming up?',
      'contact.sub': 'Message us on WhatsApp and we will have your invitation ready in time.',
      'contact.whatsapp': 'WhatsApp',
      'contact.email': 'Email',
      'footer.rights': 'All rights reserved',
      'footer.made': 'Made with love in Egypt',

      'admin.title': 'Dashboard',
      'admin.owner': 'Owner only',
      'admin.login.title': 'Owner sign-in',
      'admin.login.sub': 'Sign in with the owner email and password. No client accounts.',
      'admin.login.email': 'Email',
      'admin.login.password': 'Password',
      'admin.login.submit': 'Sign in',
      'admin.login.error': 'Wrong email or password',
      'admin.login.stub': 'Demo mode — sign-in skipped. Data is local to this machine.',
      'admin.logout': 'Sign out',

      'admin.nav.invitations': 'Invitations',
      'admin.nav.fonts': 'Fonts',
      'admin.fonts.title': 'Font library',
      'admin.fonts.sub': '20 Arabic + 20 English families, all WOFF2 self-hosted with the site — no external font requests.',
      'admin.fonts.arabic': 'Arabic families',
      'admin.fonts.english': 'English families',
      'admin.fonts.italic': 'italic',
      'admin.fonts.licence': 'All families are under the SIL Open Font License 1.1 — full texts in assets/fonts/licenses, index in FONTS.md',
      'admin.nav.clients': 'Clients',
      'admin.nav.templates': 'Templates',
      'admin.nav.back': 'Website',

      'admin.inv.new': 'New invitation',
      'admin.inv.search': 'Search by client, names or slug…',
      'admin.inv.filter.all': 'All',
      'admin.inv.filter.live': 'Published',
      'admin.inv.filter.off': 'Deactivated',
      'admin.inv.empty': 'No matching invitations.',
      'admin.inv.empty.hint': 'Start with a new invitation.',
      'admin.inv.col.client': 'Client',
      'admin.inv.col.event': 'Event',
      'admin.inv.col.date': 'Date',
      'admin.inv.col.template': 'Template',
      'admin.inv.col.status': 'Status',
      'admin.inv.col.actions': 'Actions',
      'admin.inv.status.live': 'Published',
      'admin.inv.status.off': 'Deactivated',
      'admin.inv.copy': 'Copy link',
      'admin.inv.deactivate': 'Deactivate',
      'admin.inv.activate': 'Reactivate',

      'admin.editor.new': 'New invitation',
      'admin.editor.edit': 'Edit invitation',
      'admin.editor.client': 'Client',
      'admin.editor.client.new': 'New client',
      'admin.editor.client.name': 'Client name',
      'admin.editor.client.phone': 'Phone',
      'admin.editor.event': 'Occasion',
      'admin.editor.template': 'Template',
      'admin.editor.names': 'Names',
      'admin.editor.name1': 'First name (groom / celebrant)',
      'admin.editor.name2': 'Second name (bride) — optional',
      'admin.editor.tagline': 'Opening line',
      'admin.editor.date': 'Date and time',
      'admin.editor.venue': 'Venue',
      'admin.editor.address': 'Address',
      'admin.editor.map': 'Google Maps link',
      'admin.editor.message': 'Message to guests',
      'admin.editor.cover': 'Cover photo',
      'admin.editor.gallery': 'Photo gallery',
      'admin.editor.video': 'Video (optional)',
      'admin.editor.music': 'Background music',
      'admin.editor.music.url': 'mp3 file URL',
      'admin.editor.slug': 'Invitation link (permanent)',
      'admin.editor.slug.hint': 'Generated once and never changed.',
      'admin.editor.publish': 'Publish',
      'admin.editor.unpublish': 'Deactivate',
      'admin.editor.saved': 'Saved',
      'admin.editor.saving': 'Saving…',
      'admin.editor.error': 'Could not save',
      'admin.editor.upload': 'Upload',
      'admin.editor.preview': 'Preview',
      'admin.editor.device.mobile': 'Phone',
      'admin.editor.device.desktop': 'Desktop',
      'admin.editor.hint.publish': 'The invitation stays closed to guests until you publish it.',

      'admin.clients.new': 'New client',
      'admin.clients.search': 'Search by name or phone…',
      'admin.clients.empty': 'No clients yet.',
      'admin.clients.col.name': 'Name',
      'admin.clients.col.phone': 'Phone',
      'admin.clients.col.count': 'Invitations',
      'admin.clients.col.status': 'Status',
      'admin.clients.status.active': 'Active',
      'admin.clients.status.off': 'Deactivated',
      'admin.clients.deactivate': 'Deactivate',
      'admin.clients.activate': 'Reactivate',

      'admin.templates.title': 'Available templates',
      'admin.templates.sub': 'Pick a template here or inside the invitation.',


      'toast.copied': 'Link copied',
      'toast.saved': 'Saved',
      'toast.published': 'Invitation published',
      'toast.unpublished': 'Invitation deactivated',
      'toast.error': 'Something went wrong, try again',

      'invite.open': 'Open invitation',
      'invite.open.hint': 'Tap to open',
      'invite.kicker': 'Invitation',
      'invite.and': 'and',
      'invite.tagline': 'request the pleasure of your company at their wedding celebration',
      'invite.days': 'days',
      'invite.hours': 'hours',
      'invite.minutes': 'minutes',
      'invite.seconds': 'seconds',
      'invite.when': 'When',
      'invite.place': 'Where',
      'invite.map': 'Open in Maps',
      'invite.explore': 'Explore the invitation',
      'invite.follow': 'Follow us on Instagram',
      'invite.galleryMedia': 'Photos & video',
      'invite.gallery': 'Photos',
      'invite.video': 'Video',
      'invite.message': 'A message',
      'invite.calendar.heading': 'Save the date',
      'invite.calendar.note': 'The reminder lives in your own calendar — we do not send notifications after you leave this page.',
      'invite.calendar.ics': 'Download calendar file (.ics)',
      'invite.calendar.google': 'Add to Google Calendar',
      'invite.celebrated': 'What a day… thank you for celebrating with us 🤍',
      'invite.closing': 'See you there',
      'invite.notfound.title': 'This invitation is not available',
      'invite.notfound.body': 'This link is deactivated or does not exist. If you should be seeing it, ask the host for a new link.',
      'invite.music.play': 'Play music',
      'invite.music.pause': 'Pause music',
      'invite.loading': 'Preparing the invitation…',
      'invite.error': 'Could not load the invitation.'
    }
  };

  var current = 'ar';

  function t(key) {
    var pack = DICT[current] || DICT.ar;
    return pack[key] !== undefined ? pack[key] : (DICT.ar[key] !== undefined ? DICT.ar[key] : key);
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    root.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    root.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    root.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    root.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
  }

  function setLang(lang, root) {
    current = (lang === 'en') ? 'en' : 'ar';
    document.documentElement.lang = current;
    document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('fh.lang', current); } catch (e) {}
    apply(root || document);
    document.dispatchEvent(new CustomEvent('fh:lang', { detail: { lang: current } }));
  }

  function init() {
    var saved = 'ar';
    try { saved = localStorage.getItem('fh.lang') || 'ar'; } catch (e) {}
    current = saved === 'en' ? 'en' : 'ar';
    document.documentElement.lang = current;
    document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
    apply(document);
    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.textContent = t('common.lang');
      btn.addEventListener('click', function () {
        setLang(current === 'ar' ? 'en' : 'ar');
        document.querySelectorAll('[data-lang-toggle]').forEach(function (b) { b.textContent = t('common.lang'); });
      });
    });
  }

  window.i18n = { t: t, setLang: setLang, init: init, apply: apply, lang: function () { return current; } };
})();
