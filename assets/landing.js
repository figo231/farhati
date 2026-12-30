/* الصفحة الرئيسية — جاليري القوالب بمعاينات حقيقية */
(function () {
  var grid = document.getElementById('tplGrid');
  var cat = 'all';

  function templates() { return window.FH_TEMPLATES || []; }

  function render() {
    var list = templates().filter(function (t) {
      if (cat === 'all') return true;
      if (cat === 'anniversary') return t.type === 'wedding';
      return t.type === cat;
    });

    grid.innerHTML = list.map(function (tpl) {
      var name = i18n.lang() === 'en' ? tpl.nameEn : tpl.nameAr;
      return '' +
        '<article class="tpl-card" data-tpl="' + tpl.id + '">' +
          '<div class="tpl-thumb">' +
            '<iframe src="invite.html?preview=1&thumb=1&template=' + tpl.id + '" loading="lazy" tabindex="-1" title="' + name + '"></iframe>' +
            '<div class="veil"></div>' +
          '</div>' +
          '<div class="meta">' +
            '<div><div class="n">' + name + '</div><div class="t">' + (tpl.type || 'wedding').toUpperCase() + '</div></div>' +
            '<div class="go"><a href="invite.html?template=' + tpl.id + '" target="_blank" rel="noopener" data-i18n="gallery.preview">معاينة</a></div>' +
          '</div>' +
        '</article>';
    }).join('');

    scaleThumbs();
    i18n.apply(grid);
  }

  function scaleThumbs() {
    grid.querySelectorAll('.tpl-thumb').forEach(function (box) {
      var frame = box.querySelector('iframe');
      if (!frame) return;
      var scale = box.clientWidth / 390;
      frame.style.transform = 'translateX(-50%) scale(' + scale + ')';
      frame.style.height = Math.max(box.clientHeight / scale, 844) + 'px';
    });
  }

  document.querySelectorAll('[data-cat]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('[data-cat]').forEach(function (c) { c.classList.remove('on'); });
      chip.classList.add('on');
      cat = chip.dataset.cat;
      render();
    });
  });

  document.addEventListener('fh:lang', render);
  window.addEventListener('resize', scaleThumbs);

  var wa = 'https://wa.me/' + String(window.FH_CONFIG.site.whatsapp).replace(/[^\d]/g, '');
  var mail = 'mailto:' + window.FH_CONFIG.site.email;
  ['waHero', 'waContact'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = wa;
  });
  var m = document.getElementById('mailContact');
  if (m) m.href = mail;

  i18n.init();
  render();
})();
