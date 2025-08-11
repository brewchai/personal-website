// components/layout/Header.tsx
'use client';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

const nav = [
    { href: '/blog', label: 'Blog' },
    { href: '/finances', label: 'Finances' },
    { href: '/travel', label: 'Travel' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' }
];

export default function Header() {
    const { theme, setTheme } = useTheme();
    return (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-bg/80 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
                <Link href="/" className="text-xl font-semibold tracking-tight focus-ring">
                    brewiosity
                </Link>
                <nav className="hidden gap-6 md:flex" aria-label="Main">
                    {nav.map((n) => (
                        <Link key={n.href} href={n.href} className="text-sm text-muted hover:text-text">
                            {n.label}
                        </Link>
                    ))}
                </nav>
                <div className="flex items-center gap-3">
                    <button
                        aria-label="Toggle theme"
                        className="focus-ring rounded-xl border border-white/10 bg-white/5 p-2"
                        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                    >
                        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                    </button>
                </div>
            </div>
        </header>
    );
}
