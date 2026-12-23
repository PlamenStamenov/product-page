import { useState } from 'react';
import { useCart } from '../context/CartContext';
import Modal from './Modal';
import Price from './Price';

export default function ProductDialog({ product, onClose, onAdded }) {
    const { dispatch } = useCart();
    const hasOneSize = product.sizes.length === 1;
    const [size, setSize] = useState(hasOneSize ? product.sizes[0] : '');
    const [error, setError] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!size) {
            setError('Choose a size first.');
            return;
        }
        dispatch({ type: 'add', id: product.id, size });
        onAdded();
    };

    return (
        <Modal className={`product-dialog hue-${product.color.toLowerCase()}`} label={product.name} onClose={onClose}>
            <div className="photo">
                <img src={`./assets/${product.image}`} alt={`${product.name} in ${product.color.toLowerCase()}`} />
            </div>
            <form onSubmit={handleSubmit}>
                <h2>{product.name}</h2>
                <Price product={product} />
                <p>{product.description}</p>
                <p className="muted">
                    Rated {product.rating.toFixed(1)} out of 5 from {product.reviews} reviews
                </p>

                {hasOneSize ? (
                    <p>One size</p>
                ) : (
                    <fieldset aria-describedby={error ? 'size-error' : undefined}>
                        <legend>Size</legend>
                        <div className="sizes">
                            {product.sizes.map((option) => (
                                <label key={option}>
                                    <input
                                        type="radio"
                                        name="size"
                                        value={option}
                                        checked={size === option}
                                        onChange={() => {
                                            setSize(option);
                                            setError('');
                                        }}
                                    />
                                    <span>{option}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>
                )}
                {error && (
                    <p id="size-error" className="error" role="alert">
                        {error}
                    </p>
                )}
                <button className="button">Add to cart</button>
            </form>
        </Modal>
    );
}
