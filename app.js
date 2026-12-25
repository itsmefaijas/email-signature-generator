(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var F = ['name', 'nameAr', 'title', 'company', 'phone', 'whatsapp', 'email', 'website', 'address', 'logo', 'color', 'template'];
  try { var s = JSON.parse(localStorage.getItem('esg') || '{}'); F.forEach(function (f) { if (s[f] != null) $(f).value = s[f]; }); } catch (_) {}
  function data() { var d = {}; F.forEach(function (f) { d[f] = $(f).value.trim(); }); return d; }
  function update() {
    var d = data(), html = Signature.build(d);
    $('preview').innerHTML = html; // built only from escaped values and checked URLs
    $('src').value = html;
    localStorage.setItem('esg', JSON.stringify(d));
  }
  function done(t) { $('msg').textContent = t; setTimeout(function () { $('msg').textContent = ''; }, 2500); }
  $('copyRich').onclick = function () {
    var html = $('src').value;
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
      navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html], { type: 'text/html' }), 'text/plain': new Blob([Signature.plain(data())], { type: 'text/plain' }) })]).then(function () { done('Copied. Paste it into your email signature box.'); });
    } else {
      var r = document.createRange(); r.selectNodeContents($('preview')); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      try { document.execCommand('copy'); done('Copied.'); } catch (_) { done('Select the preview and copy it.'); } sel.removeAllRanges();
    }
  };
  $('copyHtml').onclick = function () { navigator.clipboard.writeText($('src').value).then(function () { done('HTML copied.'); }); };
  $('copyText').onclick = function () { navigator.clipboard.writeText(Signature.plain(data())).then(function () { done('Plain text copied.'); }); };
  F.forEach(function (f) { $(f).addEventListener('input', update); $(f).addEventListener('change', update); });
  update();
})();
