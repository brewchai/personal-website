// components/finance/CompoundInterest.tsx
'use client';
import * as React from 'react';
import { z } from 'zod';
import { compoundSchema } from '@/lib/calc/zod-schemas';
import { compound } from '@/lib/calc/finance-helpers';
import NumberField from '@/components/calculators/NumberField';
import CalculatorCard from '@/components/calculators/CalculatorCard';
import { ResultStat } from '@/components/calculators/ResultStat';
import { storage } from '@/lib/storage';
import { formatCurrency, formatCompact } from '@/lib/strings';
import { ChartWrapper } from '@/components/analytics/ChartWrapper';
import { Area, AreaChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';

const LS_KEY = 'calc_compound_v1';

// at top of file
const DEFAULTS = { principal: 10000, monthlyAdd: 500, years: 10, ratePct: 8 };

export default function CompoundInterest() {
    const [state, setState] = React.useState(DEFAULTS);           // 1) defaults
    const [errors, setErrors] = React.useState<Record<string, string>>({});

    React.useEffect(() => {                                       // 2) hydrate from LS
        setState(storage.get<typeof DEFAULTS>('calc_compound_v1', DEFAULTS));
    }, []);

    React.useEffect(() => {                                       // 3) persist to LS
        storage.set('calc_compound_v1', state);
    }, [state]);

    const validate = () => {
        const r = compoundSchema.safeParse(state);
        if (r.success) {
            setErrors({});
            return true;
        }
        const errs: Record<string, string> = {};
        r.error.issues.forEach((i) => (errs[i.path.join('.')] = i.message));
        setErrors(errs);
        return false;
    };

    const { series, final } = compound(
        state.principal,
        state.monthlyAdd * 12,
        state.years,
        state.ratePct
    );

    return (
        <CalculatorCard
            title="Compound Interest"
            description="Project how savings grow over time. Assumes monthly compounding."
            left={
                <form className="grid gap-2" onSubmit={(e) => e.preventDefault()}>
                    <NumberField
                        label="Starting Amount"
                        prefix="$"
                        value={state.principal}
                        onChange={(v) => setState({ ...state, principal: v })}
                        help="Initial lump sum invested today."
                        error={errors.principal}
                    />
                    <NumberField
                        label="Monthly Contribution"
                        prefix="$"
                        value={state.monthlyAdd}
                        onChange={(v) => setState({ ...state, monthlyAdd: v })}
                        help="How much you add every month."
                        error={errors.monthlyAdd}
                    />
                    <NumberField
                        label="Years"
                        value={state.years}
                        onChange={(v) => setState({ ...state, years: v })}
                        help="Projection length."
                        error={errors.years}
                    />
                    <NumberField
                        label="Annual Return"
                        suffix="%"
                        value={state.ratePct}
                        onChange={(v) => setState({ ...state, ratePct: v })}
                        help="Average yearly return."
                        error={errors.ratePct}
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
                    <div className="grid grid-cols-2 gap-3">
                        <ResultStat label="Final Balance" value={final} currency />
                        <ResultStat
                            label="Total Contributions"
                            value={state.principal + state.monthlyAdd * 12 * state.years}
                            currency
                        />
                    </div>
                    <ChartWrapper>
                        <AreaChart
                            data={series}
                            margin={{ top: 8, right: 20, left: 12, bottom: 8 }}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                            <YAxis
                                tick={{ fontSize: 12 }}
                                domain={['dataMin', 'auto']}
                                tickFormatter={(v) => formatCompact(v, 'USD')}
                                width={70}
                            />
                            <Tooltip
                                formatter={(v: number) => [formatCurrency(v), 'Balance']}
                                labelFormatter={(y) => `Year ${y}`}
                            />
                            <Area type="monotone" dataKey="balance" />
                        </AreaChart>
                    </ChartWrapper>
                </div>
            }
        />
    );
}
