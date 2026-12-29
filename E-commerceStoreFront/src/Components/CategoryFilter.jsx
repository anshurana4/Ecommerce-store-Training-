
function CategoryFilter({
  categories,
  selectedCategory,
  setSelectedCategory
}) {
  return (
    <div className="w-full sm:w-56">

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-500"
      >

        <option value="all">All Categories</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}

      </select>

    </div>
  );
}

export default CategoryFilter;
