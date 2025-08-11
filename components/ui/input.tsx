// components/ui/input.tsx
import * as React from 'react';
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
    ({ className = '', ...props }, ref) => (
        <input
            ref={ref}
            className={`w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent ${className}`}
            {...props}
        />
    )
);
Input.displayName = 'Input';
