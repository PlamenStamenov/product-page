import { currentPrice } from './catalog';

export const MAX_QUANTITY = 10;

// A cart is a list of { id, size, quantity }. Prices are looked up, never stored,
// so a saved cart always shows the current price.
export function cartReducer(cart, action) {
    const isLine = (line) => line.id === action.id && line.size === action.size;

    switch (action.type) {
        case 'add':
            return cart.some(isLine)
                ? cart.map((line) =>
                      isLine(line) ? { ...line, quantity: Math.min(line.quantity + 1, MAX_QUANTITY) } : line
                  )
                : [...cart, { id: action.id, size: action.size, quantity: 1 }];
        case 'setQuantity':
            return action.quantity < 1
                ? cart.filter((line) => !isLine(line))
                : cart.map((line) =>
                      isLine(line) ? { ...line, quantity: Math.min(action.quantity, MAX_QUANTITY) } : line
                  );
        case 'remove':
            return cart.filter((line) => !isLine(line));
        default:
            throw new Error(`Unknown cart action: ${action.type}`);
    }
}

// Joins cart lines to products and drops anything no longer in the catalogue.
export function cartDetails(cart, products) {
    const lines = cart.flatMap((line) => {
        const product = products.find((p) => p.id === line.id);
        return product ? [{ ...line, product, total: currentPrice(product) * line.quantity }] : [];
    });

    return {
        lines,
        count: lines.reduce((sum, line) => sum + line.quantity, 0),
        subtotal: lines.reduce((sum, line) => sum + line.total, 0),
    };
}

const isValidLine = (line) =>
    typeof line?.id === 'string' &&
    typeof line.size === 'string' &&
    Number.isInteger(line.quantity) &&
    line.quantity >= 1 &&
    line.quantity <= MAX_QUANTITY;

const STORAGE_KEY = 'huebox-cart';

export function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved.filter(isValidLine) : [];
    } catch {
        return [];
    }
}

export function saveCart(cart) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
        // Storage can be full or blocked. The cart still works until the page closes.
    }
}
