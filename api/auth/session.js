const SUPABASE_URL = 'https://maevmgueqwwgbgizphlz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Ax5XFpz7Rq8bdE9XqLZ7WQ_ewGxIwLa';
const ADMIN_EMAIL = 'gabrielasante.org@gmail.com';

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') {
    const cookies = (req.headers.cookie || '').split(';').map(part => part.trim());
    const entry = cookies.find(part => part.startsWith('salary_admin_session='));
    if (!entry) return res.status(200).json({ authenticated: false });
    let sessionToken;
    try { sessionToken = decodeURIComponent(entry.slice('salary_admin_session='.length)); } catch (_) {
      return res.status(200).json({ authenticated: false });
    }
    try {
      const response = await fetch(SUPABASE_URL + '/auth/v1/user', {
        headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + sessionToken }
      });
      if (!response.ok) return res.status(200).json({ authenticated: false });
      const user = await response.json();
      return res.status(200).json({
        authenticated: Boolean(user.email && user.email.toLowerCase() === ADMIN_EMAIL)
      });
    } catch (_) {
      return res.status(200).json({ authenticated: false });
    }
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (!origin || new URL(origin).host !== host) return res.status(403).json({ error: 'Invalid request origin' });
  const token = req.body && req.body.access_token;
  if (typeof token !== 'string' || token.length < 20 || token.length > 5000) return res.status(400).json({ error: 'Missing or invalid session token' });

  try {
    const response = await fetch(SUPABASE_URL + '/auth/v1/user', {
      headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + token }
    });
    if (!response.ok) return res.status(401).json({ error: 'Your session could not be verified. Please sign in again.' });
    const user = await response.json();
    if (!user.email || user.email.toLowerCase() !== ADMIN_EMAIL) return res.status(403).json({ error: 'This account is not authorised for the salary tracker.' });
    // Eight-hour absolute cap; the browser enforces the shorter 30-minute idle timeout.
    res.setHeader('Set-Cookie', 'salary_admin_session=' + encodeURIComponent(token) + '; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=28800');
    return res.status(200).json({ ok: true });
  } catch (_) {
    return res.status(502).json({ error: 'Authentication service unavailable. Please try again.' });
  }
};