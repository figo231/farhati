/* ============================================================
   فرحتي — طبقة التفاصيل المتحركة (تلج / نجوم / لمعة)
   canvas واحد، خلف محتوى الغلاف، مش بياخد لمس، بيقف لما التاب
   يختفي، وبيحترم prefers-reduced-motion.
   الإعدادات: theme.fx = { effect: 'snow'|'sparkle'|'shimmer'|'none', intensity: 0..1 }
   ============================================================ */
(function () {
  'use strict';

  var canvas = null;
  var ctx = null;
  var raf = null;
  var running = false;
  var particles = [];
  var cfg = { effect: 'none', intensity: 0.6 };
  var hostEl = null;
  var lastT = 0;
  var w = 0, h = 0, dpr = 1;
  var ro = null;

  function reducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  function counts() {
    var wide = window.innerWidth >= 820;
    var base = { snow: wide ? 120 : 64, sparkle: wide ? 40 : 24, shimmer: wide ? 22 : 14 };
    return base[cfg.effect] || 0;
  }

  function make() {
    var n = Math.round(counts() * Math.max(0.15, Math.min(1, cfg.intensity)));
    var list = [];
    for (var i = 0; i < n; i++) list.push(spawn(true));
    return list;
  }

  function spawn(anywhere) {
    var p = {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      ph: Math.random() * Math.PI * 2,
      sp: 0.6 + Math.random() * 0.8
    };
    if (cfg.effect === 'snow') {
      p.r = 1.1 + Math.random() * 2.2;
      p.a = 0.26 + Math.random() * 0.42;
      p.vy = 9 + Math.random() * 16;
      p.sw = 8 + Math.random() * 18;
    } else if (cfg.effect === 'sparkle') {
      p.r = 1.6 + Math.random() * 3.2;
      p.a = 0.25 + Math.random() * 0.5;
      p.vy = 2 + Math.random() * 6;
      p.sw = 4 + Math.random() * 10;
      p.tw = 0.5 + Math.random() * 1.4;
    } else {
      p.r = 2.4 + Math.random() * 5;
      p.a = 0.06 + Math.random() * 0.16;
      p.vy = 1 + Math.random() * 3;
      p.sw = 10 + Math.random() * 22;
    }
    return p;
  }

  function size() {
    if (!canvas || !hostEl) return;
    var r = hostEl.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = Math.max(1, Math.round(r.width));
    h = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function star(x, y, r, a) {
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x + r * 0.22, y - r * 0.22, x + r, y);
    ctx.quadraticCurveTo(x + r * 0.22, y + r * 0.22, x, y + r);
    ctx.quadraticCurveTo(x - r * 0.22, y + r * 0.22, x - r, y);
    ctx.quadraticCurveTo(x - r * 0.22, y - r * 0.22, x, y - r);
    ctx.fill();
  }

  function frame(t) {
    if (!running) return;
    var dt = Math.min(64, t - (lastT || t));
    lastT = t;
    var s = dt / 1000;

    ctx.clearRect(0, 0, w, h);
    var i, p;

    if (cfg.effect === 'snow') {
      ctx.fillStyle = '#ffffff';
      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        p.y += p.vy * p.sp * s;
        p.ph += s * 0.6;
        p.x += Math.sin(p.ph) * p.sw * s * 0.4;
        if (p.y > h + 6) { particles[i] = spawn(false); continue; }
        ctx.globalAlpha = p.a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (cfg.effect === 'sparkle') {
      ctx.fillStyle = '#f2dca6';
      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        p.y += p.vy * p.sp * s;
        p.ph += s * p.tw;
        p.x += Math.sin(p.ph * 0.6) * p.sw * s * 0.25;
        if (p.y > h + 8) { particles[i] = spawn(false); continue; }
        var tw = 0.5 + 0.5 * Math.sin(p.ph * 1.6);
        star(p.x, p.y, p.r * (0.7 + tw * 0.6), p.a * (0.35 + tw * 0.65));
      }
    } else if (cfg.effect === 'shimmer') {
      for (i = 0; i < particles.length; i++) {
        p = particles[i];
        p.y += p.vy * p.sp * s;
        p.ph += s * 0.5;
        p.x += Math.sin(p.ph) * p.sw * s * 0.2;
        if (p.y > h + 12) { particles[i] = spawn(false); continue; }
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        g.addColorStop(0, 'rgba(242,220,166,' + p.a.toFixed(3) + ')');
        g.addColorStop(1, 'rgba(242,220,166,0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
    raf = window.requestAnimationFrame(frame);
  }

  function loop(on) {
    if (on && !running) {
      running = true;
      lastT = 0;
      raf = window.requestAnimationFrame(frame);
    } else if (!on && running) {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = null;
    }
  }

  function stop() {
    loop(false);
    if (ro) { try { ro.disconnect(); } catch (e) {} ro = null; }
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    canvas = null;
    ctx = null;
    particles = [];
    hostEl = null;
  }

  function start(host, opts) {
    stop();
    var o = opts || {};
    cfg.effect = o.effect || 'none';
    cfg.intensity = typeof o.intensity === 'number' ? o.intensity : 0.6;
    if (cfg.effect === 'none' || reducedMotion() || !host) return false;

    hostEl = host;
    canvas = document.createElement('canvas');
    canvas.className = 'fx-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.insertBefore(canvas, host.firstChild);
    ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) { stop(); return false; }

    size();
    particles = make();
    loop(true);
    /* الغلاف ممكن يكون لسه مش متقاس لحظة التشغيل — بنعيد القياس بعد أول إطار */
    window.requestAnimationFrame(function () { restart(); });
    window.setTimeout(function () { restart(); }, 260);
    if (window.ResizeObserver) {
      try {
        ro = new ResizeObserver(function () { restart(); });
        ro.observe(hostEl);
      } catch (e) { ro = null; }
    }
    return true;
  }

  function restart() {
    if (!canvas || !hostEl) return;
    size();
    particles = make();
  }

  window.addEventListener('resize', function () {
    if (!canvas) return;
    var r = hostEl.getBoundingClientRect();
    if (Math.abs(r.width - w) < 2 && Math.abs(r.height - h) < 2) return;
    restart();
  });

  document.addEventListener('visibilitychange', function () {
    if (!canvas) return;
    if (document.hidden) loop(false);
    else if (!reducedMotion()) loop(true);
  });

  window.FH_AMBIENT = {
    start: start,
    stop: stop,
    restart: restart,
    isOn: function () { return !!canvas && running; }
  };
})();
