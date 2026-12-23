import { useMemo, useState } from 'react';
import CartDrawer from './components/CartDrawer';
import Filters from './components/Filters';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductDialog from './components/ProductDialog';
import { products } from './data/products';
import { EMPTY_FILTERS, SORTS, filterProducts, sortProducts } from './lib/catalog';

const PAGE_SIZE = 9;

export default function App() {
    const [filters, setFilters] = useState(EMPTY_FILTERS);
    const [sort, setSort] = useState('featured');
    const [limit, setLimit] = useState(PAGE_SIZE);
    const [openProduct, setOpenProduct] = useState(null);
    const [cartOpen, setCartOpen] = useState(false);

    const results = useMemo(() => sortProducts(filterProducts(products, filters), sort), [filters, sort]);

    const updateFilters = (change) => {
        setFilters((current) => ({ ...current, ...change }));
        setLimit(PAGE_SIZE);
    };

    return (
        <>
            <Header filters={filters} onChange={updateFilters} onOpenCart={() => setCartOpen(true)} />

            <main className="shop">
                <Filters filters={filters} onChange={updateFilters} />

                <section aria-labelledby="results-title">
                    <div className="toolbar">
                        <div>
                            <h1 id="results-title">{filters.category || 'Pick a colour, build a look'}</h1>
                            <p role="status">
                                {results.length} {results.length === 1 ? 'product' : 'products'}
                            </p>
                        </div>
                        <label className="sort">
                            Sort by
                            <select value={sort} onChange={(event) => setSort(event.target.value)}>
                                {Object.entries(SORTS).map(([id, { label }]) => (
                                    <option key={id} value={id}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    {results.length > 0 ? (
                        <ul className="grid">
                            {results.slice(0, limit).map((product) => (
                                <li key={product.id}>
                                    <ProductCard product={product} onOpen={() => setOpenProduct(product)} />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="empty">
                            <h2>Nothing matches those filters</h2>
                            <p>Try another colour or a wider price range.</p>
                            <button className="button" onClick={() => updateFilters(EMPTY_FILTERS)}>
                                Show all products
                            </button>
                        </div>
                    )}

                    {results.length > limit && (
                        <button className="button button--outline more" onClick={() => setLimit(limit + PAGE_SIZE)}>
                            Show {Math.min(PAGE_SIZE, results.length - limit)} more
                        </button>
                    )}
                </section>
            </main>

            <footer className="footer">
                <p>
                    Huebox is a demo shop by{' '}
                    <a href="https://github.com/PlamenStamenov/product-page">Plamen Stamenov</a>. Nothing here is
                    really for sale.
                </p>
            </footer>

            {openProduct && (
                <ProductDialog
                    product={openProduct}
                    onClose={() => setOpenProduct(null)}
                    onAdded={() => {
                        setOpenProduct(null);
                        setCartOpen(true);
                    }}
                />
            )}
            {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
        </>
    );
}
