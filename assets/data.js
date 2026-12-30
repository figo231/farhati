/* ============================================================
   طبقة البيانات — واجهة واحدة، تنفيذين
   api.invitations.list() / get() / getBySlug() / create() / update() / setPublished()
   api.clients.* / api.media.upload() / api.auth.*

   FH_CONFIG.mode = 'stub'      → ديمو كامل بدون أي حساب
   FH_CONFIG.mode = 'supabase'  → نفس الاستدعاءات على Supabase (REST، من غير SDK)
   ============================================================ */
window.api = (function () {
  var cfg = window.FH_CONFIG;
  var MODE = cfg.mode === 'supabase' ? 'supabase' : 'stub';
  var isHttp = location.protocol === 'http:' || location.protocol === 'https:';
  var LS_KEY = 'fh.db.v2';

  function uid(p) { return (p || 'id') + '_' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3); }
  function nowIso() { return new Date().toISOString(); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* ---------------- stub: تخزين محلي ---------------- */
  function lsLoad() {
    try {
      var raw = localStorage.getItem(LS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    var seed = clone(window.FH_SEED || { clients: [], invitations: [], media: [] });
    lsSave(seed);
    return seed;
  }
  function lsSave(db) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(db)); } catch (e) {}
  }

  /* حدود الميديا — رقم واحد بيتغيّر هنا وبيتقري في اللوحة والرسائل */
  var MEDIA_LIMITS = {
    imageBytes: 5 * 1024 * 1024,
    videoBytes: 25 * 1024 * 1024,
    perInvitation: 20,
    imageTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    videoTypes: ['video/mp4', 'video/quicktime', 'video/webm', 'video/x-m4v']
  };

  function extOf(name, mime) {
    var m = String(name || '').match(/\.([a-z0-9]{2,5})$/i);
    if (m) return m[1].toLowerCase();
    return ((mime || '').split('/')[1] || 'bin').replace('jpeg', 'jpg');
  }

  /* رفع بـ XHR عشان نسبة التقدّم تبان */
  function xhrUpload(url, file, onProgress) {
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open('POST', url);
      xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
      xhr.upload.onprogress = function (e) { if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total); };
      xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.responseText);
        else reject(new Error(xhr.responseText || ('HTTP ' + xhr.status)));
      };
      xhr.onerror = function () { reject(new Error('network')); };
      xhr.send(file);
    });
  }

  /* رسالة عربية مفهومة لأخطاء التخزين */
  function mediaError(xhr) {
    var body = '';
    try { body = xhr.responseText || ''; } catch (e) {}
    if (xhr.status === 413 || /too large|exceeded the maximum/i.test(body)) return 'too-large';
    if (xhr.status === 401 || xhr.status === 403 || /row-level security|policy/i.test(body)) return 'denied';
    return 'upload-failed';
  }

  function httpReq(method, path, body) {
    return fetch(path, {
      method: method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store'
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (t) { throw new Error(t || ('HTTP ' + r.status)); });
      return r.status === 204 ? null : r.json();
    });
  }

  /* ---------------- stub: تنفيذ ---------------- */
  var stub = {
    mode: 'stub',
    storage: isHttp ? 'server' : 'local',

    auth: {
      signIn: function () { return Promise.resolve({ user: { email: 'owner@demo' } }); },
      signOut: function () { return Promise.resolve(); },
      user: function () { return Promise.resolve({ email: 'owner@demo' }); }
    },

    clients: {
      list: function (opts) {
        opts = opts || {};
        if (isHttp) return httpReq('GET', '/api/clients' + (opts.search ? '?search=' + encodeURIComponent(opts.search) : ''));
        var db = lsLoad();
        var q = (opts.search || '').trim();
        return Promise.resolve(db.clients.filter(function (c) {
          return !q || (c.name || '').indexOf(q) >= 0 || (c.phone || '').indexOf(q) >= 0;
        }));
      },
      create: function (data) {
        if (isHttp) return httpReq('POST', '/api/clients', data);
        var db = lsLoad();
        var c = Object.assign({ id: uid('cl'), active: true, created_at: nowIso() }, data);
        db.clients.push(c); lsSave(db);
        return Promise.resolve(c);
      },
      update: function (id, patch) {
        if (isHttp) return httpReq('PATCH', '/api/clients/' + id, patch);
        var db = lsLoad();
        var i = db.clients.findIndex(function (c) { return c.id === id; });
        if (i < 0) return Promise.reject(new Error('not found'));
        db.clients[i] = Object.assign(db.clients[i], patch);
        lsSave(db);
        return Promise.resolve(db.clients[i]);
      }
    },

    invitations: {
      list: function (opts) {
        opts = opts || {};
        if (isHttp) {
          var qs = [];
          if (opts.search) qs.push('search=' + encodeURIComponent(opts.search));
          if (opts.status && opts.status !== 'all') qs.push('status=' + opts.status);
          return httpReq('GET', '/api/invitations' + (qs.length ? '?' + qs.join('&') : ''));
        }
        var db = lsLoad();
        var q = (opts.search || '').trim();
        var rows = db.invitations.filter(function (v) {
          if (opts.status === 'live' && !v.published) return false;
          if (opts.status === 'off' && v.published) return false;
          if (!q) return true;
          var client = db.clients.filter(function (c) { return c.id === v.client_id; })[0] || {};
          return [v.name1, v.name2, v.slug, client.name].join(' ').indexOf(q) >= 0;
        }).map(function (v) {
          return decorate(db, v);
        });
        return Promise.resolve(rows.sort(function (a, b) { return (b.created_at || '').localeCompare(a.created_at || ''); }));
      },

      get: function (id) {
        if (isHttp) return httpReq('GET', '/api/invitations/' + id);
        var db = lsLoad();
        var v = db.invitations.filter(function (x) { return x.id === id; })[0];
        return Promise.resolve(v ? decorate(db, v) : null);
      },

      getBySlug: function (slug) {
        if (isHttp) return httpReq('GET', '/api/invitations?slug=' + encodeURIComponent(slug));
        var db = lsLoad();
        var v = db.invitations.filter(function (x) { return x.slug === slug && x.published; })[0];
        return Promise.resolve(v ? decorate(db, v) : null);
      },

      create: function (data) {
        if (isHttp) return httpReq('POST', '/api/invitations', data);
        var db = lsLoad();
        var v = Object.assign({
          id: uid('inv'), published: false, music_enabled: false,
          timezone: 'Africa/Cairo', created_at: nowIso(), updated_at: nowIso()
        }, data);
        v.slug = uniqueSlug(db, v.slug || v.name1);
        db.invitations.push(v);
        (data.photos || []).forEach(function (url, i) {
          db.media.push({ id: uid('md'), invitation_id: v.id, kind: 'photo', url: url, position: i });
        });
        lsSave(db);
        return Promise.resolve(decorate(db, v));
      },

      update: function (id, patch) {
        if (isHttp) return httpReq('PATCH', '/api/invitations/' + id, patch);
        var db = lsLoad();
        var i = db.invitations.findIndex(function (x) { return x.id === id; });
        if (i < 0) return Promise.reject(new Error('not found'));
        var clean = Object.assign({}, patch);
        delete clean.slug;           // اللينك ثابت للأبد
        delete clean.id;
        db.invitations[i] = Object.assign(db.invitations[i], clean, { updated_at: nowIso() });
        if (patch.photos) {
          db.media = db.media.filter(function (m) { return m.invitation_id !== id; });
          patch.photos.forEach(function (url, k) {
            db.media.push({ id: uid('md'), invitation_id: id, kind: 'photo', url: url, position: k });
          });
        }
        lsSave(db);
        return Promise.resolve(decorate(db, db.invitations[i]));
      },

      setPublished: function (id, published) {
        return stub.invitations.update(id, { published: !!published });
      }
    },

    media: {
      limits: MEDIA_LIMITS,

      /* رفع ملف حقيقي مع نسبة تقدّم — نفس المسار في الوضعين */
      upload: function (file, invitationId, kind, onProgress) {
        if (isHttp) {
          return xhrUpload('/api/media-raw?invitation=' + encodeURIComponent(invitationId) +
            '&kind=' + kind + '&ext=' + encodeURIComponent(extOf(file.name, file.type)), file, onProgress)
            .then(function (r) { return JSON.parse(r); });
        }
        return new Promise(function (resolve, reject) {
          var fr = new FileReader();
          fr.onprogress = function (e) { if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total); };
          fr.onload = function () {
            if (onProgress) onProgress(1);
            resolve({ url: fr.result, path: '', size: file.size, mime: file.type });
          };
          fr.onerror = function () { reject(new Error('read failed')); };
          fr.readAsDataURL(file);
        });
      },

      add: function (invitationId, m) {
        if (isHttp) return httpReq('POST', '/api/media-row', Object.assign({ invitation_id: invitationId }, m));
        var db = lsLoad();
        var pos = db.media.filter(function (x) { return x.invitation_id === invitationId; }).length;
        var row = { id: uid('md'), invitation_id: invitationId, kind: m.kind, url: m.url, path: m.path || '',
                    size: m.size || 0, mime: m.mime || '', position: pos };
        db.media.push(row);
        lsSave(db);
        return Promise.resolve(row);
      },

      remove: function (row) {
        if (isHttp) return httpReq('DELETE', '/api/media?id=' + encodeURIComponent(row.id));
        var db = lsLoad();
        db.media = db.media.filter(function (x) { return x.id !== row.id; });
        lsSave(db);
        return Promise.resolve({ ok: true });
      },

      reorder: function (ids) {
        if (isHttp) return httpReq('PATCH', '/api/media-order', { ids: ids });
        var db = lsLoad();
        ids.forEach(function (id, i) {
          db.media.forEach(function (m) { if (m.id === id) m.position = i; });
        });
        lsSave(db);
        return Promise.resolve({ ok: true });
      }
    },

    reset: function () {
      if (isHttp) return httpReq('POST', '/api/reset');
      lsSave(clone(window.FH_SEED));
      return Promise.resolve();
    }
  };

  function decorate(db, v) {
    var client = db.clients.filter(function (c) { return c.id === v.client_id; })[0] || null;
    var rows = db.media.filter(function (m) { return m.invitation_id === v.id; })
      .sort(function (a, b) { return a.position - b.position; });
    return Object.assign({}, v, {
      client_name: client ? client.name : '',
      client_active: client ? client.active !== false : true,
      photos: rows.map(function (m) { return m.url; }),
      media: rows.map(function (m) {
        return { id: m.id, kind: m.kind || 'photo', url: m.url, path: m.path || '',
                 size: m.size || 0, mime: m.mime || '', position: m.position || 0 };
      })
    });
  }

  function uniqueSlug(db, base) {
    var slug = (window.FH && FH.slugify) ? FH.slugify(base) : String(base || 'invitation').toLowerCase();
    if (!slug) slug = 'invitation';
    var candidate = slug, n = 2;
    while (db.invitations.some(function (v) { return v.slug === candidate; })) {
      candidate = slug + '-' + n; n++;
    }
    return candidate;
  }

  /* ---------------- supabase: REST ---------------- */
  var sbState = { token: null, user: null };

  function sbBase() { return (cfg.supabaseUrl || '').replace(/\/$/, ''); }
  function sbHeaders(extra) {
    var h = { apikey: (cfg.supabaseKey || cfg.supabaseAnonKey), 'Content-Type': 'application/json' };
    var token = sbState.token || (function () { try { return localStorage.getItem('fh.token'); } catch (e) { return null; } })();
    if (token) h.Authorization = 'Bearer ' + token;
    return Object.assign(h, extra || {});
  }
  function sbFetch(path, opts) {
    opts = opts || {};
    if (!sbBase() || !(cfg.supabaseKey || cfg.supabaseAnonKey)) {
      return Promise.reject(new Error('Supabase is not configured: set supabaseUrl and supabaseAnonKey in config.js'));
    }
    return fetch(sbBase() + path, {
      method: opts.method || 'GET',
      headers: sbHeaders(opts.headers),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      if (r.status === 204) return null;
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
        if (!r.ok) throw new Error((data && (data.message || data.error_description || data.error)) || ('HTTP ' + r.status));
        return data;
      });
    });
  }

  function sbDecorate(v) {
    if (!v) return null;
    var rows = (v.invitation_media || []).slice()
      .sort(function (a, b) { return (a.position || 0) - (b.position || 0); });
    return Object.assign({}, v, {
      client_name: v.clients ? v.clients.name : '',
      client_active: v.clients ? v.clients.active !== false : true,
      photos: rows.map(function (m) { return m.url; }),
      media: rows.map(function (m) {
        return { id: m.id, kind: m.kind || 'photo', url: m.url, path: m.path || '',
                 size: m.size_bytes || 0, mime: m.mime || '', position: m.position || 0 };
      })
    });
  }

  var INV_SELECT = '*,invitation_media(id,kind,url,path,size_bytes,mime,position)';

  var supabase = {
    mode: 'supabase',
    storage: 'supabase',

    auth: {
      signIn: function (email, password) {
        return sbFetch('/auth/v1/token?grant_type=password', {
          method: 'POST', body: { email: email, password: password }
        }).then(function (data) {
          sbState.token = data.access_token;
          sbState.user = data.user;
          try { localStorage.setItem('fh.token', data.access_token); } catch (e) {}
          return { user: data.user };
        });
      },
      signOut: function () {
        sbState.token = null; sbState.user = null;
        try { localStorage.removeItem('fh.token'); } catch (e) {}
        return Promise.resolve();
      },
      user: function () {
        if (sbState.user) return Promise.resolve(sbState.user);
        var token = null;
        try { token = localStorage.getItem('fh.token'); } catch (e) {}
        if (!token) return Promise.resolve(null);
        sbState.token = token;
        return sbFetch('/auth/v1/user').then(function (u) { sbState.user = u; return u; }).catch(function () { return null; });
      }
    },

    clients: {
      list: function (opts) {
        opts = opts || {};
        var q = '/rest/v1/clients?select=*&order=created_at.desc';
        if (opts.search) q += '&or=(name.ilike.*' + encodeURIComponent(opts.search) + '*,phone.ilike.*' + encodeURIComponent(opts.search) + '*)';
        return sbFetch(q);
      },
      create: function (data) {
        return sbFetch('/rest/v1/clients', { method: 'POST', body: data, headers: { Prefer: 'return=representation' } })
          .then(function (rows) { return rows[0]; });
      },
      update: function (id, patch) {
        return sbFetch('/rest/v1/clients?id=eq.' + id, { method: 'PATCH', body: patch, headers: { Prefer: 'return=representation' } })
          .then(function (rows) { return rows[0]; });
      }
    },

    invitations: {
      list: function (opts) {
        opts = opts || {};
        var q = '/rest/v1/invitations?select=' + encodeURIComponent(INV_SELECT) + '&order=created_at.desc';
        if (opts.status === 'live') q += '&published=is.true';
        if (opts.status === 'off') q += '&published=is.false';
        if (opts.search) q += '&or=(name1.ilike.*' + encodeURIComponent(opts.search) + '*,name2.ilike.*' + encodeURIComponent(opts.search) + '*,slug.ilike.*' + encodeURIComponent(opts.search) + '*)';
        return sbFetch(q).then(function (rows) { return (rows || []).map(sbDecorate); });
      },
      get: function (id) {
        return sbFetch('/rest/v1/invitations?id=eq.' + id + '&select=' + encodeURIComponent(INV_SELECT))
          .then(function (rows) { return sbDecorate(rows && rows[0]); });
      },
      getBySlug: function (slug) {
        return sbFetch('/rest/v1/invitations?slug=eq.' + encodeURIComponent(slug) + '&published=is.true&select=' + encodeURIComponent(INV_SELECT))
          .then(function (rows) { return sbDecorate(rows && rows[0]); });
      },
      create: function (data) {
        var payload = Object.assign({}, data);
        delete payload.photos;
        delete payload.client_name;
        return sbFetch('/rest/v1/invitations', { method: 'POST', body: payload, headers: { Prefer: 'return=representation' } })
          .then(function (rows) {
            var inv = rows[0];
            return supabase.invitations.update(inv.id, { photos: data.photos || [] });
          });
      },
      update: function (id, patch) {
        var payload = Object.assign({}, patch);
        delete payload.slug;
        delete payload.id;
        delete payload.photos;
        delete payload.client_name;
        return sbFetch('/rest/v1/invitations?id=eq.' + id, { method: 'PATCH', body: payload, headers: { Prefer: 'return=representation' } })
          .then(function () {
            if (!patch.photos) return supabase.invitations.get(id);
            return sbFetch('/rest/v1/invitation_media?invitation_id=eq.' + id, { method: 'DELETE' })
              .then(function () {
                if (!patch.photos.length) return null;
                var rows = patch.photos.map(function (url, i) {
                  return { invitation_id: id, kind: 'photo', url: url, position: i };
                });
                return sbFetch('/rest/v1/invitation_media', { method: 'POST', body: rows });
              })
              .then(function () { return supabase.invitations.get(id); });
          });
      },
      setPublished: function (id, published) {
        return supabase.invitations.update(id, { published: !!published });
      }
    },

    media: {
      limits: MEDIA_LIMITS,

      /* الرفع داخل مجلد الدعوة نفسه: <invitation_id>/<kind>-<rand>.<ext> */
      upload: function (file, invitationId, kind, onProgress) {
        var ext = extOf(file.name, file.type);
        var path = invitationId + '/' + kind + '-' + Date.now().toString(36) + '-' +
                   Math.random().toString(36).slice(2, 8) + '.' + ext;
        return new Promise(function (resolve, reject) {
          var xhr = new XMLHttpRequest();
          xhr.open('POST', sbBase() + '/storage/v1/object/' + cfg.storageBucket + '/' + path);
          var h = sbHeaders({ 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'false' });
          Object.keys(h).forEach(function (k) { xhr.setRequestHeader(k, h[k]); });
          xhr.upload.onprogress = function (e) { if (e.lengthComputable && onProgress) onProgress(e.loaded / e.total); };
          xhr.onload = function () {
            if (xhr.status >= 200 && xhr.status < 300) {
              resolve({ url: sbBase() + '/storage/v1/object/public/' + cfg.storageBucket + '/' + path,
                        path: path, size: file.size, mime: file.type });
            } else {
              reject(new Error(mediaError(xhr)));
            }
          };
          xhr.onerror = function () { reject(new Error('network')); };
          xhr.send(file);
        });
      },

      add: function (invitationId, m) {
        return sbFetch('/rest/v1/invitation_media', {
          method: 'POST',
          body: { invitation_id: invitationId, kind: m.kind, url: m.url, path: m.path, size_bytes: m.size,
                  mime: m.mime, position: m.position || 0 },
          headers: { Prefer: 'return=representation' }
        }).then(function (rows) { return rows && rows[0]; });
      },

      remove: function (row) {
        var del = row.path
          ? fetch(sbBase() + '/storage/v1/object/' + cfg.storageBucket + '/' + row.path, {
              method: 'DELETE', headers: sbHeaders({})
            }).catch(function () {})
          : Promise.resolve();
        return del.then(function () {
          return sbFetch('/rest/v1/invitation_media?id=eq.' + encodeURIComponent(row.id), { method: 'DELETE' });
        });
      },

      reorder: function (ids, rows) {
        var byId = {};
        (rows || []).forEach(function (r) { byId[r.id] = r; });
        return ids.reduce(function (p, id, i) {
          return p.then(function () {
            return sbFetch('/rest/v1/invitation_media?id=eq.' + encodeURIComponent(id),
              { method: 'PATCH', body: { position: i } });
          });
        }, Promise.resolve());
      }
    },

    reset: function () { return Promise.reject(new Error('reset is only available in stub mode')); }
  };

  function dataUrlToBlob(dataUrl) {
    var parts = dataUrl.split(',');
    var mime = (parts[0].match(/:(.*?);/) || [])[1] || 'application/octet-stream';
    var bin = atob(parts[1]);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  var impl = MODE === 'supabase' ? supabase : stub;
  /* الأساس: لو التطبيق مستضاف تحت مسار (GitHub Pages: /farhati/) نستخدمه */
  function basePath() {
    var p = location.pathname;
    var idx = p.lastIndexOf('/');
    var dir = idx >= 0 ? p.slice(0, idx + 1) : '/';
    return dir;
  }
  impl.basePath = basePath;
  impl.invitePath = function (slug) {
    /* مسار حقيقي على السيرفر المحلي، ومسار بيعتمد على 404.html على الاستضافة الستاتيك */
    return basePath() + encodeURIComponent(slug);
  };
  impl.publicUrl = function (slug) {
    if (isHttp) return location.origin + basePath() + encodeURIComponent(slug);
    return new URL('invite.html?slug=' + encodeURIComponent(slug), location.href).href;
  };
  impl.mode = MODE;
  return impl;
})();
