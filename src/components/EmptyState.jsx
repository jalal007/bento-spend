import EmptyLogo from "../assets/empty-state.svg";
export default function EmptyState({ setShowAddExpenseModal }) {
  return (
    <div class="flex-1 max-w-4xl mx-auto px-4 py-8 flex items-center justify-center">
      <div class="bg-white rounded-3xl p-12 text-center border border-dashed border-[#111827]/20 shadow-sm max-w-md w-full">
        <img src={EmptyLogo} alt="Empty state" class="w-36 h-36 mx-auto mb-5" />
        <h3 class="text-xl font-bold text-[#111827]">List is empty!</h3>
        <p class="text-sm text-[#6B7280] mt-2 mb-6">
          You haven't recorded any expenses yet. Keep your finances organized by
          adding your first transaction.
        </p>
        <a
          href="#"
          onClick={() => setShowAddExpenseModal(true)}
          class="inline-flex items-center gap-2 bg-[#FAD4C0] hover:bg-[#f5c0a7] text-[#111827] px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-sm border border-[#111827]/10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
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
          <span>Add First Expense</span>
        </a>
      </div>
    </div>
  );
}
