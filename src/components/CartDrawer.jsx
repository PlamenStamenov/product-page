import { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { MAX_QUANTITY } from '../lib/cart';
import { formatPrice } from '../lib/catalog';
import Modal from './Modal';

export default function CartDrawer({ onClose }) {
    const { lines, subtotal, dispatch } = useCart();
    const [checkedOut, setCheckedOut] = useState(false);

    return (
        <Modal className="cart-drawer" label="Cart" onClose={onClose}>
            <h2>Your cart</h2>

            {lines.length === 0 ? (
                <div className="empty">
                    <p>Your cart is empty.</p>
                    <button className="button" onClick={onClose}>
                        Keep shopping
                    </button>
                </div>
            ) : (
                <>
                    <ul className="lines">
                        {lines.map(({ product, size, quantity, total }) => {
                            const line = { id: product.id, size };
                            const setQuantity = (next) => dispatch({ type: 'setQuantity', ...line, quantity: next });

                            return (
                                <li key={`${product.id}-${size}`} className={`hue-${product.color.toLowerCase()}`}>
                                    <div className="photo">
                                        <img src={`./assets/${product.image}`} alt="" />
                                    </div>
                                    <div>
                                        <h3>{product.name}</h3>
                                        <p className="muted">{size}</p>
                                        <div className="stepper">
                                            <button
                                                onClick={() => setQuantity(quantity - 1)}
                                                aria-label={`One fewer ${product.name}`}
                                            >
                                                <FiMinus aria-hidden="true" />
                                            </button>
                                            <output aria-label={`Quantity of ${product.name}`}>{quantity}</output>
                                            <button
                                                onClick={() => setQuantity(quantity + 1)}
                                                disabled={quantity >= MAX_QUANTITY}
                                                aria-label={`One more ${product.name}`}
                                            >
                                                <FiPlus aria-hidden="true" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="line-end">
                                        <strong>{formatPrice(total)}</strong>
                                        <button
                                            className="link"
                                            onClick={() => dispatch({ type: 'remove', ...line })}
                                            aria-label={`Remove ${product.name}`}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="cart-total">
                        <p>
                            Subtotal <strong>{formatPrice(subtotal)}</strong>
                        </p>
                        <button className="button" onClick={() => setCheckedOut(true)}>
                            Check out
                        </button>
                        {checkedOut && (
                            <p role="status">This is a demo shop, so checkout stops here. No order was placed.</p>
                        )}
                    </div>
                </>
            )}
        </Modal>
    );
}
