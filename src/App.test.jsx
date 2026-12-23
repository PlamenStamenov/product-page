import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import App from './App';
import { CartProvider } from './context/CartContext';

const setup = () => {
    render(
        <CartProvider>
            <App />
        </CartProvider>
    );
    return userEvent.setup();
};

it('filters by category and colour', async () => {
    const user = setup();
    await user.click(screen.getByRole('button', { name: 'Shoes' }));
    await user.click(screen.getByRole('checkbox', { name: 'Red' }));

    expect(screen.getByText('1 product')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Air runners' })).toBeInTheDocument();
});

it('offers a way back when a search finds nothing', async () => {
    const user = setup();
    await user.type(screen.getByRole('searchbox'), 'umbrella');
    await user.click(screen.getByRole('button', { name: 'Show all products' }));

    expect(screen.getByText('15 products')).toBeInTheDocument();
    expect(screen.getByRole('searchbox')).toHaveValue('');
});

it('shows more products on request', async () => {
    const user = setup();
    expect(screen.getAllByRole('article')).toHaveLength(9);
    await user.click(screen.getByRole('button', { name: 'Show 6 more' }));
    expect(screen.getAllByRole('article')).toHaveLength(15);
});

it('needs a size before adding shoes, then updates the cart', async () => {
    const user = setup();
    await user.click(screen.getByRole('button', { name: 'Court high-tops' }));
    await user.click(screen.getByRole('button', { name: 'Add to cart' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Choose a size first.');

    await user.click(screen.getByRole('radio', { name: '41' }));
    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    const cart = screen.getByRole('dialog', { name: 'Cart' });
    await user.click(within(cart).getByRole('button', { name: 'One more Court high-tops' }));
    expect(within(cart).getAllByText('$108.00')).toHaveLength(2);

    await user.click(within(cart).getByRole('button', { name: 'Remove Court high-tops' }));
    expect(within(cart).getByText('Your cart is empty.')).toBeInTheDocument();
});

// Browsers only return focus to the opening button if the dialog closes while it is
// still on the page. jsdom does not move focus itself, so this checks the cause.
it('closes the dialog before removing it from the page', async () => {
    const wasOnPage = [];
    const close = vi.spyOn(HTMLDialogElement.prototype, 'close').mockImplementation(function () {
        wasOnPage.push(this.isConnected);
    });
    const user = setup();
    await user.click(screen.getByRole('button', { name: 'Saddle bag' }));
    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(wasOnPage).toEqual([true]);
    close.mockRestore();
});
