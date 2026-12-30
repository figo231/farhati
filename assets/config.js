/* ============================================================
   إعدادات التطبيق — المفتاح الوحيد اللي بيغيّر وضع التشغيل
   ============================================================ */
window.FH_CONFIG = {
  /* 'stub' = ديمو كامل من غير أي حساب (البيانات على السيرفر المحلي أو في المتصفح)
     'supabase' = الوضع الحقيقي: نفس الاستدعاءات، بس على Supabase */
  mode: 'stub',

  /* في وضع supabase بس. المفتاح ده publishable/anon — مش سري، والـ RLS هي اللي بتحمي.
     ممنوع تحط service_role هنا. */
  supabaseUrl: '',
  supabaseAnonKey: '',
  storageBucket: 'invitation-media',

  site: {
    nameAr: 'فرحتي',
    nameEn: 'Farhati',
    domain: 'farhati.app',           // للعرض بس
    whatsapp: '+201000000000',       // رقم تجريبي — بيتغيّر من هنا
    email: 'hello@farhati.app'
  },

  /* حد أقصى للميديا في الديمو (بايت) */
  limits: { photo: 1.6 * 1024 * 1024, video: 8 * 1024 * 1024, galleryMax: 8 }
};
