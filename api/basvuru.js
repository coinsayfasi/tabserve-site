// Ücretsiz deneme başvurusu → Telegram (Vercel Serverless Function)
// Ortam değişkenleri (Vercel > Settings > Environment Variables):
//   TELEGRAM_BOT_TOKEN  — başvuruların gönderileceği bot
//   TELEGRAM_CHAT_ID    — başvuruların düşeceği sohbet/grup
// Tanımlı değilse 503 döner; sayfa e-posta ile gönderme seçeneği gösterir.

const clean = (v, n) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  if (b.web) return res.status(200).json({ ok: true }); // bot tuzağı

  const ad = clean(b.ad, 80), tel = clean(b.telefon, 20), isletme = clean(b.isletme, 100);
  if (ad.length < 2 || isletme.length < 2 || tel.replace(/\D/g, '').length < 10 || !b.kvkk)
    return res.status(400).json({ ok: false, error: 'eksik' });

  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return res.status(503).json({ ok: false, error: 'yapilandirilmadi' });

  const text = [
    '🆕 <b>Ücretsiz deneme başvurusu</b>',
    `👤 ${esc(ad)}`, `📞 ${esc(tel)}`, `🏪 ${esc(isletme)}`,
    `📍 ${esc(clean(b.sehir, 60) || '-')}`,
    `🍽 ${esc(clean(b.tur, 40))} · ${esc(clean(b.sube, 10))} şube`,
    b.not ? `📝 ${esc(clean(b.not, 600))}` : '',
  ].filter(Boolean).join('\n');

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML' }),
    });
    if (!r.ok) throw new Error('telegram ' + r.status);
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ ok: false });
  }
};
