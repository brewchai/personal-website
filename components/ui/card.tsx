// components/ui/card.tsx
import * as React from 'react';
export function Card({ className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`rounded-2xl bg-white/5 p-5 shadow-soft ring-1 ring-white/10 ${className}`}
            {...props}
        />
    );
}
export function CardTitle(props: React.HTMLAttributes<HTMLHeadingElement>) {
    return <h3 className="mb-2 text-lg font-semibold" {...props} />;
}
export function CardDescription(props: React.HTMLAttributes<HTMLParagraphElement>) {
    return <p className="text-sm text-muted" {...props} />;
}
