// app/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';
import PostCard from '@/components/blog/PostCard';

export const metadata = {
    title: 'Home',
    description:
        'Hi, I’m brewiosity. I write about travel, money, and building things. Explore calculators, itineraries, and essays.'
};

export default function HomePage() {
    const posts = getAllPosts().slice(0, 3);
    return (
        <div className="space-y-12">
            <section aria-label="Hero" className="grid items-center gap-8 md:grid-cols-2">
                <div>
                    <h1 className="text-3xl font-bold">Hi, I’m brewiosity.</h1>
                    <p className="mt-3 text-muted">
                        Techie turned traveler… obsessed with clear thinking about money, designing better tools,
                        and writing things worth saving.
                    </p>
                    <div className="mt-6 flex gap-3">
                        <Link
                            href="/blog"
                            className="rounded-2xl bg-accent px-4 py-2 text-sm font-medium text-black"
                        >
                            Read the blog
                        </Link>
                        <Link href="/finances" className="rounded-2xl border border-white/15 px-4 py-2 text-sm">
                            Try the calculators
                        </Link>
                    </div>
                </div>
                <div className="relative hidden aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-soft md:block">
                    <Image src="/images/travel.jpg" alt="" fill className="object-cover" />
                </div>
            </section>

            <section aria-label="Highlights" className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <h2 className="text-xl font-semibold">Travel</h2>
                    <p className="mt-2 text-sm text-muted">
                        Practical itineraries and notes—no fluff, no maps required.
                    </p>
                    <Link href="/travel" className="mt-4 inline-block text-sm text-accent">
                        See itineraries →
                    </Link>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                    <h2 className="text-xl font-semibold">Finances</h2>
                    <p className="mt-2 text-sm text-muted">
                        Three fast calculators: compound interest, retirement runway, and geo‑arbitrage budget.
                    </p>
                    <Link href="/finances" className="mt-4 inline-block text-sm text-accent">
                        Open toolkit →
                    </Link>
                </div>
            </section>

            <section aria-label="Latest posts">
                <h2 className="mb-4 text-xl font-semibold">Latest posts</h2>
                <div className="grid gap-4 md:grid-cols-3">
                    {posts.map((p) => (
                        <PostCard
                            key={p.slug}
                            slug={p.slug}
                            title={p.title}
                            date={p.date}
                            tags={p.tags}
                            summary={p.summary}
                            cover={p.cover}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}
