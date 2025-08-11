// components/blog/MDXComponents.tsx
import * as React from 'react';

const H2 = (props: React.HTMLAttributes<HTMLHeadingElement>) => {
    const text = String(props.children ?? '');
    const id = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
    return (
        <h2 id={id} className="mt-8 scroll-mt-24 text-2xl font-semibold">
            <a href={`#${id}`} className="no-underline hover:underline">
                {props.children}
            </a>
        </h2>
    );
};

const Pre = (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="relative overflow-auto rounded-xl bg-black/60 p-4" {...props} />
);

const InlineCode = (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="rounded bg-white/10 px-1 py-0.5 text-sm" {...props} />
);

// Export a plain object (server-safe)
const MDXComponents = {
    h2: H2,
    pre: Pre,
    code: InlineCode,
    Callout: ({ children }: { children: React.ReactNode }) => (
        <div className="my-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">{children}</div>
    )
};

export default MDXComponents;
