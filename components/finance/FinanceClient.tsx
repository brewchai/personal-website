'use client';
import * as React from 'react';
import { Tabs } from '@/components/ui/tabs';
import CompoundInterest from '@/components/finance/CompoundInterest';
import Retirement from '@/components/finance/Retirement';
import GeoArbBudget from '@/components/finance/GeoArbBudget';

export default function FinancesClient() {
    const [tab, setTab] = React.useState('compound');
    const tabs = [
        { id: 'compound', label: 'Compound Interest' },
        { id: 'retire', label: 'Retirement' },
        { id: 'geo', label: 'Geo‑Arbitrage' }
    ];

    return (
        <>
            <h1 className="mb-2 text-2xl font-bold">Finance Toolkit</h1>
            <p className="mb-4 text-sm text-muted">
                Sensible defaults for a traveler in Asia. All calculations run locally in your browser.
            </p>
            <Tabs tabs={tabs} current={tab} onChange={setTab} />
            <div className="space-y-6">
                {tab === 'compound' && <CompoundInterest />}
                {tab === 'retire' && <Retirement />}
                {tab === 'geo' && <GeoArbBudget />}
            </div>
        </>
    );
}
