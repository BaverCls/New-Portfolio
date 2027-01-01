import { limits, rules } from '../src/lib/contact-rules.js';

// Receives the contact form and forwards it by e-mail through Resend.
// Vercel environment variables:
//   RESEND_API_KEY  required, secret
//   CONTACT_TO      optional; where messages arrive
//   CONTACT_FROM    optional; an address on a domain verified in Resend
const defaultTo = 'mustafabavercalis@gmail.com';
const defaultFrom = 'Portfolyo <onboarding@resend.dev>';

const windowMs = 10 * 60 * 1000, maxPerWindow = 3, maxBytes = 12000;
// Kept in the memory of one function instance: enough against a visitor pressing send repeatedly.
const recent = new Map();

const answer = (status, body) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
const oneLine = value => value.replace(/\s+/g, ' ').trim();

function tooMany(ip, now) {
  for (const [key, times] of recent) if (now - times.at(-1) > windowMs) recent.delete(key);
  const times = (recent.get(ip) || []).filter(time => now - time < windowMs);
  if (times.length >= maxPerWindow) return true;
  recent.set(ip, [...times, now]);
  return false;
}

function sameSite(request) {
  try { return new URL(request.headers.get('origin')).host === (request.headers.get('x-forwarded-host') || request.headers.get('host')); } catch { return false; }
}

export async function POST(request) {
  if (!sameSite(request)) return answer(403, { error: 'origin' });
  let data;
  try {
    const body = await request.text();
    if (body.length > maxBytes) return answer(413, { error: 'size' });
    data = JSON.parse(body);
  } catch { return answer(400, { error: 'json' }); }

  const { name, email, message, consent, language, trap, elapsed } = data || {};
  const invalid = Object.entries({ name, email, message }).filter(([id, value]) => typeof value !== 'string' || !rules[id](value)).map(([id]) => id);
  if (!rules.consent(consent)) invalid.push('consent');
  if (invalid.length) return answer(400, { error: 'fields', fields: invalid });
  // People leave the hidden field empty and need more than two seconds to fill in the form.
  if (trap || !(elapsed > 2000)) return answer(400, { error: 'spam' });

  const key = process.env.RESEND_API_KEY;
  if (!key) { console.error('RESEND_API_KEY is not set'); return answer(503, { error: 'setup' }); }
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (tooMany(ip, Date.now())) return answer(429, { error: 'limit' });

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(10000),
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || defaultFrom, to: [process.env.CONTACT_TO || defaultTo], reply_to: email.trim(),
        subject: `Portfolyo mesajı: ${oneLine(name).slice(0, limits.name)}`,
        text: `${message.trim()}\n\n--\n${oneLine(name)}\n${email.trim()}\nSite dili: ${language === 'en' ? 'İngilizce' : 'Türkçe'}\nYurt dışına aktarım için açık rıza: verildi (${new Date().toISOString()})\n\nBu e-postayı yanıtladığınızda cevap doğrudan gönderene gider.`,
      }),
    });
    if (!response.ok) { console.error('Resend refused the message', response.status, (await response.text()).slice(0, 300)); return answer(502, { error: 'delivery' }); }
    return answer(200, { sent: true });
  } catch (error) {
    console.error('Resend could not be reached', error?.name);
    return answer(502, { error: 'delivery' });
  }
}
