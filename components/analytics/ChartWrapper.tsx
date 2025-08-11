// components/analytics/ChartWrapper.tsx
'use client';
import { ResponsiveContainer } from 'recharts';
import * as React from 'react';

// export function ChartWrapper({ children }: { children: React.ReactNode }) {
//     return (
//         <div className="h-64 w-full rounded-2xl border border-white/10 bg-white/5 p-2">
//             <ResponsiveContainer width="100%" height="100%">
//                 {children as any}
//             </ResponsiveContainer>
//         </div>
//     );
// }

export function ChartWrapper({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-72 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
                {children as any}
            </ResponsiveContainer>
        </div>
    );
}



