// app/api/rss/route.ts
import { getAllPosts } from '@/lib/mdx';
import { site } from '@/data/site';

export async function GET() {
    const posts = getAllPosts();
    const items = posts
        .map(
            (p) => `<item>
<title>${p.title}</title>
<link>${site.url}/blog/${p.slug}</link>
<pubDate>${new Date(p.date).toUTCString()}</pubDate>
<description><![CDATA[${p.summary}]]></description>
</item>`
        )
        .join('\n');

    const xml = `<?xml version="1.0"?>
<rss version="2.0">
<channel>
<title>${site.title}</title>
<link>${site.url}</link>
<description>${site.description}</description>
${items}
</channel>
</rss>`;

    return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml' } });
}
