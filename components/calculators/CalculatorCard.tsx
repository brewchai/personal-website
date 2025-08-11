// components/calculators/CalculatorCard.tsx
import { Card, CardTitle, CardDescription } from '@/components/ui/card';

export default function CalculatorCard({
    title,
    description,
    left,
    right
}: {
    title: string;
    description: string;
    left: React.ReactNode;
    right: React.ReactNode;
}) {
    return (
        <Card className="grid gap-6 p-6 md:grid-cols-2">
            <div>
                <CardTitle>{title}</CardTitle>
                <CardDescription className="mb-4">{description}</CardDescription>
                {left}
            </div>
            <div>{right}</div>
        </Card>
    );
}
