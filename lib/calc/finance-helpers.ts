// lib/calc/finance-helpers.ts
export function inflationAdjust(amount: number, inflationRatePct: number, years: number) {
    const r = inflationRatePct / 100;
    return amount * Math.pow(1 + r, years);
}

export function realReturn(nominalPct: number, inflationPct: number) {
    const n = nominalPct / 100;
    const i = inflationPct / 100;
    return ((1 + n) / (1 + i) - 1) * 100;
}

export function compound(
    principal: number,
    yearlyAdd: number,
    years: number,
    ratePct: number,
    compoundsPerYear = 12
) {
    const r = ratePct / 100 / compoundsPerYear;
    let balance = principal;
    const data: { year: number; balance: number }[] = [];
    for (let y = 1; y <= years; y++) {
        for (let p = 0; p < compoundsPerYear; p++) {
            balance = balance * (1 + r) + yearlyAdd / compoundsPerYear;
        }
        data.push({ year: y, balance });
    }
    return { final: balance, series: data };
}

export function estimateTaxes(annualWithdrawal: number, taxRatePct: number) {
    return Math.max(0, (taxRatePct / 100) * annualWithdrawal);
}
