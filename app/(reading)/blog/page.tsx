// app/(reading)/blog/page.tsx
import { getAllPosts } from '@/lib/mdx';
import BlogIndexClient from '@/components/blog/BlogIndexClient';

export default function BlogIndex() {
    const posts = getAllPosts(); // server-side (uses fs)
    return (
        <div>
            <h1 className="text-2xl font-bold">Blog</h1>
            <div className="mt-4 grid gap-3 md:grid-cols-[1fr,300px]">
                <div>
                    <BlogIndexClient posts={posts} />
                </div>
                <aside className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <h2 className="mb-2 text-sm font-semibold">Tags</h2>
                    {/* Optional: could render a static tag list here too */}
                </aside>
            </div>
        </div>
    );
}
