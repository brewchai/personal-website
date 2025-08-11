// lib/seo.ts
import type { Metadata } from 'next';
import { site } from '@/data/site';

export const baseMetadata: Metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: site.title,
        template: `%s · ${site.title}`
    },
    description: site.description,
    openGraph: {
        type: 'website',
        url: site.url,
        title: site.title,
        description: site.description
    },
    twitter: {
        card: 'summary_large_image',
        title: site.title,
        description: site.description
    },
    alternates: { canonical: site.url },
    robots: { index: true, follow: true }
};
