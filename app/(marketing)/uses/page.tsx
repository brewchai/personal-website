// app/(marketing)/uses/page.tsx
import Uses from '@/content/pages/uses.mdx';

export const metadata = { title: 'Uses', description: 'Tools, gear, and software I use.' };

export default function UsesPage() {
    return (
        <article className="prose prose-invert">
            {/* @ts-expect-error RSC rendering MDX */}
            <Uses />
        </article>
    );
}
