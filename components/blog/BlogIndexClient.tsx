'use client';
import * as React from 'react';
import PostCard from '@/components/blog/PostCard';

type Post = {
    slug: string;
    title: string;
    date: string;
    tags?: string[];
    summary: string;
    cover?: string;
};

export default function BlogIndexClient({ posts }: { posts: Post[] }) {
    const tagsAll = Array.from(new Set(posts.flatMap((p) => p.tags ?? []))).sort();
    const ALL = 'all';

    const [q, setQ] = React.useState('');
    const [tag, setTag] = React.useState(ALL);
    const [page, setPage] = React.useState(1);
    const pageSize = 6;

    const filtered = posts.filter((p) => {
        const t = p.tags ?? [];
        const matchesTag = tag === ALL || t.includes(tag);
        const hay = (p.title + ' ' + p.summary + ' ' + t.join(' ')).toLowerCase();
        const matchesQ = !q || hay.includes(q.toLowerCase());
        return matchesTag && matchesQ;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    const slice = filtered.slice((page - 1) * pageSize, page * pageSize);

    React.useEffect(() => setPage(1), [q, tag]);

    return (
        <div>
            <div className="mb-4 flex items-center gap-2">
                <input
                    aria-label="Search posts"
                    placeholder="Search articles…"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
                <button
                    onClick={() => setTag(ALL)}
                    className={`rounded-full px-3 py-1 text-sm ${tag === ALL ? 'bg-accent text-black' : 'bg-white/5'}`}
                    aria-pressed={tag === ALL}
                >
                    All
                </button>
                {tagsAll.map((t) => (
                    <button
                        key={t}
                        onClick={() => setTag(t)}
                        className={`rounded-full px-3 py-1 text-sm ${tag === t ? 'bg-accent text-black' : 'bg-white/5'}`}
                        aria-pressed={tag === t}
                    >
                        {t}
                    </button>
                ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {slice.map((p) => (
                    <PostCard
                        key={p.slug}
                        slug={p.slug}
                        title={p.title}
                        date={p.date}
                        tags={p.tags ?? []}
                        summary={p.summary}
                        cover={p.cover}
                    />
                ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
                <button
                    disabled={page <= 1}
                    onClick={() => setPage((x) => Math.max(1, x - 1))}
                    className="rounded-xl border border-white/10 px-3 py-2 disabled:opacity-50"
                >
                    Prev
                </button>
                <div className="text-sm text-muted">
                    Page {page} / {totalPages}
                </div>
                <button
                    disabled={page >= totalPages}
                    onClick={() => setPage((x) => Math.min(totalPages, x + 1))}
                    className="rounded-xl border border-white/10 px-3 py-2 disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
