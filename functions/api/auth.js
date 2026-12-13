// Memulai login GitHub untuk Panel Redaksi (Decap CMS).
// Butuh secret di Cloudflare Pages: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET.
export async function onRequest({ request, env }) {
  if (!env.GITHUB_CLIENT_ID) {
    return new Response('GITHUB_CLIENT_ID belum diatur di Cloudflare Pages.', { status: 500 });
  }
  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const redirectUri = `${url.origin}/api/callback`;
  const authUrl = 'https://github.com/login/oauth/authorize'
    + `?client_id=${encodeURIComponent(env.GITHUB_CLIENT_ID)}`
    + `&redirect_uri=${encodeURIComponent(redirectUri)}`
    + `&scope=${encodeURIComponent('repo,user')}`
    + `&state=${state}`;
  return new Response(null, {
    status: 302,
    headers: {
      Location: authUrl,
      'Set-Cookie': `decap_state=${state}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
    },
  });
}
