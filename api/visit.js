// Optional: sends you a Telegram message when someone new opens your site,
// with their rough location, where they came from (for example LinkedIn) and their device.
// No IP address or other personal data is sent.
// Turn it on with TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel (see README).

const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|linkedinbot|whatsapp|telegram|headless|lighthouse|monitor|curl|wget|python|node-fetch/i;

const device = ua => (/ipad|tablet/i.test(ua) ? 'tablet' : /mobi|iphone|android/i.test(ua) ? 'phone' : 'computer');

function source(ref, host) {
  if (!ref) return 'direct or an app';
  try {
    const h = new URL(ref).hostname.replace(/^www\./, '');
    if (h === String(host).replace(/^www\./, '') || /vercel\.app$/.test(h)) return null; // a click between your own pages
    if (/linkedin|lnkd/.test(h)) return 'LinkedIn';
    if (/google\./.test(h)) return 'Google';
    return h;
  } catch {
    return 'unknown';
  }
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const text = Buffer.concat(chunks).toString().slice(0, 2000);
  return text ? JSON.parse(text) : {};
}

module.exports = async (req, res) => {
  res.statusCode = 204;
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  const ua = req.headers['user-agent'] || '';
  if (req.method !== 'POST' || !token || !chat || BOTS.test(ua)) return res.end();

  let body = {};
  try { body = await readBody(req); } catch { return res.end(); }
  const host = req.headers.host || '';
  const from = source(String(body.ref || ''), host);
  if (from === null) return res.end();

  const city = decodeURIComponent(req.headers['x-vercel-ip-city'] || '');
  const country = req.headers['x-vercel-ip-country'] || '';
  const place = [city, country].filter(Boolean).join(', ') || 'unknown place';
  const page = String(body.page || '/').slice(0, 100);
  const text = `New visit to ${host}\nFrom: ${place}\nVia: ${from}\nPage: ${page}\nOn a ${device(ua)}`;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {}
  return res.end();
};
