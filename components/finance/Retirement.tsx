// components/finance/Retirement.tsx
'use client';
import * as React from 'react';
import { retirementSchema } from '@/lib/calc/zod-schemas';
import { estimateTaxes, realReturn, compound } from '@/lib/calc/finance-helpers';
import NumberField from '@/components/calculators/NumberField';
import CalculatorCard from '@/components/calculators/CalculatorCard';
import { ResultStat } from '@/components/calculators/ResultStat';
import { storage } from '@/lib/storage';
import { ChartWrapper } from '@/components/analytics/ChartWrapper';
import { Line, LineChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { formatCurrency, formatCompact } from '@/lib/strings';

const LS_KEY = 'calc_retirement_v1';

const DEFAULTS = {
    portfolio: 250000,
    withdrawMonthly: 1500,
    years: 35,
    nominalReturnPct: 8,
    inflationPct: 3,
    taxRatePct: 5
};

export default function Retirement() {
    const [state, setState] = React.useState(DEFAULTS);
    const [errors, setErrors] = React.useState<Record<string, string>>({});

    React.useEffect(() => {
        setState(storage.get<typeof DEFAULTS>('calc_retirement_v1', DEFAULTS));
    }, []);

    React.useEffect(() => {
        storage.set('calc_retirement_v1', state);
    }, [state]);

    const validate = () => {
        const r = retirementSchema.safeParse(state);
        if (r.success) {
            setErrors({});
            return true;
        }
        const errs: Record<string, string> = {};
        r.error.issues.forEach((i) => (errs[i.path.join('.')] = i.message));
        setErrors(errs);
        return false;
    };

    // Approximate projection with monthly withdrawals vs annual return
    const months = state.years * 12;
    const monthlyReturn = Math.pow(1 + state.nominalReturnPct / 100, 1 / 12) - 1;
    let balance = state.portfolio;
    const series: { month: number; balance: number }[] = [];
    for (let m = 1; m <= months; m++) {
        const tax = estimateTaxes(state.withdrawMonthly, state.taxRatePct);
        balance = balance * (1 + monthlyReturn) - (state.withdrawMonthly + tax);
        series.push({ month: m, balance: Math.max(0, balance) });
        if (balance <= 0) break;
    }

    const real = realReturn(state.nominalReturnPct, state.inflationPct);
    const fundedYears = (series.at(-1)?.month ?? 0) / 12;

    // For context: what if instead of withdrawing you kept saving $500/month?
    const alt = compound(0, 500 * 12, 10, state.nominalReturnPct).final;

    return (
        <CalculatorCard
            title="Retirement Runway"
            description="Estimate how long your portfolio lasts with inflation and taxes in mind."
            left={
                <form className="grid gap-2" onSubmit={(e) => e.preventDefault()}>
                    <NumberField
                        label="Portfolio"
                        prefix="$"
                        value={state.portfolio}
                        onChange={(v) => setState({ ...state, portfolio: v })}
                        help="Current invested amount."
                        error={errors.portfolio}
                    />
                    <NumberField
                        label="Monthly Withdrawal (pre-tax)"
                        prefix="$"
                        value={state.withdrawMonthly}
                        onChange={(v) => setState({ ...state, withdrawMonthly: v })}
                        help="Income you need each month."
                        error={errors.withdrawMonthly}
                    />
                    <NumberField
                        label="Years to Simulate"
                        value={state.years}
                        onChange={(v) => setState({ ...state, years: v })}
                        error={errors.years}
                    />
                    <NumberField
                        label="Nominal Return"
                        suffix="%"
                        value={state.nominalReturnPct}
                        onChange={(v) => setState({ ...state, nominalReturnPct: v })}
                        error={errors.nominalReturnPct}
                    />
                    <NumberField
                        label="Inflation"
                        suffix="%"
                        value={state.inflationPct}
                        onChange={(v) => setState({ ...state, inflationPct: v })}
                        error={errors.inflationPct}
                    />
                    <NumberField
                        label="Tax Rate"
                        suffix="%"
                        value={state.taxRatePct}
                        onChange={(v) => setState({ ...state, taxRatePct: v })}
                        error={errors.taxRatePct}
                    />
                    <button
                        className="mt-2 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-black"
                        onClick={validate}
                    >
                        Validate
                    </button>
                </form>
            }
            right={
                <div className="grid gap-4">
                    <div className="grid grid-cols-3 gap-3">
                        <ResultStat label="Real Return (approx)" value={real} />
                        <ResultStat label="Runway (years)" value={fundedYears} />
                        <ResultStat label="Alt: Save $500/mo (10y)" value={alt} currency />
                    </div>
                    <ChartWrapper>
                        <LineChart
                            data={series}
                            margin={{ top: 8, right: 20, left: 12, bottom: 8 }}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="month"
                                tick={{ fontSize: 12 }}
                                tickFormatter={(m) => Math.ceil(Number(m) / 12).toString()} // ← return string
                                interval={59}      // roughly every 5 years if 12 ticks per year
                                label={{ value: 'Years', position: 'insideBottomRight', offset: -4 }}
                                minTickGap={10}
                            />
                            <YAxis
                                tick={{ fontSize: 12 }}
                                domain={['dataMin', 'auto']}
                                tickFormatter={(v) => formatCompact(v, 'USD')}
                                width={70}
                            />
                            <Tooltip
                                formatter={(v: number) => [formatCurrency(v), 'Balance']}
                                labelFormatter={(m) => `Year ${Math.ceil(Number(m) / 12)}`}
                            />
                            <Line type="monotone" dataKey="balance" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ChartWrapper>

                </div>
            }
        />
    );
}
