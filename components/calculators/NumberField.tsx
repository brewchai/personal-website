// components/calculators/NumberField.tsx
'use client';
import { Input } from '@/components/ui/input';
import { useId } from 'react';

export default function NumberField({
    label,
    value,
    onChange,
    min = 0,
    step = 1,
    prefix,
    suffix,
    help,
    error,
    id
}: {
    label: string;
    value: number;
    onChange: (v: number) => void;
    min?: number;
    step?: number;
    prefix?: string;
    suffix?: string;
    help?: string;
    error?: string;
    id?: string;
}) {
    const autoId = useId();
    const inputId = id || autoId;
    return (
        <div className="mb-4">
            <label htmlFor={inputId} className="mb-1 block text-sm">
                {label}
            </label>
            <div className="relative">
                {prefix ? <span className="pointer-events-none absolute left-3 top-2 text-sm">{prefix}</span> : null}
                <Input
                    id={inputId}
                    inputMode="decimal"
                    type="number"
                    min={min}
                    step={step}
                    aria-describedby={help ? `${inputId}-desc` : undefined}
                    aria-invalid={!!error}
                    value={Number.isFinite(value) ? value : 0}
                    onChange={(e) => onChange(parseFloat(e.target.value || '0'))}
                    className={`${prefix ? 'pl-8' : ''} ${suffix ? 'pr-10' : ''}`}
                />
                {suffix ? <span className="pointer-events-none absolute right-3 top-2 text-sm">{suffix}</span> : null}
            </div>
            {help ? <p id={`${inputId}-desc`} className="mt-1 text-xs text-muted">{help}</p> : null}
            {error ? <p className="mt-1 text-xs text-red-400">{error}</p> : null}
        </div>
    );
}
