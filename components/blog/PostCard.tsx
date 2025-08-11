// components/blog/PostCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import TagPill from './TagPill';
import { Card } from '@/components/ui/card';

export default function PostCard({
    slug,
    title,
    date,
    tags = [],           // 👈 default here
    summary,
    cover
}: {
    slug: string;
    title: string;
    date: string;
    tags?: string[];     // 👈 optional
    summary: string;
    cover?: string;
}) {
    return (
        <Card className="group overflow-hidden p-0">
            <Link href={`/blog/${slug}`} className="block focus-ring">
                <div className="relative aspect-[16/9] w-full">
                    <Image
                        src={cover || '/images/cover-default.jpg'}
                        alt=""
                        fill
                        unoptimized
                        priority={false}
                        sizes="(max-width:768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                </div>
                <div className="p-4">
                    <div className="mb-2 flex flex-wrap gap-2">
                        {tags.map((t) => (
                            <TagPill key={t} tag={t} />
                        ))}
                    </div>
                    <h3 className="mb-1 text-lg font-semibold">{title}</h3>
                    <time className="text-xs text-muted">{new Date(date).toDateString()}</time>
                    <p className="mt-2 text-sm text-muted">{summary}</p>
                </div>
            </Link>
        </Card>
    );
}

