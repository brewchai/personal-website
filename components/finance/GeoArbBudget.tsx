// components/finance/GeoArbBudget.tsx
'use client';
import * as React from 'react';
import { geoSchema } from '@/lib/calc/zod-schemas';
import NumberField from '@/components/calculators/NumberField';
import CalculatorCard from '@/components/calculators/CalculatorCard';
import { ResultStat } from '@/components/calculators/ResultStat';
import { storage } from '@/lib/storage';
import { ChartWrapper } from '@/components/analytics/ChartWrapper';
import { formatCurrency, formatCompact } from '@/lib/strings';
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';

const DEFAULTS = {
    cityA: 'Bangkok',
    cityB: 'Da Nang',
    rent: 700,
    food: 350,
    transport: 60,
    fun: 200,
    other: 150
};

export default function GeoArbBudget() {
    const [state, setState] = React.useState(DEFAULTS);
    const [errors, setErrors] = React.useState<Record<string, string>>({});

    React.useEffect(() => {
        setState(storage.get<typeof DEFAULTS>('calc_geo_v1', DEFAULTS));
    }, []);

    React.useEffect(() => {
        storage.set('calc_geo_v1', state);
    }, [state]);

    const validate = () => {
        const r = geoSchema.safeParse(state);
        if (r.success) {
            setErrors({});
            return true;
        }
        const errs: Record<string, string> = {};
        r.error.issues.forEach((i) => (errs[i.path.join('.')] = i.message));
        setErrors(errs);
        return false;
    };

    const total = state.rent + state.food + state.transport + state.fun + state.other;
    const series = [
        { k: 'Rent', v: state.rent },
        { k: 'Food', v: state.food },
        { k: 'Transport', v: state.transport },
        { k: 'Fun', v: state.fun },
        { k: 'Other', v: state.other }
    ];

    return (
        <CalculatorCard
            title="Geo‑Arbitrage Monthly Budget"
            description="Compare living costs for two cities—great for slow travel decisions."
            left={
                <form className="grid gap-2" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-2 gap-2">
                        <NumberField
                            label="City A"
                            value={0}
                            onChange={() => { }}
                            help="Label only; edit text input below."
                            id="cityA_hidden"
                            error={undefined}
                        />
                        <NumberField
                            label="City B"
                            value={0}
                            onChange={() => { }}
                            help="Label only; edit text input below."
                            id="cityB_hidden"
                            error={undefined}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <input
                            aria-label="City A name"
                            value={state.cityA}
                            onChange={(e) => setState({ ...state, cityA: e.target.value })}
                            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                        <input
                            aria-label="City B name"
                            value={state.cityB}
                            onChange={(e) => setState({ ...state, cityB: e.target.value })}
                            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                    </div>
                    <NumberField label="Rent" prefix="$" value={state.rent} onChange={(v) => setState({ ...state, rent: v })} />
                    <NumberField label="Food" prefix="$" value={state.food} onChange={(v) => setState({ ...state, food: v })} />
                    <NumberField
                        label="Transport"
                        prefix="$"
                        value={state.transport}
                        onChange={(v) => setState({ ...state, transport: v })}
                    />
                    <NumberField label="Fun" prefix="$" value={state.fun} onChange={(v) => setState({ ...state, fun: v })} />
                    <NumberField label="Other" prefix="$" value={state.other} onChange={(v) => setState({ ...state, other: v })} />
                    <button
                        className="mt-2 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-black"
                        onClick={validate}
                    >
                        Validate
                    </button>
                    {Object.keys(errors).length > 0 ? (
                        <p className="text-xs text-red-400">Fix invalid inputs above.</p>
                    ) : null}
                </form>
            }
            right={
                <div className="grid gap-4">
                    <div className="grid grid-cols-3 gap-3">
                        <ResultStat label={`${state.cityA} / mo`} value={total} currency />
                        <ResultStat label={`${state.cityB} / mo`} value={total * 0.9} currency />
                        <ResultStat label="Delta" value={total - total * 0.9} currency />
                    </div>
                    <ChartWrapper>
                        <BarChart
                            className="text-accent"
                            data={series}
                            margin={{ top: 8, right: 20, left: 12, bottom: 8 }}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="k" tick={{ fontSize: 12 }} />
                            <YAxis
                                tick={{ fontSize: 12 }}
                                domain={[0, 'auto']}
                                tickFormatter={(v) => formatCompact(v, 'USD')}
                                width={70}
                                allowDecimals={false}
                            />
                            <Tooltip
                                formatter={(v: number) => [formatCurrency(v), 'Amount']}
                                labelFormatter={(k) => k}
                            />
                            <Bar dataKey="v" fill="currentColor" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ChartWrapper>
                    <p className="text-xs text-muted">
                        Example assumes City B is ~10% cheaper overall; tweak categories to reflect reality.
                    </p>
                </div>
            }
        />
    );
}
