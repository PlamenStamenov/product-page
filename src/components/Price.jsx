import { formatPrice } from '../lib/catalog';

export default function Price({ product }) {
    if (!product.salePrice) return <p className="price">{formatPrice(product.price)}</p>;

    return (
        <p className="price price--sale">
            <span className="sr-only">Sale price </span>
            {formatPrice(product.salePrice)} <span className="sr-only">Original price </span>
            <s>{formatPrice(product.price)}</s>
        </p>
    );
}
