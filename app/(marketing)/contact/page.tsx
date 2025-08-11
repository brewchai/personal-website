// app/(marketing)/contact/page.tsx
import { site } from '@/data/site';

export const metadata = { title: 'Contact', description: 'Reach out anytime.' };

export default function ContactPage() {
    return (
        <div className="mx-auto max-w-lg">
            <h1 className="text-2xl font-bold">Contact</h1>
            <p className="mt-1 text-sm text-muted">I read everything. Short and specific messages work best.</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm">
                    Email: <a href="mailto:ninad@example.com" className="text-accent">ninad@example.com</a>
                </p>
                <p className="mt-2 text-sm">
                    Instagram: <a href={site.author.socials.instagram}>@_ninad_m</a>
                </p>
                <p className="mt-2 text-sm">
                    LinkedIn: <a href={site.author.socials.linkedin}>Profile</a>
                </p>
            </div>
        </div>
    );
}
