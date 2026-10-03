import Logo from "../assets/logo.svg";
import SearchBar from "./SearchBar";
export default function Header({ onAddExpense, search, setSearch }) {
  return (
    <header className="sticky top-0 z-30 bg-[#FFF5E6]/90 backdrop-blur-md border-b border-[#111827]/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#111827] flex items-center justify-center shadow-sm p-1.5">
            <img
              src={Logo}
              alt="BentoSpend Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight text-[#111827]">
                Bento<span className="text-[#80A1C1]">Spend</span>
              </h1>
              <span className="px-2 py-0.5 text-[11px] font-semibold bg-[#FAD4C0] text-[#111827] rounded-full">
                v1.0
              </span>
            </div>
            <p className="text-xs text-[#6B7280]">Expense & Budget Manager</p>
          </div>
        </div>

        <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
          <SearchBar search={search} setSearch={setSearch} />
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#"
            onClick={onAddExpense}
            className="flex items-center gap-2 bg-[#FAD4C0] hover:bg-[#f5c0a7] active:scale-[0.98] text-[#111827] px-4 sm:px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm border border-[#111827]/10 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
            <span>Add Expense</span>
          </a>

          <div className="flex items-center gap-2 pl-2 border-l border-[#111827]/10">
            <div className="w-9 h-9 rounded-xl bg-[#80A1C1] flex items-center justify-center font-bold text-white text-sm shadow-sm">
              LWS
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
