// components/ui/alert.tsx
export function Alert({ title, children }: { title: string; children?: React.ReactNode }) {
    return (
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="text-sm font-medium">{title}</div>
            {children ? <div className="mt-1 text-sm text-muted">{children}</div> : null}
        </div>
    );
}
