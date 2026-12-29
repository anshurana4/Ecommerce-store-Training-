
import { Link } from "react-router-dom";

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">

      <div className="text-7xl mb-5">
        🛒
      </div>

      <h2 className="text-2xl font-bold text-gray-800">
        Your Cart is Empty!
      </h2>

      <p className="text-gray-500 mt-3">
        Looks like you haven't added any products yet.
      </p>

      <Link
        to="/"
        className="mt-6 bg-blue-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Continue Shopping
      </Link>

    </div>
  );
}

export default EmptyCart;
