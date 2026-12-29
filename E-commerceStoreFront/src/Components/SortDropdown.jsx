
function SortDropdown({ sort, setSort }) {
  return (
    <div className="w-full sm:w-56">

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-500"
      >

        <option value="default">Default Sorting</option>

        <option value="low-high">
          Price: Low to High
        </option>

        <option value="high-low">
          Price: High to Low
        </option>

      </select>

    </div>
  );
}

export default SortDropdown;
