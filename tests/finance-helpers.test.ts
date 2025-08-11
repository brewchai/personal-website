// tests/finance-helpers.test.ts
import { describe, it, expect } from 'vitest';
import { compound, realReturn, estimateTaxes } from '@/lib/calc/finance-helpers';

describe('finance helpers', () => {
    it('compounds monthly correctly shape', () => {
        const r = compound(1000, 1200, 2, 6);
        expect(r.series.length).toBe(2);
        expect(r.final).toBeGreaterThan(1000);
    });
    it('realReturn lower than nominal when inflation > 0', () => {
        const rr = realReturn(8, 3);
        expect(rr).toBeLessThan(8);
    });
    it('estimateTaxes is non-negative', () => {
        expect(estimateTaxes(1000, 10)).toBe(100);
        expect(estimateTaxes(0, 10)).toBe(0);
    });
});
