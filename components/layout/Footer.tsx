// components/layout/Footer.tsx
import Link from 'next/link';
import { site } from '@/data/site';

export default function Footer() {
    return (
        <footer className="mt-16 border-t border-white/10">
            <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-muted">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>© {new Date().getFullYear()} {site.author.name}</div>
                    <div className="flex gap-4">
                        <Link href={site.author.socials.instagram}>Instagram</Link>
                        <Link href={site.author.socials.linkedin}>LinkedIn</Link>
                        <Link href={site.author.socials.gumroad}>Gumroad</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
