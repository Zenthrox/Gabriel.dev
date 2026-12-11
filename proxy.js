const SUPABASE_URL = 'https://maevmgueqwwgbgizphlz.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Ax5XFpz7Rq8bdE9XqLZ7WQ_ewGxIwLa';
const ADMIN_EMAIL = 'gabrielasante.org@gmail.com';

export const config = { matcher: ['/salary.html'] };

export default async function proxy(request) {
  const token = request.headers.get('cookie')?.match(/(?:^|;\\s*)salary_admin_session=([^;]+)/)?.[1];
  if (token) {
    try {
      const response = await fetch(SUPABASE_URL + '/auth/v1/user', {
        headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + decodeURIComponent(token) },
        cache: 'no-store'
      });
      if (response.ok) {
        const user = await response.json();
        if (user.email && user.email.toLowerCase() === ADMIN_EMAIL) {
          const headers = new Headers();
          headers.set('Cache-Control', 'private, no-store, max-age=0');
          headers.set('X-Robots-Tag', 'noindex, nofollow');
          return new Response(null, { status: 200, headers: { 'x-middleware-next': '1', 'cache-control': 'private, no-store, max-age=0', 'x-robots-tag': 'noindex, nofollow' } });
        }
      }
    } catch (_) {}
  }
  const destination = new URL('/admin-login.html?next=salary', request.url);
  return Response.redirect(destination, 302);
}