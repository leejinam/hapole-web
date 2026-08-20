const { neon } = require('@neondatabase/serverless');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'method not allowed' });
    return;
  }
  const { name, email, consent } = req.body || {};
  if (consent !== true) {
    res.status(400).json({ ok: false, error: 'consent required' });
    return;
  }
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!trimmedName || trimmedName.length > 50) {
    res.status(400).json({ ok: false, error: 'invalid name' });
    return;
  }
  if (!EMAIL_RE.test(trimmedEmail) || trimmedEmail.length > 254) {
    res.status(400).json({ ok: false, error: 'invalid email' });
    return;
  }
  try {
    const sql = neon(process.env.DATABASE_URL);
    await sql`INSERT INTO launch_subscribers (name, email) VALUES (${trimmedName}, ${trimmedEmail}) ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name`;
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: 'server error' });
  }
};
