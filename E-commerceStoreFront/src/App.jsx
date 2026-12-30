
import { useEffect, useMemo, useState } from "react";
import { Link, Route, Routes, useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ProductList from "./Components/ProductList";
import SearchBar from "./Components/SearchBar";
import CategoryFilter from "./Components/CategoryFilter";
import SortDropdown from "./Components/SortDropdown";
import CartItem from "./Components/CartItem";
import CartSummary from "./Components/CartSummary";
import Loader from "./Components/Loader";
import ErrorMessage from "./Components/ErrorMessage";
import EmptyCart from "./Components/EmptyCart";
import { useCart } from "./context/useCart";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const loadProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
    } catch {
      setError("Unable to load products. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        if (active) setProducts(response.data);
      })
      .catch(() => {
        if (active) {
          setError("Unable to load products. Please check your connection and try again.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products]
  );

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesSearch = product.title.toLowerCase().includes(query);
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sort === "low-high") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sort === "high-low") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [products, search, selectedCategory, sort]);

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Welcome to ShopEase
        </h1>
        <p className="text-gray-500 mt-3">
          Discover your favorite products at the best prices.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">
        <SearchBar search={search} setSearch={setSearch} />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
        <SortDropdown sort={sort} setSort={setSort} />
      </div>

      {loading && <Loader />}
      {!loading && error && <ErrorMessage message={error} onRetry={loadProducts} />}
      {!loading && !error && <ProductList products={visibleProducts} />}
    </main>
  );
}

function CartPage() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart();
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeItem={removeItem}
              />
            ))}
          </div>
          <CartSummary total={total} itemCount={itemCount} />
        </div>
      )}
    </main>
  );
}

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;

    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (active) setProduct(response.data);
      })
      .catch(() => {
        if (active) setError("Unable to load this product.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <Loader />;
  }
  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/" className="text-blue-600 hover:text-blue-700">
        &larr; Back to products
      </Link>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-10 bg-white p-6 rounded-xl shadow-sm">
        <div className="h-96 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-full object-contain"
          />
        </div>
        <div>
          <p className="text-sm uppercase text-blue-600">{product.category}</p>
          <h1 className="text-3xl font-bold mt-2">{product.title}</h1>
          <p className="text-2xl font-bold mt-4">${product.price}</p>
          <p className="text-gray-600 mt-5 leading-7">{product.description}</p>
          <button
            onClick={() => addToCart(product)}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
