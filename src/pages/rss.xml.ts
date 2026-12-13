import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';
export async function GET(context:any){
  const posts = (await getCollection('berita',({data})=>!data.draft)).sort((a,b)=>b.data.pubDate.valueOf()-a.data.pubDate.valueOf());
  return rss({
    title:SITE.name, description:SITE.description, site:context.site,
    items:posts.map(p=>({title:p.data.title,description:p.data.description,pubDate:p.data.pubDate,link:`/berita/${p.id}/`,categories:[p.data.category]})),
    customData:'<language>id-ID</language>',
  });
}
