export const CATEGORIES = ['Bags', 'Shoes', 'Accessories'];
export const COLORS = ['Black', 'Brown', 'Red', 'Blue', 'Green'];

// Each band includes its minimum and excludes its maximum, so no price falls between two.
export const PRICE_BANDS = [
    { id: 'under-50', label: 'Under $50', min: 0, max: 5000 },
    { id: '50-75', label: '$50 to $75', min: 5000, max: 7500 },
    { id: 'over-75', label: '$75 and over', min: 7500, max: Infinity },
];

export const SORTS = {
    featured: { label: 'Featured', compare: null },
    'price-asc': { label: 'Price: low to high', compare: (a, b) => currentPrice(a) - currentPrice(b) },
    'price-desc': { label: 'Price: high to low', compare: (a, b) => currentPrice(b) - currentPrice(a) },
    rating: { label: 'Highest rated', compare: (a, b) => b.rating - a.rating },
    name: { label: 'Name', compare: (a, b) => a.name.localeCompare(b.name) },
};

export const EMPTY_FILTERS = { category: '', colors: [], bands: [], query: '' };

export const currentPrice = (product) => product.salePrice ?? product.price;

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const formatPrice = (cents) => money.format(cents / 100);

export function filterProducts(products, { category, colors, bands, query }) {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const activeBands = PRICE_BANDS.filter((band) => bands.includes(band.id));

    return products.filter((product) => {
        const price = currentPrice(product);
        const text = `${product.name} ${product.category} ${product.color} ${product.description}`.toLowerCase();

        return (
            (!category || product.category === category) &&
            (colors.length === 0 || colors.includes(product.color)) &&
            (activeBands.length === 0 || activeBands.some((b) => price >= b.min && price < b.max)) &&
            words.every((word) => text.includes(word))
        );
    });
}

export function sortProducts(products, sort) {
    const compare = SORTS[sort]?.compare;
    // Copy first: Array.sort changes the array it is called on.
    return compare ? [...products].sort(compare) : products;
}
