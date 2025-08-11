// app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="mx-auto max-w-lg text-center">
            <h1 className="text-3xl font-bold">Page not found</h1>
            <p className="mt-2 text-muted">That page doesn’t exist. Try these:</p>
            <div className="mt-4 flex justify-center gap-3">
                <Link href="/" className="rounded-xl border border-white/10 px-3 py-2">
                    Home
                </Link>
                <Link href="/blog" className="rounded-xl border border-white/10 px-3 py-2">
                    Blog
                </Link>
                <Link href="/finances" className="rounded-xl border border-white/10 px-3 py-2">
                    Calculators
                </Link>
            </div>
        </div>
    );
}
