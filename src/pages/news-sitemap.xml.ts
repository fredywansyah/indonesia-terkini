import { getCollection } from 'astro:content';

// Google News sitemap: hanya artikel 2 hari terakhir saat build.
// Build berjalan tiap push artikel baru, jadi isinya selalu segar.
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
   .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export async function GET(context: any) {
  const cutoff = Date.now() - 2 * 24 * 60 * 60 * 1000;
  const posts = (await getCollection('berita', ({ data }) => !data.draft))
    .filter((p) => p.data.pubDate.valueOf() >= cutoff)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .slice(0, 1000);
  const items = posts.map((p) => {
    const loc = new URL(`/berita/${p.id}/`, context.site).href;
    return `  <url>\n    <loc>${esc(loc)}</loc>\n    <news:news>\n      <news:publication>\n        <news:name>Indonesia Terkini</news:name>\n        <news:language>id</news:language>\n      </news:publication>\n      <news:publication_date>${p.data.pubDate.toISOString()}</news:publication_date>\n      <news:title>${esc(p.data.title)}</news:title>\n    </news:news>\n  </url>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n${items}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
