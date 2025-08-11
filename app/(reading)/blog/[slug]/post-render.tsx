// app/(reading)/blog/[slug]/post-render.tsx
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getAllPosts } from '@/lib/mdx';
import MDXComponents from '@/components/blog/MDXComponents';
import { site } from '@/data/site';
import Link from 'next/link';

export async function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Post({
    slug,
    components
}: {
    slug: string;
    components?: any; // not required anymore, we’ll use our default mapping
}) {
    const file = path.join(process.cwd(), 'content', 'posts', `${slug}.mdx`);
    if (!fs.existsSync(file)) return null;

    const raw = fs.readFileSync(file, 'utf-8');
    const { data, content } = matter(raw);

    // Import the compiled MDX
    const Comp = (await import(`@/content/posts/${slug}.mdx`)).default;

    const posts = getAllPosts();
    const idx = posts.findIndex((p) => p.slug === slug);
    const prev = posts[idx + 1];
    const next = posts[idx - 1];

    const words = content.split(/\s+/g).length;
    const minutes = Math.max(1, Math.round(words / 200));

    return (
        <article className="mx-auto max-w-3xl">
            <header className="mb-6">
                <h1 className="text-3xl font-bold">{(data as any).title}</h1>
                <div className="mt-1 text-sm text-muted">
                    {new Date((data as any).date).toDateString()} • {minutes} min read
                </div>
            </header>

            {/* Progress bar */}
            <div className="sticky top-12 z-30 h-1 w-full bg-white/5">
                <ReadingProgress />
            </div>

            <div className="prose prose-invert max-w-none">
                {/* @ts-expect-error Server Component renders MDX module */}
                <Comp components={MDXComponents} />
            </div>

            <hr className="my-8 border-white/10" />
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                <div>{prev ? <Link href={`/blog/${prev.slug}`}>← {prev.title}</Link> : <span />}</div>
                <div>{next ? <Link href={`/blog/${next.slug}`}>{next.title} →</Link> : <span />}</div>
            </div>

            <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'BlogPosting',
                        headline: (data as any).title,
                        datePublished: (data as any).date,
                        author: { '@type': 'Person', name: site.author.name }
                    })
                }}
            />
        </article>
    );
}

// keep your existing ReadingProgress or simplify if needed
function ReadingProgress() {
    return <div className="h-1 bg-accent" style={{ width: 'var(--progress, 0%)' }} aria-hidden id="reading-progress" />;
}

if (typeof window !== 'undefined') {
    const onScroll = () => {
        const el = document.getElementById('reading-progress');
        if (!el) return;
        const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const p = (window.scrollY / Math.max(1, h)) * 100;
        el.style.setProperty('--progress', `${p}%`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
}
