

function CartItem({
  item,
  increaseQuantity,
  decreaseQuantity,
  removeItem
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 bg-white p-5 rounded-xl shadow-sm border border-gray-100">

      {/* Product Image */}
      <img
        src={item.image}
        alt={item.title}
        className="w-24 h-24 object-contain"
      />

      {/* Product Information */}
      <div className="flex-1 text-center sm:text-left">

        <h3 className="font-semibold text-gray-800">
          {item.title}
        </h3>

        <p className="text-blue-600 font-bold mt-2">
          ${item.price}
        </p>

        <p className="text-sm text-gray-500 mt-1">
          Item Total: ${(item.price * item.quantity).toFixed(2)}
        </p>

      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-3">

        <button
          onClick={() => decreaseQuantity(item.id)}
          className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold"
          aria-label="Decrease quantity"
        >
          -
        </button>

        <span className="font-semibold">
          {item.quantity}
        </span>

        <button
          onClick={() => increaseQuantity(item.id)}
          className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold"
          aria-label="Increase quantity"
        >
          +
        </button>

      </div>

      {/* Remove Button */}
      <button
        onClick={() => removeItem(item.id)}
        className="text-red-500 hover:text-red-700 font-medium"
      >
        Remove
      </button>

    </div>
  );
}

export default CartItem;
