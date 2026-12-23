import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { products } from '../data/products';
import { cartDetails, cartReducer, loadCart, saveCart } from '../lib/cart';

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [cart, dispatch] = useReducer(cartReducer, undefined, loadCart);

    useEffect(() => saveCart(cart), [cart]);

    const value = useMemo(() => ({ ...cartDetails(cart, products), dispatch }), [cart]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const cart = useContext(CartContext);
    if (!cart) throw new Error('useCart must be used inside CartProvider');
    return cart;
}
