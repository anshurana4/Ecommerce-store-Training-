# ShopEase E-Commerce Storefront

ShopEase is a responsive e-commerce storefront built with React and Vite. It uses the Fake Store API to browse products and provides search, category filtering, price sorting, product details, and a cart managed with React Context.

## Features

- Fetch and display products from the Fake Store API
- Search products by title
- Filter products by category
- Sort products by price
- View individual product details
- Add products to the shopping cart
- Increase, decrease, or remove cart quantities
- View cart item count and order subtotal
- Loading, error, retry, empty-cart, and no-results states
- Responsive navigation and layouts

## Tech Stack

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4
- Axios
- ESLint

## Project Structure

```text
E-commerceStoreFront/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── Components/
│   │   ├── CartItem.jsx
│   │   ├── CartSummary.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── EmptyCart.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Footer.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   ├── SearchBar.jsx
│   │   └── SortDropdown.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   ├── CartContextStore.js
│   │   └── useCart.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/anshurana4/Ecommerce-store-Training-.git
   ```

2. Enter the application directory:

   ```bash
   cd Ecommerce-store-Training-/E-commerceStoreFront
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed by Vite, usually <http://localhost:5173>.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Product catalog with search, category, and sorting controls |
| `/product/:id` | Product details |
| `/cart` | Shopping cart and order summary |

## Data and State

- Product data is fetched from `https://fakestoreapi.com/products`.
- Cart state is stored in memory by `CartProvider` and shared through React Context.
- The cart is reset when the page is refreshed.
- Checkout is intentionally presented as a visual placeholder and does not process payments.

## Build and Lint

```bash
npm run lint
npm run build
```

The build output is generated in `E-commerceStoreFront/dist/`.

## License

No license has been specified for this project.
