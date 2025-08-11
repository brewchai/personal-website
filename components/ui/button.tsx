// components/ui/button.tsx
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const styles = cva(
    'inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none px-4 py-2 shadow-soft',
    {
        variants: {
            variant: {
                default: 'bg-accent text-black hover:opacity-90',
                ghost: 'bg-transparent text-text hover:bg-white/5',
                outline: 'border border-white/15 text-text hover:bg-white/5'
            }
        },
        defaultVariants: { variant: 'default' }
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof styles> { }

export function Button({ className, variant, ...props }: ButtonProps) {
    return <button className={styles({ variant, className })} {...props} />;
}
