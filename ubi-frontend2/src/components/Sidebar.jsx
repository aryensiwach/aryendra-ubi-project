export default function Sidebar({ priceFilter, handleFilterChange }) {
  const ranges = ['All', 'Under ₹500', '₹500 - ₹1000', 'Over ₹1000'];

  return (
    <aside className="w-full md:w-64 bg-white p-5 rounded-xl shadow-sm h-fit">
      <h3 className="font-bold text-lg mb-4 text-gray-800">Price Filter</h3>
      <div className="flex flex-col gap-3">
        {ranges.map(range => (
          <label key={range} className="flex items-center gap-3 cursor-pointer group">
            <input
              type="radio"
              name="priceRange"
              value={range}
              checked={priceFilter === range}
              onChange={() => handleFilterChange(range)}
              className="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <span className={`text-sm ${priceFilter === range ? 'font-bold text-blue-600' : 'text-gray-600 group-hover:text-black'}`}>
              {range}
            </span>
          </label>
        ))}
      </div>
    </aside>
  );
}