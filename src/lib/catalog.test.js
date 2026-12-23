import { describe, expect, it } from 'vitest';
import { products } from '../data/products';
import { EMPTY_FILTERS, PRICE_BANDS, currentPrice, filterProducts, formatPrice, sortProducts } from './catalog';

const filter = (change) => filterProducts(products, { ...EMPTY_FILTERS, ...change });

describe('filterProducts', () => {
    it('returns everything when no filter is set', () => {
        expect(filter({})).toHaveLength(products.length);
    });

    it('combines category, colour and search', () => {
        const result = filter({ category: 'Bags', colors: ['Red', 'Blue'], query: 'gold clasp' });
        expect(result.map((p) => p.id)).toEqual(['top-handle-mini']);
    });

    it('uses the sale price for price bands', () => {
        const ids = filter({ bands: ['50-75'] }).map((p) => p.id);
        expect(ids).toContain('chain-flap-bag');
    });

    it('puts every price in exactly one band', () => {
        const sample = (price) => [{ name: '', category: '', color: '', description: '', price }];
        for (const price of [0, 4999, 5000, 5001, 7499, 7500, 99999]) {
            const matches = PRICE_BANDS.filter(
                ({ id }) => filterProducts(sample(price), { ...EMPTY_FILTERS, bands: [id] }).length
            );
            expect(matches).toHaveLength(1);
        }
    });
});

describe('sortProducts', () => {
    it('sorts by the price the customer pays, without changing the original list', () => {
        const before = [...products];
        const prices = sortProducts(products, 'price-asc').map(currentPrice);
        expect(prices).toEqual([...prices].sort((a, b) => a - b));
        expect(products).toEqual(before);
    });
});

it('formats cents as dollars', () => {
    expect(formatPrice(123456)).toBe('$1,234.56');
});
