
function CartSummary({ total, itemCount }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">

      <h2 className="text-xl font-bold text-gray-900 mb-5">
        Order Summary
      </h2>

      <div className="flex justify-between mb-3 text-gray-600">
        <span>Total Items</span>
        <span>{itemCount}</span>
      </div>

      <div className="flex justify-between mb-4 text-gray-600">
        <span>Subtotal</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <div className="border-t border-gray-200 pt-4">

        <div className="flex justify-between font-bold text-lg">
          <span>Grand Total</span>

          <span className="text-blue-600">
            ${total.toFixed(2)}
          </span>
        </div>

      </div>

      <button
        type="button"
        disabled={total === 0}
        className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
      >
        Proceed to Checkout
      </button>

      <p className="text-xs text-gray-400 mt-3 text-center">
        Checkout is a visual placeholder for this milestone.
      </p>

    </div>
  );
}

export default CartSummary;
