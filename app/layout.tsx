// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { baseMetadata } from '@/lib/seo';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SkipLink from '@/components/layout/SkipLink';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { ToastProviderInner } from '@/components/ui/use-toast';
import { ToastProvider } from '@/components/providers/ToastProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = baseMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={inter.className} suppressHydrationWarning>
            <body>
                <ThemeProvider>
                    <ToastProviderInner>
                        <SkipLink />
                        <Header />
                        <main id="content" className="mx-auto max-w-5xl px-4 py-8">
                            {children}
                        </main>
                        <Footer />
                        <ToastProvider />
                    </ToastProviderInner>
                </ThemeProvider>
            </body>
        </html>
    );
}
