// Menyelesaikan login GitHub dan menyerahkan token ke Decap CMS
// melalui handshake postMessage resmi Decap.
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = request.headers.get('Cookie') || '';
  const saved = (cookie.match(/decap_state=([^;]+)/) || [])[1];
  const page = (status, payload) => new Response(`<!doctype html><html><body><script>
    (function(){
      function receive(e){
        window.opener.postMessage('authorization:github:${status}:${JSON.stringify(payload)}', e.origin);
      }
      window.addEventListener('message', receive, false);
      window.opener.postMessage('authorizing:github', '*');
    })();
  <\/script></body></html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });

  if (!code || !state || state !== saved) return page('error', { error: 'State tidak valid. Coba login lagi.' });
  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${url.origin}/api/callback`,
    }),
  });
  const data = await res.json();
  if (!data.access_token) return page('error', { error: 'GitHub tidak memberi token.' });
  return page('success', { token: data.access_token, provider: 'github' });
}
