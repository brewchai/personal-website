// components/ui/use-toast.tsx
'use client';
import * as React from 'react';

type Toast = { id: number; title: string; description?: string };
const ToastContext = React.createContext<{
    toasts: Toast[];
    push: (t: Omit<Toast, 'id'>) => void;
    remove: (id: number) => void;
} | null>(null);

export function useToast() {
    const ctx = React.useContext(ToastContext);
    if (!ctx) throw new Error('useToast outside provider');
    return ctx;
}

export function Toaster() {
    const { toasts, remove } = useToast();
    return (
        <div className="pointer-events-none fixed bottom-4 right-4 z-50 space-y-2">
            {toasts.map((t) => (
                <div
                    key={t.id}
                    className="pointer-events-auto rounded-xl bg-white/10 p-4 backdrop-blur"
                    role="status"
                >
                    <div className="text-sm font-semibold">{t.title}</div>
                    {t.description ? <div className="text-sm text-muted">{t.description}</div> : null}
                    <button
                        className="mt-2 text-xs text-accent underline"
                        onClick={() => remove(t.id)}
                        aria-label="Dismiss"
                    >
                        Dismiss
                    </button>
                </div>
            ))}
        </div>
    );
}

export function ToastProviderInner({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = React.useState<Toast[]>([]);
    const push = React.useCallback((t: Omit<Toast, 'id'>) => {
        setToasts((s) => [...s, { ...t, id: Date.now() + Math.random() }]);
    }, []);
    const remove = React.useCallback((id: number) => {
        setToasts((s) => s.filter((x) => x.id !== id));
    }, []);
    return (
        <ToastContext.Provider value={{ toasts, push, remove }}>{children}</ToastContext.Provider>
    );
}
