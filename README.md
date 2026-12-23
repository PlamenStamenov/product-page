# Huebox

A demo shop for bags, shoes and accessories, built with React. You can filter by colour, search, open a product, choose a size and manage a cart.

![Huebox shop page with filters on the left and a grid of products](docs/desktop.png)

## Features

- Filter by category, colour and price, combined with text search and sorting
- Product details with size selection and validation
- Cart with quantities, removal and a running subtotal, saved between visits
- Works on phones, and with a keyboard and screen reader

Checkout is a demo: no order is placed. Products, prices, ratings and review counts are sample data.

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm test` | Runs the unit and interface tests |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Builds the site into `dist` |

## How it is organised

```
src/
  lib/         Filtering, sorting and cart rules as plain functions, with tests
  context/     Shares the cart with the components that need it
  components/  Interface
  data/        Sample products
```

## Decisions

- **Results are calculated, not stored.** The visible products are worked out from the filters on each change, so the list and the count cannot disagree.
- **Prices are whole cents.** This avoids decimal rounding errors in cart totals.
- **The cart stores ids, not prices.** A saved cart always shows the current price.
- **Dialogs use the native `<dialog>` element.** The browser handles keyboard focus and the Escape key, so no library is needed.

## What I would add next

- Products loaded from an API, with loading and error states
- Filters kept in the page address, so a view can be shared
