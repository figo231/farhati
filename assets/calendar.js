/* ============================================================
   أضف إلى التقويم — ملف .ics حقيقي + لينك جوجل كالندر
   التذكير (VALARM) جوه تقويم الضيف نفسه.
   ============================================================ */
(function () {
  function pad(n) { return String(n).padStart(2, '0'); }

  /* UTC stamp: YYYYMMDDTHHMMSSZ */
  function stamp(date) {
    return date.getUTCFullYear() + pad(date.getUTCMonth() + 1) + pad(date.getUTCDate()) +
      'T' + pad(date.getUTCHours()) + pad(date.getUTCMinutes()) + pad(date.getUTCSeconds()) + 'Z';
  }

  function esc(text) {
    return String(text || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  }

  function fold(line) {
    if (line.length <= 74) return line;
    var out = [], i = 0;
    while (i < line.length) { out.push(line.slice(i, i + 73)); i += 73; }
    return out.join('\r\n ');
  }

  function eventTitle(inv, lang) {
    if (inv.name2) return lang === 'en' ? `${inv.name1} & ${inv.name2}` : `${inv.name1} و${inv.name2}`;
    return inv.name1 || (lang === 'en' ? 'Celebration' : 'مناسبة');
  }

  function times(inv) {
    var start = new Date(inv.starts_at);
    var hours = Number(inv.duration_hours) || 4;
    var end = new Date(start.getTime() + hours * 3600 * 1000);
    return { start: start, end: end };
  }

  function location(inv) {
    return [inv.venue, inv.address].filter(Boolean).join(' — ');
  }

  function buildIcs(inv, lang) {
    var t = times(inv);
    var reminder = Number(inv.reminder_hours) || 24;
    var title = eventTitle(inv, lang);
    var desc = [
      inv.message || '',
      lang === 'en' ? 'Invitation from Farhati' : 'دعوة من فرحتي'
    ].filter(Boolean).join('\n\n');

    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Farhati//Invitation//AR',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-TIMEZONE:Africa/Cairo',
      'BEGIN:VTIMEZONE',
      'TZID:Africa/Cairo',
      'X-LIC-LOCATION:Africa/Cairo',
      'BEGIN:STANDARD',
      'TZOFFSETFROM:+0200',
      'TZOFFSETTO:+0200',
      'TZNAME:EET',
      'DTSTART:19700101T000000',
      'END:STANDARD',
      'END:VTIMEZONE',
      'BEGIN:VEVENT',
      'UID:' + (inv.id || 'invitation') + '-' + t.start.getTime() + '@farhati',
      'DTSTAMP:' + stamp(new Date()),
      /* بالتوقيت العالمي — أي تقويم يعرضه بالتوقيت المحلي الصح */
      'DTSTART:' + stamp(t.start),
      'DTEND:' + stamp(t.end),
      'SUMMARY:' + esc(title),
      'LOCATION:' + esc(location(inv)),
      'DESCRIPTION:' + esc(desc),
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'DESCRIPTION:' + esc(title),
      'TRIGGER:-PT' + reminder + 'H',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR'
    ];
    return lines.map(fold).join('\r\n') + '\r\n';
  }

  function googleUrl(inv, lang) {
    var t = times(inv);
    var params = new URLSearchParams({
      action: 'TEMPLATE',
      text: eventTitle(inv, lang),
      dates: stamp(t.start) + '/' + stamp(t.end),
      details: [inv.message || '', lang === 'en' ? 'Invitation from Farhati' : 'دعوة من فرحتي'].filter(Boolean).join('\n\n'),
      location: location(inv),
      ctz: 'Africa/Cairo'
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
  }

  function downloadIcs(inv, lang) {
    var ics = buildIcs(inv, lang);
    var blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = (inv.slug || 'invitation') + '.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    return ics;
  }

  window.FH_CAL = { buildIcs: buildIcs, googleUrl: googleUrl, downloadIcs: downloadIcs, eventTitle: eventTitle };
})();
