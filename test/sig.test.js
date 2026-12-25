const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('../sig.js');

test('escaping', () => assert.equal(S.esc('<a href="x">&\''), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;'));

test('safe urls', () => {
  assert.equal(S.safeUrl('example.com', ['https', 'http']), 'https://example.com');
  assert.equal(S.safeUrl('javascript:alert(1)', ['https', 'http']), '');
  assert.equal(S.safeUrl('http://x.com/logo.png', ['https']), '');
  assert.equal(S.safeUrl('https://x.com/logo.png', ['https']), 'https://x.com/logo.png');
});

test('phone links', () => {
  assert.equal(S.telHref('+968 9000-0000'), '+96890000000');
  assert.equal(S.waHref('+971 50 000 0000'), 'https://wa.me/971500000000');
  assert.equal(S.waHref(''), '');
});

test('build has no unescaped input and includes fields', () => {
  const html = S.build({ name: 'Sara <b>', nameAr: 'سارة', title: 'Manager', company: 'Acme', phone: '+968 9000 0000', email: 'sara@acme.om', website: 'acme.om', logo: 'javascript:x', template: 'classic', color: 'red' });
  assert.ok(html.includes('Sara &lt;b&gt;'));
  assert.ok(!html.includes('<b>'));
  assert.ok(!html.includes('javascript'));
  assert.ok(html.includes('mailto:sara@acme.om'));
  assert.ok(html.includes('href="https://acme.om"'));
  assert.ok(html.includes('#1E9FE6')); // invalid colour falls back
  assert.ok(html.includes('dir="rtl"'));
  assert.ok(!S.build({ email: 'not-an-email' }).includes('mailto'));
  for (const t of ['classic', 'bar', 'compact']) assert.ok(S.build({ name: 'A', template: t }).startsWith('<table'));
});

test('plain text version', () => {
  assert.equal(S.plain({ name: 'A', title: 'CEO', company: 'B', email: 'a@b.co' }), 'A\nCEO · B\nE a@b.co');
});
