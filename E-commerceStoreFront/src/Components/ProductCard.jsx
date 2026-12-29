
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden border border-gray-100">

      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <div className="h-56 flex items-center justify-center p-5 bg-gray-50">

          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain hover:scale-105 transition duration-300"
          />

        </div>
      </Link>

      {/* Product Information */}
      <div className="p-4">

        {/* Category */}
        <p className="text-xs uppercase tracking-wide text-blue-600 font-semibold mb-2">
          {product.category}
        </p>

        {/* Product Title */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-base font-semibold text-gray-800 line-clamp-2 min-h-12 hover:text-blue-600 transition">
            {product.title}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">

          <span className="text-yellow-500">
            ★
          </span>

          <span className="text-sm text-gray-600">
            {product.rating?.rate || "N/A"}
          </span>

          <span className="text-xs text-gray-400">
            ({product.rating?.count || 0} reviews)
          </span>

        </div>

        {/* Price */}
        <div className="mt-3">
          <span className="text-xl font-bold text-gray-900">
            ${product.price}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => addToCart(product)}
          className="w-full mt-4 bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 active:scale-95 transition"
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;
