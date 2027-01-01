import test from 'node:test';
import assert from 'node:assert/strict';
import { POST } from '../api/contact.js';
import { loadContent } from '../scripts/content-utils.mjs';

const { messages } = await loadContent('../src/i18n/messages.ts');

const good = { name: 'Deneme Kişi', email: 'deneme@example.com', message: 'Merhaba, bir web sitesi fikrim var.', consent: true, language: 'tr', trap: '', elapsed: 9000 };
let visitor = 0;
const send = (data, headers = {}) => POST(new Request('https://site.test/api/contact/', {
  method: 'POST', body: typeof data === 'string' ? data : JSON.stringify(data),
  headers: { host: 'site.test', origin: 'https://site.test', 'x-real-ip': `10.0.0.${visitor++}`, ...headers },
}));

async function withResend(reply, run) {
  const calls = [], original = { fetch: globalThis.fetch, error: console.error, key: process.env.RESEND_API_KEY };
  globalThis.fetch = async (url, options) => { calls.push({ url, ...options, body: JSON.parse(options.body) }); return reply(); };
  console.error = () => {};
  process.env.RESEND_API_KEY = 'test-key';
  try { await run(calls); } finally {
    globalThis.fetch = original.fetch; console.error = original.error;
    if (original.key === undefined) delete process.env.RESEND_API_KEY; else process.env.RESEND_API_KEY = original.key;
  }
}
const ok = () => Response.json({ id: '1' });

test('a valid message is forwarded once, and replies go to the visitor', () => withResend(ok, async calls => {
  const response = await send({ ...good, name: 'Ad\r\nBcc: x@example.com' });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { sent: true });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://api.resend.com/emails');
  assert.equal(calls[0].headers.authorization, 'Bearer test-key');
  assert.equal(calls[0].body.reply_to, good.email);
  assert.equal(calls[0].body.to.length, 1);
  assert(!/[\r\n]/.test(calls[0].body.subject));
  assert(calls[0].body.text.includes(good.message));
}));

test('every ready-made opening sentence can be sent as it is', () => withResend(ok, async calls => {
  const starts = Object.values(messages).flatMap(t => Object.values(t.contact.ideas).map(idea => idea.start)).filter(Boolean);
  assert(starts.length >= 6);
  for (const message of starts) assert.equal((await send({ ...good, message })).status, 200, message);
  assert.equal(calls.length, starts.length);
}));

test('wrong, oversized, automated and foreign requests are refused before sending', () => withResend(ok, async calls => {
  const status = async (data, headers) => (await send(data, headers)).status;
  assert.equal(await status({ ...good, name: ' ' }), 400);
  assert.equal(await status({ ...good, email: 'a@b' }), 400);
  assert.equal(await status({ ...good, email: 'a@b.com, c@d.com' }), 400);
  assert.equal(await status({ ...good, message: 'kısa' }), 400);
  assert.equal(await status({ ...good, message: 'x'.repeat(2001) }), 400);
  assert.equal(await status({ ...good, message: { a: 1 } }), 400);
  assert.equal(await status({ ...good, consent: undefined }), 400);
  assert.equal(await status({ ...good, consent: 'true' }), 400);
  assert.equal(await status({ ...good, trap: 'dolu' }), 400);
  assert.equal(await status({ ...good, elapsed: 300 }), 400);
  assert.equal(await status('{'), 400);
  assert.equal(await status('null'), 400);
  assert.equal(await status('x'.repeat(13000)), 413);
  assert.equal(await status(good, { origin: 'https://baska.test' }), 403);
  assert.equal(await status(good, { origin: '' }), 403);
  assert.equal(calls.length, 0);
}));

test('one visitor can send three messages in ten minutes', () => withResend(ok, async calls => {
  const headers = { 'x-real-ip': '10.9.9.9' }, results = [];
  for (let i = 0; i < 4; i++) results.push((await send(good, headers)).status);
  assert.deepEqual(results, [200, 200, 200, 429]);
  assert.equal((await send(good)).status, 200);
  assert.equal(calls.length, 4);
}));

test('a delivery problem or a missing key is never reported as sent', async () => {
  await withResend(() => new Response('no', { status: 403 }), async () => assert.equal((await send(good)).status, 502));
  await withResend(() => { throw new Error('offline'); }, async () => assert.equal((await send(good)).status, 502));
  await withResend(ok, async calls => { delete process.env.RESEND_API_KEY; assert.equal((await send(good)).status, 503); assert.equal(calls.length, 0); });
});
