// components/ui/slider.tsx
'use client';
import * as React from 'react';

type SliderProps = {
    min?: number;
    max?: number;
    step?: number;
    value: number;
    onChange: (val: number) => void;
    'aria-label'?: string;
};
export function Slider({ min = 0, max = 100, step = 1, value, onChange, ...rest }: SliderProps) {
    return (
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full accent-accent"
            {...rest}
        />
    );
}
