import SearchBar from "./SearchBar";

export default function FilterBar({
  search,
  setSearch,
  sort,
  setSort,
  category,
  setCategory,
}) {
  const resetFilters = () => {
    setCategory("ALL");
    setSort("default");
  };
  return (
    <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#111827]/10 shadow-sm space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="block md:hidden w-full">
          <SearchBar search={search} setSearch={setSearch} />
        </div>

        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none"
          id="categoryFilterContainer"
        >
          <button
            value="ALL"
            onClick={(e) => setCategory(e.target.value)}
            data-category="All"
            className="filter-pill active px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#111827] text-white transition-all cursor-pointer shadow-sm"
          >
            All Categories
          </button>
          <button
            value="Food"
            onClick={(e) => setCategory(e.target.value)}
            className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
          >
            🍱 Food
          </button>
          <button
            value="Rent"
            onClick={(e) => setCategory(e.target.value)}
            className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
          >
            🏠 Rent
          </button>
          <button
            value="Entertainment"
            onClick={(e) => setCategory(e.target.value)}
            className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
          >
            🎬 Entertainment
          </button>
          <button
            value="Medical"
            onClick={(e) => setCategory(e.target.value)}
            className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
          >
            💊 Medical
          </button>
          <button
            value="Utilities"
            onClick={(e) => setCategory(e.target.value)}
            className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
          >
            ⚡ Utilities
          </button>
          <button
            value="Shopping"
            onClick={(e) => setCategory(e.target.value)}
            className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
          >
            🛍️ Shopping
          </button>
          <button
            value="Other"
            onClick={(e) => setCategory(e.target.value)}
            className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
          >
            ✨ Other
          </button>
        </div>

        <div className="flex items-center gap-3 self-end lg:self-auto">
          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <span className="font-medium whitespace-nowrap">Sort by:</span>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-[#FFF5E6] border border-[#111827]/15 text-[#111827] text-xs font-semibold rounded-xl pl-3 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-[#80A1C1] cursor-pointer"
              >
                <option value="date-desc">Date: Newest First</option>
                <option value="date-asc">Date: Oldest First</option>
                <option value="amount-desc">Amount: High to Low</option>
                <option value="amount-asc">Amount: Low to High</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#111827]">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          <button
            onClick={resetFilters}
            title="Reset filters and sorting"
            className="p-2 rounded-xl bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] border border-[#111827]/10 transition-all cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
