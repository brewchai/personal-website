// lib/strings.ts
export const formatCurrency = (n: number, currency: 'USD' = 'USD') =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 2 }).format(
        n
    );

export const formatNumber = (n: number) =>
    new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n);

export const roundTo = (n: number, decimals = 2) => {
    const f = Math.pow(10, decimals);
    return Math.round(n * f) / f;
};

export const formatCompact = (n: number, currency?: 'USD') =>
    new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 1,
        ...(currency ? { style: 'currency', currency } : {})
    }).format(n);

