module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && (!host || new URL(origin).host !== host)) return res.status(403).json({ error: 'Invalid request origin' });

  const rawCookie = req.headers.cookie || '';
  const match = rawCookie.match(/(?:^|;\\s*)salary_admin_session=([^;]+)/);
  if (match) {
    try {
      const token = decodeURIComponent(match[1]);
      await fetch('https://maevmgueqwwgbgizphlz.supabase.co/auth/v1/logout', {
        method: 'POST',
        headers: {
          apikey: 'sb_publishable_Ax5XFpz7Rq8bdE9XqLZ7WQ_ewGxIwLa',
          Authorization: 'Bearer ' + token
        }
      });
    } catch (_) {
      // Always clear the local session cookie, even if revocation is unavailable.
    }
  }

  res.setHeader('Set-Cookie', 'salary_admin_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0');
  return res.status(200).json({ ok: true });
};