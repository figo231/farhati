/* ============================================================
   بيانات الديمو — نفس شكل جداول Supabase
   ============================================================ */
window.FH_SEED = {
  clients: [
    { id: 'cl_yousef', name: 'يوسف المنشاوي', phone: '+201000000011', email: 'yousef@example.com', active: true, created_at: '2026-12-20T10:00:00Z' },
    { id: 'cl_ahmed', name: 'أحمد فتحي', phone: '+201000000012', email: 'ahmed@example.com', active: true, created_at: '2026-12-22T10:00:00Z' },
    { id: 'cl_mona', name: 'منى عبد الرحمن', phone: '+201000000013', email: 'mona@example.com', active: true, created_at: '2026-12-26T10:00:00Z' },
    { id: 'cl_karim', name: 'كريم شوقي', phone: '+201000000014', email: 'karim@example.com', active: false, created_at: '2026-12-27T10:00:00Z' }
  ],
  invitations: [
    {
      id: 'inv_yousef', client_id: 'cl_yousef', slug: 'yousef-salma', template_id: 'classic-romantic',
      event_type: 'wedding', name1: 'يوسف المنشاوي', name2: 'سلمى الشريف',
      name1_en: 'Yousef El-Menshawi', name2_en: 'Salma El-Sherif',
      tagline: '', starts_at: '2027-05-10T19:00:00+03:00', timezone: 'Africa/Cairo',
      venue: 'قاعة النيل بلازا — فندق سوفيتيل', address: 'كورنيش النيل، الجيزة، أمام مبنى الإذاعة',
      map_url: 'https://www.google.com/maps/search/?api=1&query=30.0150,31.2200',
      message: 'وجودكم هو أحلى هدية. الباب بيفتح ٧:٠٠ مساءً، والزفة ٩:٣٠.',
      cover_url: 'media/photo-1.jpg', video_url: '', music_url: '',
      music_enabled: false, published: true, reminder_hours: 24, duration_hours: 4,
      sections: null, theme: null,
      created_at: '2026-12-20T10:05:00Z', updated_at: '2026-12-29T18:00:00Z'
    },
    {
      id: 'inv_ahmed', client_id: 'cl_ahmed', slug: 'ahmed-menna', template_id: 'floral',
      event_type: 'wedding', name1: 'أحمد فتحي', name2: 'منة الله سامي',
      tagline: '', starts_at: '2027-04-02T20:00:00+02:00', timezone: 'Africa/Cairo',
      venue: 'قاعة الفيروز', address: 'شارع فوزي معاذ، سموحة، الإسكندرية',
      map_url: 'https://www.google.com/maps/search/?api=1&query=31.2156,29.9553',
      message: 'الفرح عائلي، والأطفال مرحّب بيهم.',
      cover_url: 'media/photo-2.jpg', video_url: '', music_url: '',
      music_enabled: false, published: true, reminder_hours: 48, duration_hours: 4,
      sections: null, theme: null,
      created_at: '2026-12-22T10:05:00Z', updated_at: '2026-12-28T12:00:00Z'
    },
    {
      id: 'inv_mona', client_id: 'cl_mona', slug: 'mona-birthday-30', template_id: 'gold-elegance',
      event_type: 'birthday', name1: 'منى', name2: '',
      tagline: '٣٠ سنة… واللي جاي أحلى',
      starts_at: '2027-02-14T20:30:00+02:00', timezone: 'Africa/Cairo',
      venue: 'رووف جاردن', address: '٦ شارع البطل أحمد عبد العزيز، المهندسين، الجيزة',
      map_url: '', message: 'تعالوا نحتفل سوا 🎈',
      cover_url: '', video_url: '', music_url: '',
      music_enabled: false, published: true, reminder_hours: 24, duration_hours: 3,
      sections: null, theme: null,
      created_at: '2026-12-26T10:05:00Z', updated_at: '2026-12-29T09:00:00Z'
    },
    {
      id: 'inv_karim', client_id: 'cl_karim', slug: 'karim-graduation', template_id: 'contemporary-arabic',
      event_type: 'graduation', name1: 'كريم شوقي', name2: '',
      tagline: 'بكالوريوس هندسة — جامعة القاهرة',
      starts_at: '2026-11-20T18:00:00+02:00', timezone: 'Africa/Cairo',
      venue: 'قاعة الاحتفالات الكبرى', address: 'جامعة القاهرة، الجيزة',
      map_url: '', message: 'شكرًا لكل اللي وقف معايا.',
      cover_url: '', video_url: '', music_url: '',
      music_enabled: false, published: false, reminder_hours: 24, duration_hours: 4,
      sections: null, theme: null,
      created_at: '2026-11-01T10:05:00Z', updated_at: '2026-11-25T09:00:00Z'
    }
  ],
  media: [
    { id: 'md_1', invitation_id: 'inv_yousef', kind: 'photo', url: 'media/photo-1.jpg', position: 0 },
    { id: 'md_2', invitation_id: 'inv_ahmed', kind: 'photo', url: 'media/photo-2.jpg', position: 0 }
  ],
};
