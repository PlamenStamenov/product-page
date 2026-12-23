import { FiStar } from 'react-icons/fi';
import Price from './Price';

export default function ProductCard({ product, onOpen }) {
    return (
        <article className={`card hue-${product.color.toLowerCase()}`}>
            <div className="photo">
                <img src={`./assets/${product.image}`} alt="" loading="lazy" />
                {product.salePrice && <span className="tag">Sale</span>}
            </div>
            <h2>
                {/* The button's ::after covers the card, so the whole card is clickable. */}
                <button onClick={onOpen}>{product.name}</button>
            </h2>
            <div className="card-row">
                <Price product={product} />
                <span className="stars" role="img" aria-label={`Rated ${product.rating} out of 5`}>
                    <FiStar aria-hidden="true" /> {product.rating.toFixed(1)}
                </span>
            </div>
        </article>
    );
}
