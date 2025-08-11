import FinancesClient from '@/components/finance/FinanceClient';

export const metadata = {
    title: 'Finances',
    description:
        'Three quick calculators: compound interest, retirement runway, and geo‑arbitrage monthly budget.'
};

export default function FinancesPage() {
    return (
        <div>
            <FinancesClient />
        </div>
    );
}
