// Optional: sends each contact-form message to you on Telegram.
// Turn it on by adding TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel (see README), then redeploy.

const clip = (v, n) => String(v || '').trim().slice(0, n);

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const text = Buffer.concat(chunks).toString().slice(0, 8000);
  return text ? JSON.parse(text) : {};
}

module.exports = async (req, res) => {
  const reply = code => { res.statusCode = code; res.end(); };
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (req.method !== 'POST') return reply(405);
  if (!token || !chat) return reply(501);

  let b = {};
  try { b = await readBody(req); } catch { return reply(400); }
  if (b._honey) return reply(204); // a spam bot filled the hidden field
  const name = clip(b.name, 120);
  const email = clip(b.email, 120);
  const message = clip(b.message, 3000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) return reply(400);

  const site = clip(req.headers.host, 100) || 'your website';
  const text = `New message from ${site}\nFrom: ${name}\nEmail: ${email}\n\n${message}`;
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    return reply(r.ok ? 204 : 502);
  } catch {
    return reply(502);
  }
};
