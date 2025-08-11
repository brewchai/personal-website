// app/(marketing)/about/page.tsx
import { site } from '@/data/site';

export const metadata = {
    title: 'About',
    description: 'Who I am, what I do, and what I’m exploring now.'
};

export default function AboutPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">About</h1>
            <p className="text-sm text-muted">
                I’m Ninad—software engineer, traveler, and finance nerd. I write clear, practical notes
                about money, travel, and building products solo.
            </p>
            <section>
                <h2 className="text-lg font-semibold">Skills</h2>
                <ul className="mt-2 grid list-disc gap-1 pl-5 text-sm">
                    <li>TypeScript, React, Next.js</li>
                    <li>Java, Python</li>
                    <li>AWS, Terraform</li>
                    <li>Systems design, API design, product thinking</li>
                </ul>
            </section>
            <section>
                <h2 className="text-lg font-semibold">Timeline</h2>
                <ul className="mt-2 space-y-2 text-sm">
                    <li>2025 — Building tools for solo creators</li>
                    <li>2024 — Traveled across SEA; wrote travel/finance posts</li>
                    <li>2018–2023 — Big tech engineer; platform & infra</li>
                </ul>
            </section>
            <section>
                <h2 className="text-lg font-semibold">Links</h2>
                <ul className="mt-2 space-y-1 text-sm">
                    <li>
                        <a href={site.author.socials.linkedin}>LinkedIn</a>
                    </li>
                    <li>
                        <a href={site.author.socials.instagram}>Instagram</a>
                    </li>
                    <li>
                        <a href={site.author.socials.gumroad}>Gumroad: Negotiate or Lose</a>
                    </li>
                </ul>
            </section>
        </div>
    );
}
