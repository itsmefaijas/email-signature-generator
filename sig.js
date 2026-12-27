/* Email signature HTML builder. Browser: window.Signature. Node: require('./sig.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Signature = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /** Only allow safe link and image addresses. */
  function safeUrl(u, kinds) {
    u = String(u || '').trim(); if (!u) return '';
    if (!/^[a-z]+:/i.test(u) && kinds.indexOf('https') !== -1 && /^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(u)) u = 'https://' + u;
    var m = /^([a-z]+):/i.exec(u); if (!m) return '';
    return kinds.indexOf(m[1].toLowerCase()) !== -1 ? u : '';
  }
  function telHref(p) { var d = String(p || '').replace(/[^\d+]/g, ''); return d.replace(/(?!^)\+/g, ''); }
  function waHref(p) { var d = String(p || '').replace(/\D/g, ''); return d ? 'https://wa.me/' + d : ''; }
  function color(c) { return /^#[0-9a-f]{6}$/i.test(c || '') ? c : '#1E9FE6'; }

  /** d: { name, nameAr, title, company, phone, whatsapp, email, website, address, logo, color, template } */
  function build(d) {
    var c = color(d.color), F = 'font-family:Arial,Helvetica,sans-serif;';
    var logo = safeUrl(d.logo, ['https']);
    var web = safeUrl(d.website, ['https', 'http']);
    var email = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(d.email || '') ? d.email : '';
    var rows = [];
    function row(label, text, href) { if (!text) return; rows.push('<tr><td style="' + F + 'font-size:12px;color:#777;padding:1px 8px 1px 0;">' + esc(label) + '</td><td style="' + F + 'font-size:12px;color:#333;padding:1px 0;">' + (href ? '<a href="' + esc(href) + '" style="color:#333;text-decoration:none;">' + esc(text) + '</a>' : esc(text)) + '</td></tr>'); }
    row('T', d.phone, d.phone ? 'tel:' + telHref(d.phone) : '');
    row('WhatsApp', d.whatsapp, waHref(d.whatsapp));
    row('E', email, email ? 'mailto:' + email : '');
    row('W', web ? web.replace(/^https?:\/\//, '').replace(/\/$/, '') : '', web);
    row('A', d.address, '');
    var socials = [['LinkedIn', d.linkedin], ['Instagram', d.instagram], ['X', d.x], ['Facebook', d.facebook]].map(function (x) {
      var u = safeUrl(x[1], ['https']); return u ? '<a href="' + esc(u) + '" style="' + F + 'font-size:12px;color:' + c + ';text-decoration:none;font-weight:bold;">' + esc(x[0]) + '</a>' : '';
    }).filter(Boolean);
    var cta = safeUrl(d.ctaUrl, ['https', 'http']);
    var extra = (socials.length ? '<div style="margin-top:6px;">' + socials.join('<span style="color:#bbb;"> &nbsp;|&nbsp; </span>') + '</div>' : '') +
      (cta && d.ctaText ? '<div style="margin-top:8px;"><a href="' + esc(cta) + '" style="' + F + 'display:inline-block;background:' + c + ';color:#ffffff;font-size:12px;font-weight:bold;text-decoration:none;padding:6px 12px;border-radius:4px;">' + esc(d.ctaText) + '</a></div>' : '') +
      (d.disclaimer ? '<div style="' + F + 'margin-top:10px;max-width:480px;font-size:10px;line-height:1.4;color:#999;">' + esc(d.disclaimer) + '</div>' : '');
    var nameBlock = '<div style="' + F + 'font-size:16px;font-weight:bold;color:' + c + ';">' + esc(d.name || 'Your Name') + '</div>' +
      (d.nameAr ? '<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;font-size:14px;color:#333;">' + esc(d.nameAr) + '</div>' : '') +
      '<div style="' + F + 'font-size:12px;color:#555;">' + esc([d.title, d.company].filter(Boolean).join(' · ')) + '</div>' +
      (d.titleAr ? '<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;font-size:12px;color:#555;">' + esc(d.titleAr) + '</div>' : '');
    var details = (rows.length ? '<table cellpadding="0" cellspacing="0" border="0" style="margin-top:6px;border-collapse:collapse;">' + rows.join('') + '</table>' : '') + extra;
    var img = logo ? '<img src="' + esc(logo) + '" alt="' + esc(d.company || 'Logo') + '" width="80" style="display:block;border:0;max-width:80px;height:auto;">' : '';
    var t = d.template || 'classic';
    if (t === 'compact') return '<table cellpadding="0" cellspacing="0" border="0"><tr><td>' + nameBlock + details + '</td></tr></table>';
    if (t === 'bar') return '<table cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:3px solid ' + c + ';padding-top:8px;">' + nameBlock + details + (img ? '<div style="margin-top:8px;">' + img + '</div>' : '') + '</td></tr></table>';
    return '<table cellpadding="0" cellspacing="0" border="0"><tr>' + (img ? '<td style="padding-right:12px;border-right:2px solid ' + c + ';vertical-align:top;">' + img + '</td>' : '') + '<td style="padding-left:' + (img ? 12 : 0) + 'px;vertical-align:top;">' + nameBlock + details + '</td></tr></table>';
  }

  function plain(d) {
    return [d.name, d.nameAr, [d.title, d.company].filter(Boolean).join(' · '), d.titleAr, d.phone && 'T ' + d.phone, d.whatsapp && 'WhatsApp ' + d.whatsapp, d.email && 'E ' + d.email, d.website && 'W ' + d.website, d.address, d.disclaimer].filter(Boolean).join('\n');
  }


  /** Parse a CSV of team members: name, title, phone, email (header optional, quotes allowed). */
  function parseTeam(text) {
    var out = [];
    String(text || '').split(/\r?\n/).forEach(function (line, i) {
      if (!line.trim()) return;
      var cells = [], cur = '', q = false;
      for (var k = 0; k < line.length; k++) {
        var ch = line[k];
        if (q) { if (ch === '"' && line[k + 1] === '"') { cur += '"'; k++; } else if (ch === '"') q = false; else cur += ch; }
        else if (ch === '"') q = true; else if (ch === ',' || ch === '\t' || ch === ';') { cells.push(cur.trim()); cur = ''; } else cur += ch;
      }
      cells.push(cur.trim());
      if (i === 0 && /^name$/i.test(cells[0])) return;
      if (cells[0]) out.push({ name: cells[0], title: cells[1] || '', phone: cells[2] || '', email: cells[3] || '', whatsapp: cells[4] || '' });
    });
    return out;
  }

  /** One HTML page with a signature for each team member, sharing the company settings. */
  function teamPage(base, people) {
    var blocks = people.map(function (p) {
      var d = {}; for (var k in base) d[k] = base[k];
      ['name', 'title', 'phone', 'email', 'whatsapp'].forEach(function (f) { d[f] = p[f]; });
      d.nameAr = ''; d.titleAr = '';
      return '<section><h2 style="font:600 14px Arial,sans-serif;color:#666;">' + esc(p.name) + '</h2>' + build(d) + '</section><hr style="border:0;border-top:1px solid #eee;margin:24px 0;">';
    });
    return '<!doctype html><html><head><meta charset="utf-8"><title>Team email signatures</title></head><body style="margin:24px;">' +
      '<p style="font:13px Arial,sans-serif;color:#666;">Select a signature, copy it and paste it into Gmail or Outlook signature settings.</p>' + blocks.join('') + '</body></html>';
  }

  /** A standalone .htm file Outlook for Windows can use as a signature file. */
  function outlookFile(d) {
    return '<!doctype html><html><head><meta charset="utf-8"></head><body>' + build(d) + '</body></html>';
  }

  return { esc: esc, safeUrl: safeUrl, telHref: telHref, waHref: waHref, build: build, plain: plain, parseTeam: parseTeam, teamPage: teamPage, outlookFile: outlookFile };
});
