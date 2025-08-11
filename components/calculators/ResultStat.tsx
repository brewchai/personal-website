// components/calculators/ResultStat.tsx
import { formatCurrency, formatNumber } from '@/lib/strings';

export function ResultStat({
    label,
    value,
    currency
}: {
    label: string;
    value: number;
    currency?: boolean;
}) {
    return (
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="text-xs text-muted">{label}</div>
            <div className="text-lg font-semibold">
                {currency ? formatCurrency(value) : formatNumber(value)}
            </div>
        </div>
    );
}
