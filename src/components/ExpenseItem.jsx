export default function ExpenseItem({
  expenses,
  setExpenses,
  expense,
  setEditingId,
  setFormData,
  setShowAddExpenseModal,
}) {
  const handleEdit = () => {
    setEditingId(expense.id);
    setShowAddExpenseModal(true);
    setFormData({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date,
      note: expense.note,
    });
  };
  const remove = () => {
    const confirmDelete = window.confirm("Delete this project?");

    if (!confirmDelete) return;

    setExpenses(expenses.filter((item) => item.id !== expense.id));
  };
  const categoryMeta = {
    Shopping: {
      icon: "🛍️",
      iconClass: "bg-emerald-50 border-emerald-200",
      tagClass: "bg-emerald-50 text-[#16A34A] border-emerald-200",
    },

    Entertainment: {
      icon: "🎬",
      iconClass: "bg-purple-100 border-purple-200",
      tagClass: "bg-purple-100 text-purple-900 border-purple-200",
    },

    Medical: {
      icon: "💊",
      iconClass: "bg-red-50 border-red-200",
      tagClass: "bg-red-50 text-[#DC2626] border-red-200",
    },

    Utilities: {
      icon: "⚡",
      iconClass: "bg-amber-50 border-amber-200",
      tagClass: "bg-amber-50 text-[#D97706] border-amber-200",
    },

    Food: {
      icon: "🍱",
      iconClass: "bg-[#FAD4C0]/40 border-[#FAD4C0]",
      tagClass: "bg-[#FAD4C0]/40 text-[#111827] border-[#FAD4C0]",
    },

    Rent: {
      icon: "🏠",
      iconClass: "bg-[#80A1C1]/20 border-[#80A1C1]/40",
      tagClass: "bg-[#80A1C1]/20 text-[#111827] border-[#80A1C1]/40",
    },

    Education: {
      icon: "📚",
      iconClass: "bg-sky-50 border-sky-200",
      tagClass: "bg-sky-50 text-[#2596be] border-sky-200",
    },

    Other: {
      icon: "✨",
      iconClass: "bg-amber-50 border-amber-250",
      tagClass: "bg-amber-50 text-[#D97706] border-amber-250",
    },
  };
  const meta = categoryMeta[expense.category];
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#111827]/10 shadow-xs hover:shadow-md hover:border-[#80A1C1]/50 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group">
      <div className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0">
        <div
          className={`w-12 h-12 rounded-2xl ${meta.iconClass} flex items-center justify-center text-xl`}
        >
          {meta.icon}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h4 className="text-sm sm:text-base font-bold text-[#111827] truncate">
              {expense.title}
            </h4>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${meta.tagClass}`}
            >
              {expense.category}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#6B7280]">
            <span className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {expense.date}
            </span>
            <span className="hidden sm:inline-block truncate max-w-xs">
              • {expense.note}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#111827]/5">
        <div className="text-left sm:text-right">
          <span className="text-base sm:text-lg font-bold font-mono text-[#111827] tracking-tight">
            ${expense.amount}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            title="Edit Expense"
            onClick={handleEdit}
            className="p-2 rounded-xl bg-[#FFF5E6] hover:bg-[#FAD4C0] text-[#111827] border border-[#111827]/10 transition-colors cursor-pointer"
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
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
          </button>

          <button
            title="Delete Expense"
            onClick={remove}
            className="p-2 rounded-xl bg-[#FFF5E6] hover:bg-[#DC2626]/15 hover:text-[#DC2626] text-[#111827] border border-[#111827]/10 transition-colors cursor-pointer"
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
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
