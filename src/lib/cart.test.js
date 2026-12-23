import { describe, expect, it } from 'vitest';
import { products } from '../data/products';
import { MAX_QUANTITY, cartDetails, cartReducer, loadCart, saveCart } from './cart';

const line = { id: 'air-runners', size: '40', quantity: 1 };

describe('cartReducer', () => {
    it('raises the quantity when the same size is added again', () => {
        const cart = cartReducer([line], { type: 'add', id: line.id, size: '40' });
        expect(cart).toEqual([{ ...line, quantity: 2 }]);
    });

    it('keeps different sizes on separate lines', () => {
        expect(cartReducer([line], { type: 'add', id: line.id, size: '41' })).toHaveLength(2);
    });

    it('caps the quantity and removes the line at zero', () => {
        const target = { type: 'setQuantity', id: line.id, size: '40' };
        expect(cartReducer([line], { ...target, quantity: 99 })[0].quantity).toBe(MAX_QUANTITY);
        expect(cartReducer([line], { ...target, quantity: 0 })).toEqual([]);
    });
});

it('totals the cart with sale prices and ignores unknown products', () => {
    const cart = [
        { id: 'chain-flap-bag', size: 'One size', quantity: 2 },
        { id: 'discontinued', size: 'M', quantity: 1 },
    ];
    expect(cartDetails(cart, products)).toMatchObject({ count: 2, subtotal: 14200 });
});

describe('saved cart', () => {
    it('loads what was saved', () => {
        saveCart([line]);
        expect(loadCart()).toEqual([line]);
    });

    it('survives damaged data', () => {
        localStorage.setItem('huebox-cart', '{oops');
        expect(loadCart()).toEqual([]);
        localStorage.setItem('huebox-cart', JSON.stringify([null, { ...line, quantity: -5 }, line]));
        expect(loadCart()).toEqual([line]);
    });
});
