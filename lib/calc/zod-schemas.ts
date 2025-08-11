// lib/calc/zod-schemas.ts
import { z } from 'zod';

export const money = z.number().min(0).max(10_000_000);
export const pct = z.number().min(0).max(100);
export const years = z.number().min(1).max(100);

export const compoundSchema = z.object({
    principal: money,
    monthlyAdd: money,
    years,
    ratePct: pct
});

export const retirementSchema = z.object({
    portfolio: money,
    withdrawMonthly: money,
    years: years.max(70),
    nominalReturnPct: pct,
    inflationPct: pct.max(20),
    taxRatePct: pct
});

export const geoSchema = z.object({
    cityA: z.string().min(1),
    cityB: z.string().min(1),
    rent: money,
    food: money,
    transport: money,
    fun: money,
    other: money
});
