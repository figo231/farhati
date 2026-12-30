/* ============================================================
   حزمة القوالب — ستة قوالب، كل واحد "preset": ثيم + ترتيب أقسام
   القالب مش صفحة تانية: هو بس قيم أولية لسجل الدعوة.
   ============================================================ */
window.FH_TEMPLATES = [
  {
    id: 'royal-luxury',
    pairing: 'luxury',
    nameAr: 'ملكي فاخر',
    nameEn: 'Royal luxury',
    type: 'wedding',
    theme: {
      bg: '#0f1420', bg2: '#141b2b', ink: '#f2ece0', muted: '#a8a294', accent: '#d3b478',
      line: 'rgba(211,180,120,.30)', card: 'rgba(255,255,255,.03)', radius: '0px',
      display: "'Amiri', serif", body: "'Cairo', sans-serif", anim: 'fade'
    },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(120% 55% at 50% -8%, rgba(211,180,120,.22), transparent 62%)}
      .inv-page .names{color:#f6efe1}
      .inv-page .kicker{color:var(--accent);letter-spacing:.5em}
      .inv-page .frame{border:1px solid var(--accent);padding:10px;background:rgba(255,255,255,.02)}
      .inv-page .frame::after{inset:4px;border-color:rgba(211,180,120,.35)}
      .inv-page .countdown .cd{background:rgba(255,255,255,.03);border-color:rgba(211,180,120,.35)}
      .inv-page .countdown .cd b{color:#f6efe1}
      .inv-page .btn{border-color:var(--accent);color:var(--accent)}
      .inv-page .btn:hover{background:var(--accent);color:#0f1420}
    `,
    demo: { event_type: 'wedding', name1: 'محمود سيد', name2: 'دعاء حسن', starts_at: '2027-07-22T20:00:00+03:00', venue: 'قاعة جراند نايل', address: 'الزمالك، القاهرة', message: 'تشرفنا بحضوركم.' }
  },
  {
    id: 'classic-romantic',
    pairing: 'elegant',
    nameAr: 'كلاسيك رومانسي',
    nameEn: 'Classic romantic',
    type: 'wedding',
    theme: {
      bg: '#fbf3ef', bg2: '#f5e6e0', ink: '#3d2a2a', muted: '#9b7f7a', accent: '#b5766a',
      line: 'rgba(61,42,42,.14)', card: '#fffaf8', radius: '12px',
      display: "'Amiri', serif", body: "'Cairo', sans-serif", anim: 'rise'
    },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:
        radial-gradient(240px 240px at 8% 4%, rgba(190,150,140,.28), transparent 70%),
        radial-gradient(260px 260px at 96% 12%, rgba(160,175,150,.24), transparent 72%),
        radial-gradient(240px 240px at 12% 92%, rgba(200,160,150,.20), transparent 70%)}
      .inv-page .names{color:#5c3b38}
      .inv-page .rule span{border-radius:50%;transform:none;width:6px;height:6px;background:var(--accent);border:0}
      .inv-page .frame{border:0;padding:8px;background:#fff;box-shadow:0 10px 30px rgba(120,80,70,.12);border-radius:16px}
      .inv-page .frame::after{display:none}
      .inv-page .frame img{border-radius:10px}
      .inv-page .countdown .cd{border-radius:12px;background:#fff;border-color:#f0dcd6}
      .inv-page .btn{border-radius:999px}
    `,
    demo: { event_type: 'wedding', name1: 'يوسف المنشاوي', name2: 'سلمى الشريف', starts_at: '2027-05-10T19:00:00+03:00', venue: 'قاعة النيل بلازا', address: 'كورنيش النيل، الجيزة', message: 'وجودكم هو أحلى هدية.' }
  },
  {
    id: 'minimal-modern',
    pairing: 'minimal',
    nameAr: 'مينيمال حديث',
    nameEn: 'Minimal modern',
    type: 'wedding',
    theme: {
      bg: '#ffffff', bg2: '#f4f4f2', ink: '#111110', muted: '#8d8d88', accent: '#111110',
      line: 'rgba(17,17,16,.14)', card: '#ffffff', radius: '0px',
      display: "'Cairo', sans-serif", body: "'Cairo', sans-serif", anim: 'fade'
    },
    css: `
      .inv-page .names{font-weight:700;letter-spacing:-.02em;font-size:clamp(34px,9vw,58px)}
      .inv-page .names em{font-size:.5em;letter-spacing:.3em;color:var(--muted)}
      .inv-page .kicker{letter-spacing:.5em;color:var(--muted);font-size:10px}
      .inv-page .rule{display:none}
      .inv-page .countdown .cd{border:0;border-top:1px solid var(--ink);background:transparent;padding:16px 4px 4px}
      .inv-page .btn{border-color:var(--ink);color:var(--ink);background:transparent}
      .inv-page .btn:hover{background:var(--ink);color:#fff}
      .inv-page .frame{border:0;padding:0}
      .inv-page .frame::after{display:none}
    `,
    demo: { event_type: 'wedding', name1: 'عمر خالد', name2: 'ريم فؤاد', starts_at: '2027-03-19T18:30:00+02:00', venue: 'The Space — المعادي', address: '١٢ شارع ٢١٦، دجلة، المعادي', message: 'بسيطة، هادية، وبينا.' }
  },
  {
    id: 'floral',
    pairing: 'elegant',
    nameAr: 'زهور',
    nameEn: 'Floral',
    type: 'wedding',
    theme: {
      bg: '#fdf4f1', bg2: '#f8e6e1', ink: '#3d2a2a', muted: '#9b7f7a', accent: '#b5766a',
      line: 'rgba(61,42,42,.14)', card: '#fffaf8', radius: '14px',
      display: "'Amiri', serif", body: "'Cairo', sans-serif", anim: 'rise'
    },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:
        radial-gradient(220px 220px at 6% 2%, rgba(186,146,136,.30), transparent 70%),
        radial-gradient(260px 260px at 98% 10%, rgba(150,168,140,.26), transparent 72%),
        radial-gradient(240px 240px at 14% 94%, rgba(198,158,148,.22), transparent 70%),
        radial-gradient(200px 200px at 94% 96%, rgba(186,146,136,.24), transparent 70%)}
      .inv-page .frame{border:0;padding:8px;background:#fff;box-shadow:0 10px 30px rgba(120,80,70,.12);border-radius:16px}
      .inv-page .frame::after{display:none}
      .inv-page .frame img{border-radius:10px}
      .inv-page .countdown .cd{border-radius:12px;background:#fff;border-color:#f0dcd6}
      .inv-page .btn{border-radius:999px}
      .inv-page .gal-grid figure{border-radius:10px}
    `,
    demo: { event_type: 'wedding', name1: 'أحمد فتحي', name2: 'منة الله سامي', starts_at: '2027-04-02T20:00:00+02:00', venue: 'قاعة الفيروز', address: 'سموحة، الإسكندرية', message: 'الفرح عائلي، والأطفال مرحّب بيهم.' }
  },
  {
    id: 'gold-elegance',
    pairing: 'luxury',
    nameAr: 'ذهبي أنيق',
    nameEn: 'Gold elegance',
    type: 'wedding',
    theme: {
      bg: '#faf6ee', bg2: '#f3ead9', ink: '#2b241b', muted: '#8a7c66', accent: '#a4813f',
      line: 'rgba(43,36,27,.16)', card: '#fffdf8', radius: '0px',
      display: "'Amiri', serif", body: "'Cairo', sans-serif", anim: 'fade'
    },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(90% 50% at 50% -5%, rgba(201,168,106,.22), transparent 65%)}
      .inv-page .kicker{letter-spacing:.42em}
      .inv-page .countdown .cd{background:#fffdf8}
      .inv-page .frame{border:1px solid var(--accent)}
      .inv-page .frame::after{outline:1px solid var(--line);outline-offset:4px;border:0}
    `,
    demo: { event_type: 'wedding', name1: 'خالد عادل', name2: 'نورهان مصطفى', starts_at: '2027-06-18T19:30:00+03:00', venue: 'قاعة الريتز', address: 'التجمع الخامس، القاهرة', message: 'بداية الحكاية… بحضوركم.' }
  },
  {
    id: 'contemporary-arabic',
    pairing: 'modern',
    nameAr: 'عربي معاصر',
    nameEn: 'Contemporary Arabic',
    type: 'wedding',
    theme: {
      bg: '#101a19', bg2: '#16262a', ink: '#eef1ea', muted: '#9fb0a8', accent: '#c8b48a',
      line: 'rgba(200,180,138,.26)', card: 'rgba(255,255,255,.03)', radius: '4px',
      display: "'Amiri', serif", body: "'Cairo', sans-serif", anim: 'zoom'
    },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:
        radial-gradient(80% 50% at 100% 0%, rgba(88,132,120,.30), transparent 65%),
        radial-gradient(70% 50% at 0% 100%, rgba(200,180,138,.14), transparent 70%)}
      .inv-page .kicker{letter-spacing:.28em}
      .inv-page .names{letter-spacing:0}
      .inv-page .rule span{width:22px;height:1px;transform:none;border:0;background:currentColor;opacity:.7}
      .inv-page .countdown .cd{background:rgba(255,255,255,.04);border-color:rgba(200,180,138,.3)}
      .inv-page .btn{border-color:var(--accent);color:var(--accent)}
      .inv-page .btn:hover{background:var(--accent);color:#101a19}
      .inv-page .gal-grid{gap:4px}
    `,
    demo: { event_type: 'wedding', name1: 'كريم شوقي', name2: 'ياسمين عادل', starts_at: '2027-09-04T19:00:00+03:00', venue: 'ذا جاردن', address: 'الشيخ زايد، الجيزة', message: 'نورتوا.' }
  }
];

/* ترتيب الأقسام الافتراضي لكل قالب — ده اللي بيتحول لـ sections في السجل */
window.FH_DEFAULT_SECTIONS = ['hero', 'countdown', 'cover', 'details', 'gallery', 'message', 'calendar', 'closing'];
