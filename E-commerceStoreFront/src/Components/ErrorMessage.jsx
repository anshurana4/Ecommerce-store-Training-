
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">

      <div className="text-5xl mb-4">
        ⚠️
      </div>

      <h2 className="text-xl font-bold text-gray-800">
        Something went wrong!
      </h2>

      <p className="text-gray-500 mt-2">
        {message || "Unable to load products. Please try again."}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-5 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Try Again
        </button>
      )}

    </div>
  );
}

export default ErrorMessage;
