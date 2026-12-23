import { FiSearch, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { CATEGORIES } from '../lib/catalog';

export default function Header({ filters, onChange, onOpenCart }) {
    const { count } = useCart();

    return (
        <header className="header">
            <span className="logo">
                <img src="./favicon.svg" alt="" width="28" height="28" />
                Huebox
            </span>

            <nav aria-label="Categories">
                {['', ...CATEGORIES].map((category) => (
                    <button
                        key={category}
                        aria-pressed={filters.category === category}
                        onClick={() => onChange({ category })}
                    >
                        {category || 'All'}
                    </button>
                ))}
            </nav>

            <label className="search">
                <FiSearch aria-hidden="true" />
                <input
                    type="search"
                    aria-label="Search products"
                    placeholder="Search products"
                    value={filters.query}
                    onChange={(event) => onChange({ query: event.target.value })}
                />
            </label>

            <button className="cart-button" onClick={onOpenCart} aria-label={`Open cart, ${count} items`}>
                <FiShoppingBag aria-hidden="true" />
                {count > 0 && <span>{count}</span>}
            </button>
        </header>
    );
}
