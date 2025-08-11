// app/api/sitemap/route.ts
import { getAllPosts } from '@/lib/mdx';
import { site } from '@/data/site';

export async function GET() {
    const staticPages = ['/', '/blog', '/finances', '/travel', '/about', '/contact', '/now', '/uses'];
    const posts = getAllPosts().map((p) => `/blog/${p.slug}`);
    const urls = [...staticPages, ...posts]
        .map((u) => `<url><loc>${site.url}${u}</loc><changefreq>weekly</changefreq></url>`)
        .join('\n');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
    return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
