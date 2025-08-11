// app/(marketing)/now/page.tsx
import Now from '@/content/pages/now.mdx';

export const metadata = { title: 'Now', description: 'What I’m doing now.' };

export default function NowPage() {
    return (
        <article className="prose prose-invert">
            {/* @ts-expect-error RSC rendering MDX */}
            <Now />
        </article>
    );
}
