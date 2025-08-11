// tailwind.config.ts
import type { Config } from 'tailwindcss';

export default {
    darkMode: ['class'],
    content: ['./app/**/*.{ts,tsx,mdx}', './components/**/*.{ts,tsx,mdx}', './content/**/*.mdx'],
    theme: {
        extend: {
            colors: {
                bg: '#0b0b0c',
                text: '#f5f5f5',
                muted: '#9ca3af',
                accent: '#0ea5e9'
            },
            boxShadow: {
                soft: '0 10px 30px rgba(0,0,0,0.3)'
            },
            borderRadius: {
                '2xl': '1rem'
            }
        }
    },
    plugins: []
} satisfies Config;
