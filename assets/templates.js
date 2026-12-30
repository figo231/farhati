/* ============================================================
   حزمة القوالب — 15 قالب، كل واحد: تركيب مختلف + ثيم + تيبوغرافي + حركة
   layout: centered | editorial | split | framed | poster | ribbon
   ============================================================ */
window.FH_TEMPLATES = [

  /* 1 — ملكي ذهبي */
  {
    id: 'royal-luxury', nameAr: 'ملكي فاخر', nameEn: 'Royal Gold', pairing: 'luxury', layout: 'framed', type: 'wedding',
    theme: { bg: '#0f1420', bg2: '#141b2b', ink: '#f2ece0', muted: '#a8a294', accent: '#d3b478', line: 'rgba(211,180,120,.30)', card: 'rgba(255,255,255,.03)', radius: '0px', anim: 'fade' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(120% 55% at 50% -8%, rgba(211,180,120,.22), transparent 62%)}
      .inv-page .names{color:#f6efe1}
      .inv-page .kicker{letter-spacing:.5em}
      .inv-page .frame{border:1px solid var(--accent);padding:10px}
      .inv-page .frame::after{inset:4px;border-color:rgba(211,180,120,.35)}
      .inv-page .countdown .cd{background:rgba(255,255,255,.03);border-color:rgba(211,180,120,.35)}
      .inv-page .countdown .cd b{color:#f6efe1}
      .inv-page .btn{border-color:var(--accent);color:var(--accent)}
      .inv-page .btn:hover{background:var(--accent);color:#0f1420}
      .inv-page .rule::before,.inv-page .rule::after{opacity:.6}
    `,
    demo: { name1: 'محمود سيد', name2: 'دعاء حسن', starts_at: '2027-07-22T20:00:00+03:00', venue: 'قاعة جراند نايل', address: 'الزمالك، القاهرة', message: 'تشرفنا بحضوركم.' }
  },

  /* 2 — أسود فاخر */
  {
    id: 'luxury-black', nameAr: 'أسود فاخر', nameEn: 'Luxury Black', pairing: 'luxury', layout: 'poster', type: 'wedding',
    theme: { bg: '#0a0a0a', bg2: '#141414', ink: '#f5f2ec', muted: '#9b958c', accent: '#c9a227', line: 'rgba(201,162,39,.28)', card: 'rgba(255,255,255,.03)', radius: '0px', anim: 'zoom' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(80% 45% at 50% 0%, rgba(201,162,39,.20), transparent 65%)}
      .inv-page .names{color:#fff;text-shadow:0 2px 30px rgba(0,0,0,.6)}
      .inv-page .kicker{letter-spacing:.6em;color:var(--accent)}
      .inv-page .frame{border:1px solid rgba(201,162,39,.5);padding:12px}
      .inv-page .countdown .cd{background:rgba(255,255,255,.03);border-color:rgba(201,162,39,.3)}
      .inv-page .btn{border-color:var(--accent);color:var(--accent)}
      .inv-page .btn:hover{background:var(--accent);color:#0a0a0a}
      .inv-page .closing-line{letter-spacing:.06em}
    `,
    demo: { name1: 'طارق منير', name2: 'ليلى سمير', starts_at: '2027-09-12T20:30:00+03:00', venue: 'ذا هال', address: 'التجمع الخامس، القاهرة', message: 'ليلة واحدة، وذكري للعمر.' }
  },

  /* 3 — مينيمال حديث */
  {
    id: 'minimal-modern', nameAr: 'مينيمال حديث', nameEn: 'Modern Minimal', pairing: 'minimal', layout: 'editorial', type: 'wedding',
    theme: { bg: '#ffffff', bg2: '#f4f4f2', ink: '#111110', muted: '#8d8d88', accent: '#111110', line: 'rgba(17,17,16,.14)', card: '#ffffff', radius: '0px', anim: 'fade' },
    css: `
      .inv-page .kicker{letter-spacing:.5em;color:var(--muted);font-size:10px}
      .inv-page .rule{display:none}
      .inv-page .names em{font-size:.5em;letter-spacing:.3em;color:var(--muted)}
      .inv-page .countdown .cd{border:0;border-top:1px solid var(--ink);background:transparent;padding:16px 4px 4px}
      .inv-page .btn{border-color:var(--ink);color:var(--ink);background:transparent}
      .inv-page .btn:hover{background:var(--ink);color:#fff}
      .inv-page .frame{border:0;padding:0}
      .inv-page .frame::after{display:none}
    `,
    demo: { name1: 'عمر خالد', name2: 'ريم فؤاد', starts_at: '2027-03-19T18:30:00+02:00', venue: 'The Space — المعادي', address: '١٢ شارع ٢١٦، دجلة، المعادي', message: 'بسيطة، هادية، وبينا.' }
  },

  /* 4 — وردي رومانسي */
  {
    id: 'romantic-pink', nameAr: 'وردي رومانسي', nameEn: 'Romantic Pink', pairing: 'elegant', layout: 'centered', type: 'wedding',
    theme: { bg: '#fdf2f3', bg2: '#f8e2e4', ink: '#432a2d', muted: '#a2838a', accent: '#c07a86', line: 'rgba(67,42,45,.14)', card: '#fffafb', radius: '16px', anim: 'rise' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:
        radial-gradient(240px 240px at 10% 4%, rgba(214,150,162,.30), transparent 70%),
        radial-gradient(280px 280px at 92% 16%, rgba(226,186,192,.34), transparent 72%),
        radial-gradient(240px 240px at 6% 92%, rgba(226,186,192,.26), transparent 70%)}
      .inv-page .frame{border:0;padding:8px;background:#fff;box-shadow:0 12px 30px rgba(150,90,100,.14);border-radius:18px}
      .inv-page .frame::after{display:none}
      .inv-page .frame img{border-radius:12px}
      .inv-page .countdown .cd{border-radius:14px;background:#fff;border-color:#f2dadd}
      .inv-page .btn{border-radius:999px}
      .inv-page .rule span{background:var(--accent);border:0;border-radius:50%}
    `,
    demo: { name1: 'أحمد فتحي', name2: 'منة الله سامي', starts_at: '2027-04-02T20:00:00+02:00', venue: 'قاعة الفيروز', address: 'سموحة، الإسكندرية', message: 'الفرح عائلي، والأطفال مرحّب بيهم.' }
  },

  /* 5 — حديقة زهور */
  {
    id: 'floral-garden', nameAr: 'حديقة زهور', nameEn: 'Floral Garden', pairing: 'elegant', layout: 'framed', type: 'wedding',
    theme: { bg: '#f6f4ec', bg2: '#e9ece0', ink: '#2f3a2c', muted: '#8a9481', accent: '#7d9271', line: 'rgba(47,58,44,.16)', card: '#fffdf7', radius: '12px', anim: 'rise' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:
        radial-gradient(260px 260px at 0% 0%, rgba(125,146,113,.24), transparent 70%),
        radial-gradient(300px 300px at 100% 8%, rgba(198,178,140,.26), transparent 72%),
        radial-gradient(220px 220px at 8% 100%, rgba(198,178,140,.20), transparent 70%)}
      .inv-page .frame{border:1px solid rgba(125,146,113,.45);padding:9px;background:#fffdf7}
      .inv-page .frame::after{border-color:rgba(198,178,140,.5)}
      .inv-page .countdown .cd{background:#fffdf7;border-color:#dde3d3;border-radius:10px}
      .inv-page .btn{border-radius:8px}
      .inv-page .gal-grid figure{border-radius:8px}
    `,
    demo: { name1: 'حسن رمزي', name2: 'نور الهدى', starts_at: '2027-05-28T19:00:00+03:00', venue: 'حديقة الأورمان', address: 'الجيزة', message: 'فرح في الهوا الطلق.' }
  },

  /* 6 — عاجي أنيق */
  {
    id: 'ivory-elegance', nameAr: 'عاجي أنيق', nameEn: 'Ivory Elegance', pairing: 'luxury', layout: 'split', type: 'wedding',
    theme: { bg: '#faf6ee', bg2: '#f1e8d8', ink: '#2b241b', muted: '#8a7c66', accent: '#a4813f', line: 'rgba(43,36,27,.16)', card: '#fffdf8', radius: '0px', anim: 'fade' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(90% 50% at 50% -5%, rgba(201,168,106,.22), transparent 65%)}
      .inv-page .frame{border:1px solid var(--accent)}
      .inv-page .frame::after{outline:1px solid var(--line);outline-offset:4px;border:0}
      .inv-page .countdown .cd{background:#fffdf8}
      .inv-page .kicker{letter-spacing:.42em}
    `,
    demo: { name1: 'يوسف المنشاوي', name2: 'سلمى الشريف', starts_at: '2027-05-10T19:00:00+03:00', venue: 'قاعة النيل بلازا', address: 'كورنيش النيل، الجيزة', message: 'وجودكم هو أحلى هدية.' }
  },

  /* 7 — زمردي فاخر */
  {
    id: 'emerald-luxury', nameAr: 'زمردي فاخر', nameEn: 'Emerald Luxury', pairing: 'luxury', layout: 'framed', type: 'wedding',
    theme: { bg: '#0c1f19', bg2: '#0f2a22', ink: '#eef3ec', muted: '#9bb0a4', accent: '#c8a86a', line: 'rgba(200,168,106,.26)', card: 'rgba(255,255,255,.03)', radius: '0px', anim: 'zoom' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(120% 60% at 50% -10%, rgba(111,143,120,.30), transparent 62%)}
      .inv-page .names{color:#f4efe2}
      .inv-page .frame{border:1px solid rgba(200,168,106,.55);padding:11px}
      .inv-page .countdown .cd{background:rgba(255,255,255,.03);border-color:rgba(200,168,106,.3)}
      .inv-page .btn{border-color:var(--accent);color:var(--accent)}
      .inv-page .btn:hover{background:var(--accent);color:#0c1f19}
    `,
    demo: { name1: 'كريم شوقي', name2: 'ياسمين عادل', starts_at: '2027-09-04T19:00:00+03:00', venue: 'ذا جاردن', address: 'الشيخ زايد، الجيزة', message: 'نورتوا.' }
  },

  /* 8 — كلاسيك عربي */
  {
    id: 'classic-arabic', nameAr: 'كلاسيك عربي', nameEn: 'Classic Arabic', pairing: 'elegant', layout: 'centered', type: 'wedding',
    theme: { bg: '#f7f1e6', bg2: '#efe4d1', ink: '#3a2f24', muted: '#8f7f6a', accent: '#9c6b3f', line: 'rgba(58,47,36,.18)', card: '#fffaf1', radius: '0px', anim: 'fade' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(100% 45% at 50% 0%, rgba(156,107,63,.16), transparent 70%)}
      .inv-page .kicker{letter-spacing:.5em;color:var(--accent)}
      .inv-page .rule span{width:9px;height:9px;transform:rotate(45deg);background:transparent}
      .inv-page .frame{border:1px solid var(--accent);padding:10px}
      .inv-page .frame::after{inset:4px;border-color:rgba(156,107,63,.35)}
      .inv-page .countdown .cd{background:#fffaf1;border-color:#e3d6c2}
      .inv-page .ayah{background:rgba(255,250,241,.7)}
    `,
    demo: { name1: 'عبد الرحمن سيد', name2: 'آية مصطفى', starts_at: '2027-02-26T19:30:00+02:00', venue: 'قاعة الأندلس', address: 'الدقي، الجيزة', message: 'بسم الله نبدأ.' }
  },

  /* 9 — تايبوغرافي حديث */
  {
    id: 'modern-typography', nameAr: 'تايبوغرافي حديث', nameEn: 'Modern Typography', pairing: 'modern', layout: 'editorial', type: 'wedding',
    theme: { bg: '#f3f1ec', bg2: '#e9e6df', ink: '#16150f', muted: '#7d7a70', accent: '#b4552d', line: 'rgba(22,21,15,.16)', card: '#faf8f4', radius: '0px', anim: 'slide' },
    css: `
      .inv-page .names{font-weight:700}
      .inv-page .kicker{letter-spacing:.5em;color:var(--accent)}
      .inv-page .rule{display:none}
      .inv-page .countdown .cd{border:0;border-top:2px solid var(--ink);background:transparent;padding:14px 4px 4px}
      .inv-page .btn{border-color:var(--ink);color:var(--ink);background:transparent}
      .inv-page .btn:hover{background:var(--accent);border-color:var(--accent);color:#fff}
      .inv-page .details h2,.inv-page .gallery h2,.inv-page .message h2,.inv-page .calendar h2{color:var(--accent)}
    `,
    demo: { name1: 'زياد فهمي', name2: 'ملك حسام', starts_at: '2027-08-07T20:00:00+03:00', venue: 'استوديو ٤٩', address: 'المعادي، القاهرة', message: 'تفاصيل صغيرة، فرق كبير.' }
  },

  /* 10 — سينمائي */
  {
    id: 'cinematic-wedding', nameAr: 'سينمائي', nameEn: 'Cinematic Wedding', pairing: 'luxury', layout: 'poster', type: 'wedding',
    theme: { bg: '#0b0d10', bg2: '#12161b', ink: '#f3efe8', muted: '#9a968f', accent: '#d9a441', line: 'rgba(217,164,65,.26)', card: 'rgba(255,255,255,.03)', radius: '0px', anim: 'curtain' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:
        radial-gradient(70% 50% at 50% 0%, rgba(217,164,65,.18), transparent 62%),
        linear-gradient(to bottom, rgba(0,0,0,.55), transparent 30%, transparent 70%, rgba(0,0,0,.65))}
      .inv-page .names{color:#fff;letter-spacing:.01em}
      .inv-page .kicker{letter-spacing:.62em;color:var(--accent)}
      .inv-page .frame{border:0;padding:0}
      .inv-page .frame::after{display:none}
      .inv-page .countdown .cd{background:rgba(0,0,0,.35);border-color:rgba(217,164,65,.3)}
      .inv-page .btn{border-color:var(--accent);color:var(--accent)}
      .inv-page .btn:hover{background:var(--accent);color:#0b0d10}
    `,
    demo: { name1: 'أمير ناصر', name2: 'جميلة رشدي', starts_at: '2027-10-01T19:30:00+02:00', venue: 'قصر السينما', address: 'وسط البلد، القاهرة', message: 'الليلة اللي كلنا مستنيينها.' }
  },

  /* 11 — رومانسي عتيق */
  {
    id: 'vintage-romance', nameAr: 'رومانسي عتيق', nameEn: 'Vintage Romance', pairing: 'elegant', layout: 'split', type: 'wedding',
    theme: { bg: '#f6efe3', bg2: '#e9dcc6', ink: '#3b2f22', muted: '#8c7a63', accent: '#9d5b45', line: 'rgba(59,47,34,.18)', card: '#fdf8ef', radius: '2px', anim: 'fade' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:
        radial-gradient(60% 40% at 10% 0%, rgba(157,91,69,.14), transparent 70%),
        radial-gradient(50% 40% at 100% 100%, rgba(140,122,99,.18), transparent 70%)}
      .inv-page .frame{border:1px solid rgba(157,91,69,.4);padding:9px;background:#fdf8ef}
      .inv-page .frame::after{border-color:rgba(140,122,99,.4)}
      .inv-page .frame img{filter:sepia(.18) contrast(1.02)}
      .inv-page .countdown .cd{background:#fdf8ef;border-color:#e2d3bb}
      .inv-page .rule span{background:var(--accent);border:0}
    `,
    demo: { name1: 'إسماعيل رأفت', name2: 'سلمى نبيل', starts_at: '2027-01-15T19:00:00+02:00', venue: 'فيلا الجازرين', address: 'الزمالك، القاهرة', message: 'حكايتنا بدأت هنا.' }
  },

  /* 12 — أبيض بريميوم */
  {
    id: 'premium-white', nameAr: 'أبيض بريميوم', nameEn: 'Premium White', pairing: 'minimal', layout: 'editorial', type: 'wedding',
    theme: { bg: '#fcfcfa', bg2: '#f2f2ee', ink: '#1a1a17', muted: '#8e8e86', accent: '#6f6f63', line: 'rgba(26,26,23,.12)', card: '#ffffff', radius: '0px', anim: 'fade' },
    css: `
      .inv-page .kicker{letter-spacing:.46em;color:var(--muted)}
      .inv-page .rule{display:none}
      .inv-page .names{font-weight:700}
      .inv-page .countdown .cd{border:0;border-top:1px solid var(--line);background:transparent}
      .inv-page .frame{border:0;padding:0}
      .inv-page .frame::after{display:none}
      .inv-page .btn{border-color:var(--ink);color:var(--ink);background:transparent}
      .inv-page .btn:hover{background:var(--ink);color:#fff}
      .inv-page .gal-grid figure{border-radius:0}
    `,
    demo: { name1: 'هشام عادل', name2: 'رنا مجدي', starts_at: '2027-11-05T18:00:00+02:00', venue: 'ذا وايت هول', address: 'الشيخ زايد، الجيزة', message: 'كل حاجة بسيطة، وكل حاجة صح.' }
  },

  /* 13 — عنابي ملكي */
  {
    id: 'royal-burgundy', nameAr: 'عنابي ملكي', nameEn: 'Royal Burgundy', pairing: 'luxury', layout: 'framed', type: 'wedding',
    theme: { bg: '#2a0f16', bg2: '#3a1620', ink: '#f6ecec', muted: '#bda2a6', accent: '#d8b06a', line: 'rgba(216,176,106,.28)', card: 'rgba(255,255,255,.03)', radius: '0px', anim: 'rise' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(110% 55% at 50% -10%, rgba(216,176,106,.20), transparent 62%)}
      .inv-page .names{color:#fff5f2}
      .inv-page .frame{border:1px solid rgba(216,176,106,.6);padding:11px}
      .inv-page .countdown .cd{background:rgba(255,255,255,.03);border-color:rgba(216,176,106,.32)}
      .inv-page .btn{border-color:var(--accent);color:var(--accent)}
      .inv-page .btn:hover{background:var(--accent);color:#2a0f16}
      .inv-page .kicker{letter-spacing:.55em}
    `,
    demo: { name1: 'شريف لطفي', name2: 'مروة سامي', starts_at: '2027-12-03T20:00:00+02:00', venue: 'قاعة القلعة', address: 'صلاح سالم، القاهرة', message: 'ليلة ملكية.' }
  },

  /* 14 — روز جولد */
  {
    id: 'rose-gold', nameAr: 'روز جولد', nameEn: 'Rose Gold', pairing: 'modern', layout: 'centered', type: 'wedding',
    theme: { bg: '#fbf3f1', bg2: '#f5e3df', ink: '#3d2c2b', muted: '#9d8280', accent: '#b98579', line: 'rgba(61,44,43,.14)', card: '#fffafa', radius: '10px', anim: 'zoom' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:
        radial-gradient(70% 45% at 50% 0%, rgba(185,133,121,.24), transparent 68%),
        radial-gradient(60% 40% at 100% 100%, rgba(214,178,150,.22), transparent 70%)}
      .inv-page .names{font-weight:700}
      .inv-page .frame{border:1px solid rgba(185,133,121,.45);padding:9px;background:#fffafa}
      .inv-page .frame::after{border-color:rgba(214,178,150,.5)}
      .inv-page .countdown .cd{background:#fffafa;border-color:#f0dad4;border-radius:10px}
      .inv-page .btn{border-radius:6px}
      .inv-page .rule span{background:var(--accent);border:0}
    `,
    demo: { name1: 'مصطفى رامي', name2: 'دينا خليل', starts_at: '2027-06-25T19:30:00+03:00', venue: 'لا فيلا', address: 'الزمالك، القاهرة', message: 'روز جولد، زي ما اتفقنا.' }
  },

  /* 15 — بيج فاخر */
  {
    id: 'luxury-beige', nameAr: 'بيج فاخر', nameEn: 'Luxury Beige', pairing: 'minimal', layout: 'split', type: 'wedding',
    theme: { bg: '#f4efe6', bg2: '#e8e0d2', ink: '#2f2a22', muted: '#8d8474', accent: '#8f7a5c', line: 'rgba(47,42,34,.16)', card: '#fbf7f0', radius: '0px', anim: 'slide' },
    css: `
      .inv-page::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(80% 45% at 50% 0%, rgba(143,122,92,.18), transparent 68%)}
      .inv-page .kicker{letter-spacing:.44em}
      .inv-page .rule{display:none}
      .inv-page .countdown .cd{background:#fbf7f0;border-color:#e0d6c5}
      .inv-page .frame{border:0;padding:0}
      .inv-page .frame::after{display:none}
      .inv-page .btn{border-color:var(--accent);color:var(--accent);background:transparent}
      .inv-page .btn:hover{background:var(--accent);color:#f4efe6}
    `,
    demo: { name1: 'علي حمدي', name2: 'فرح إبراهيم', starts_at: '2027-04-23T19:00:00+02:00', venue: 'قاعة البستان', address: 'مدينة نصر، القاهرة', message: 'هدوء، دفء، وحضوركم.' }
  },
  /* 16 — بريميوم: على مستوى المرجع */
  {
    id: 'premium-reference', nameAr: 'بريميوم — مستوى المرجع', nameEn: 'Premium — Reference', pairing: 'luxury', layout: 'premium', type: 'wedding',
    theme: { bg: '#faf7f2', bg2: '#f4efe6', ink: '#2b241d', muted: '#6b5e50', accent: '#8c6d3f', line: 'rgba(140,109,63,.28)', card: '#fffdf9', radius: '18px', anim: 'fade',
             fx: { effect: 'snow', intensity: 0.6 } },
    /* التنسيق الزخرفي (اختاره كريم): Aref Ruqaa + Cinzel + El Messiri + Tajawal */
    typography: { names: { font: 'aref-ruqaa', latinFont: 'cinzel', weight: 400, size: 34, lineHeight: 1.35, tracking: 0, align: 'center' },
                  headings: { font: 'aref-ruqaa', latinFont: 'cinzel', weight: 400, size: 27, lineHeight: 1.4, tracking: 0, align: 'center' },
                  sectionHeadings: { font: 'el-messiri', latinFont: 'cinzel', weight: 600, size: 11, lineHeight: 1.6, tracking: 0.28, align: 'center' },
                  body: { font: 'tajawal', latinFont: 'tajawal', weight: 400, size: 16, lineHeight: 1.8, tracking: 0, align: 'center' },
                  buttons: { font: 'el-messiri', latinFont: 'cinzel', weight: 600, size: 15, lineHeight: 1.5, tracking: 0.04, align: 'center' } },
    css: `
      /* غلاف شاشة كاملة بصورة واحدة */
      .inv-page[data-layout="premium"] .hero{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;
        padding:clamp(40px,10vw,90px) clamp(22px,6vw,44px) clamp(56px,14vw,120px);position:relative;isolation:isolate}
      .inv-page[data-layout="premium"] .hero::before{content:'';position:absolute;inset:0;z-index:-2;
        background-image:var(--cover, linear-gradient(160deg,#2b241d,#4a3d2c 60%,#2b241d));background-size:cover;background-position:center;
        filter:saturate(.96) brightness(.95)}
      .inv-page[data-layout="premium"] .hero::after{content:'';position:absolute;inset:0;z-index:-1;
        background:linear-gradient(to bottom, rgba(20,16,12,.42), rgba(20,16,12,.10) 34%, rgba(20,16,12,.62) 78%, rgba(20,16,12,.82))}
      .inv-page[data-layout="premium"] .hero .frame{position:absolute;inset:clamp(12px,3.4vw,22px);border:1px solid rgba(232,213,181,.55);
        border-radius:2px;padding:0;background:transparent;pointer-events:none}
      .inv-page[data-layout="premium"] .hero .frame::after{display:none}
      .inv-page[data-layout="premium"] .kicker{color:#e8d5b5;letter-spacing:.28em;font-size:12px;text-transform:uppercase;
        margin:0 0 clamp(18px,5vw,30px);font-weight:var(--typo-sectionHeadings-weight, 600)}
      .inv-page[data-layout="premium"] .names{color:#fffdf9;font-size:40px;
        line-height:1.15;letter-spacing:0;font-weight:400;white-space:normal;max-width:none;text-shadow:0 2px 18px rgba(0,0,0,.35)}
      .inv-page[data-layout="premium"] .inv{max-width:none;padding:0}
      .inv-page[data-layout="premium"] .names{display:block}
      .inv-page[data-layout="premium"] .names span{display:inline}
      .inv-page[data-layout="premium"] .names em{display:inline;font-size:.4em;color:#e8d5b5;margin:0 .3em;font-style:normal;vertical-align:.1em}
      @media(max-width:819px){
        .inv-page[data-layout="premium"] .names{display:flex;flex-direction:column;align-items:center;gap:4px;white-space:nowrap}
        .inv-page[data-layout="premium"] .names span{display:block;white-space:nowrap}
        .inv-page[data-layout="premium"] .names em{display:block;margin:2px 0;font-size:.34em}
      }
      @media(min-width:820px){.inv-page[data-layout="premium"] .names{font-size:min(64px,4.4vw);white-space:nowrap}}
      .inv-page[data-layout="premium"] .tagline{color:#f4e6ce;font-size:18px;line-height:1.9;margin-top:clamp(16px,4vw,22px);max-width:30em;margin-inline:auto}
      .inv-page[data-layout="premium"] .rule{margin:clamp(18px,4.6vw,26px) auto;width:min(220px,58%);opacity:.85}
      .inv-page[data-layout="premium"] .rule span{background:#e8d5b5}
      .inv-page[data-layout="premium"] .when{color:#e9dec9;font-size:15px;letter-spacing:.02em}
      .inv-page[data-layout="premium"] .when-date,.inv-page[data-layout="premium"] .when-time{color:#e9dec9}

      /* أقسام: مساحات المرجع */
      .inv-page[data-layout="premium"] .details,
      .inv-page[data-layout="premium"] .gallery,
      .inv-page[data-layout="premium"] .message,
      .inv-page[data-layout="premium"] .calendar{padding:80px clamp(18px,5vw,32px)}
      @media(min-width:820px){
        .inv-page[data-layout="premium"] .details,
        .inv-page[data-layout="premium"] .gallery,
        .inv-page[data-layout="premium"] .message,
        .inv-page[data-layout="premium"] .calendar{padding-block:112px}
      }
      /* عمود المحتوى 720px على الديسكتوب */
      @media(min-width:820px){
        .inv-page[data-layout="premium"] .details>*,
        .inv-page[data-layout="premium"] .message>*,
        .inv-page[data-layout="premium"] .closing>*{max-width:720px;margin-inline:auto}
      }

      /* العد التنازلي 2×2 */
      .inv-page[data-layout="premium"] .countdown{display:grid;grid-template-columns:1fr 1fr;gap:12px;
        box-sizing:border-box;width:100%;max-width:460px;margin:0 auto;
        padding:80px clamp(18px,5vw,32px)}
      @media(min-width:820px){.inv-page[data-layout="premium"] .countdown{padding-block:112px}}
      .inv-page[data-layout="premium"] .countdown .cd{background:#fffdf9;border:1px solid #E8DFD0;border-radius:12px;
        padding:24px 10px 18px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 8px 24px rgba(43,36,29,.06)}
      .inv-page[data-layout="premium"] .countdown .cd b{font-family:var(--typo-headings-latin, 'Cinzel', serif);font-weight:var(--typo-headings-weight, 400);font-size:clamp(40px,12vw,48px);
        line-height:1;color:#2b241d;letter-spacing:0}
      .inv-page[data-layout="premium"] .countdown .cd span{font-size:13px;color:#6b5e50;margin-top:10px;font-weight:500}

      @media(max-width:819px){
        .inv-page[data-layout="premium"] .pr-cert-names{display:flex;flex-direction:column;align-items:center;gap:2px}
        .inv-page[data-layout="premium"] .pr-cert-names span{display:block;white-space:nowrap}
        .inv-page[data-layout="premium"] .pr-cert-names em{display:block;margin:2px 0;font-size:.42em}
      }

      /* بطاقة الدعوة كشهادة */
      .inv-page[data-layout="premium"] .details{background:#f4efe6}
      .inv-page[data-layout="premium"] .details h2{color:#8c6d3f;letter-spacing:.2em;text-transform:uppercase;font-size:12px;font-weight:var(--typo-sectionHeadings-weight, 600);font-family:var(--typo-sectionHeadings-font, 'El Messiri', serif)}
      .inv-page[data-layout="premium"] .details .venue{font-family:var(--typo-headings-font, 'Aref Ruqaa', serif);font-size:clamp(26px,7.4vw,32px);color:#2b241d;line-height:1.35}
      .inv-page[data-layout="premium"] .details .addr{color:#6b5e50;font-size:14px}
      .inv-page[data-layout="premium"] .details .btn{background:#b08d4f;color:#fffdf9;border:1px solid #b08d4f;border-radius:8px;
        padding:15px 26px;font-size:15px;width:min(360px,100%);box-shadow:0 1px 2px rgba(0,0,0,.04),0 8px 24px rgba(43,36,29,.06)}

      /* أزرار التقويم كاملة العرض */
      .inv-page[data-layout="premium"] .calendar{background:#faf7f2}
      .inv-page[data-layout="premium"] .calendar .actions{display:flex;flex-direction:column;gap:10px;max-width:420px;margin:0 auto}
      .inv-page[data-layout="premium"] .calendar .btn{width:100%;justify-content:center;border-radius:14px;padding:15px 18px;font-size:15px}
      .inv-page[data-layout="premium"] .calendar .btn.solid{background:#2b241d;color:#faf7f2;border-color:#2b241d}

      /* الحركة: ظهور ناعم ٦٠٠ms مع رفع ١٢px */
      .inv-page[data-layout="premium"] [data-section]{opacity:0;transform:translateY(12px);
        transition:opacity .6s ease-out,transform .6s ease-out}
      .inv-page[data-layout="premium"] [data-section].in{opacity:1;transform:none}
      .inv-page[data-layout="premium"] .pr-rings,.inv-page[data-layout="premium"] .pr-leaf,
      .inv-page[data-layout="premium"] .pr-corner{animation:prPulse 9s ease-in-out infinite}
      @keyframes prPulse{0%,100%{opacity:.55}50%{opacity:.85}}
      @media(prefers-reduced-motion:reduce){
        .inv-page[data-layout="premium"] [data-section]{transition:none;opacity:1;transform:none}
        .inv-page[data-layout="premium"] .pr-rings,.inv-page[data-layout="premium"] .pr-leaf,
        .inv-page[data-layout="premium"] .pr-corner{animation:none}
      }

      /* الخاتمة */
      .inv-page[data-layout="premium"] .closing{border-top:1px solid rgba(140,109,63,.2);padding-top:34px}
    `,
    demo: {
      name1: 'يوسف الشناوي', name2: 'سلمى الشريف',
      name1_en: 'Youssef', name2_en: 'Saly',
      starts_at: '2027-02-19T19:00:00+02:00',
      venue: 'قصر النيل', address: 'الزمالك، القاهرة',
      map_url: 'https://www.google.com/maps/search/?api=1&query=30.0600,31.2200',
      cover_url: 'media/photo-1.jpg',
      media: [
        { id: 'm1', kind: 'image', url: 'media/photo-2.jpg', position: 0, mime: 'image/jpeg' },
        { id: 'm2', kind: 'image', url: 'media/photo-1.jpg', position: 1, mime: 'image/jpeg' }
      ],
      tagline: 'بقلوب مليانة فرح، بنشارككم أجمل يوم في حياتنا',
      message: 'ليلة واحدة، وذكرى للعمر.'
    }
  }
];

window.FH_DEFAULT_SECTIONS = ['hero', 'countdown', 'cover', 'details', 'gallery', 'message', 'calendar', 'closing'];
