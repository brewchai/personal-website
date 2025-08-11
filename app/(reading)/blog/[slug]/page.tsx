// app/(reading)/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import { MDXComponents } from '@/components/blog/MDXComponents';
import Post, { generateStaticParams } from './post-render';

export { generateStaticParams };

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
    const { slug } = params;
    const r = await Post({ slug, components: MDXComponents });
    if (!r) return notFound();
    return r;
}
