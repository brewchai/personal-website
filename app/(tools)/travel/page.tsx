// app/(tools)/travel/page.tsx
import { getAllTravel } from '@/lib/mdx';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
    title: 'Travel',
    description: 'Itineraries and trip notes organized by country and city.'
};

export default function TravelPage() {
    const entries = getAllTravel();
    return (
        <div>
            <h1 className="text-2xl font-bold">Travel</h1>
            <p className="mt-1 text-sm text-muted">
                Map‑free, screenshotable, and easy to follow. Country → city → entries.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
                {entries.map((t) => (
                    <article key={t.slug} className="overflow-hidden rounded-2xl border border-white/10">
                        <div className="relative aspect-[16/9] w-full">
                            <Image src="/images/japan.jpg" alt="" fill className="object-cover" />
                        </div>
                        <div className="p-4">
                            <div className="text-xs uppercase tracking-wide text-muted">
                                {t.country} • {t.city} • {t.dates}
                            </div>
                            <h2 className="mt-1 text-lg font-semibold">{t.title}</h2>
                            <p className="mt-1 text-sm text-muted">{t.summary}</p>
                            <Link href={`/travel`} className="mt-3 inline-block text-sm text-accent">
                                Read notes →
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-muted">
                Empty state: Want your city here? I’ll add it soon… or send me a note on the contact page.
            </div>
        </div>
    );
}
