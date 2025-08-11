// components/ui/tabs.tsx
'use client';
import * as React from 'react';

export function Tabs({
    tabs,
    current,
    onChange
}: {
    tabs: { id: string; label: string }[];
    current: string;
    onChange: (id: string) => void;
}) {
    return (
        <div role="tablist" aria-label="Calculator tabs" className="mb-4 flex gap-2">
            {tabs.map((t) => (
                <button
                    key={t.id}
                    role="tab"
                    aria-selected={current === t.id}
                    onClick={() => onChange(t.id)}
                    className={`rounded-xl px-3 py-1.5 text-sm ${current === t.id ? 'bg-accent text-black' : 'bg-white/5 text-text hover:bg-white/10'
                        }`}
                >
                    {t.label}
                </button>
            ))}
        </div>
    );
}
