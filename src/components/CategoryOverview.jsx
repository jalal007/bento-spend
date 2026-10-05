import { useExpenses } from "../context/ExpenseContext";
export default function CategoryOverview() {
  const { expenses } = useExpenses();
  const totalFood = expenses
    .filter((expense) => expense.category === "Food")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const totalMedical = expenses
    .filter((expense) => expense.category === "Medical")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const totalEntertainment = expenses
    .filter((expense) => expense.category === "Entertainment")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const totalRent = expenses
    .filter((expense) => expense.category === "Rent")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const totalShopping = expenses
    .filter((expense) => expense.category === "Shopping")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const totalUtilities = expenses
    .filter((expense) => expense.category === "Utilities")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  return (
    <section className="bg-white rounded-3xl p-6 border border-[#111827]/10 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-base font-bold text-[#111827]">
            Category Spending Overview
          </h2>
          <p className="text-xs text-[#6B7280]">
            Real-time dynamic category distribution
          </p>
        </div>
        <div className="text-xs font-semibold text-[#80A1C1] bg-[#80A1C1]/10 px-3 py-1.5 rounded-full self-start sm:self-auto">
          Updated with State
        </div>
      </div>

      <div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3"
        id="categoryOverviewGrid"
      >
        <div className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between">
          <span className="text-xs text-[#6B7280] font-medium">🍱 Food</span>
          <span
            className="text-sm font-bold font-mono text-[#111827] mt-1"
            id="cat-food-total"
          >
            ${totalFood.toLocaleString()}
          </span>
        </div>
        <div className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between">
          <span className="text-xs text-[#6B7280] font-medium">🏠 Rent</span>
          <span
            className="text-sm font-bold font-mono text-[#111827] mt-1"
            id="cat-rent-total"
          >
            ${totalRent.toLocaleString()}
          </span>
        </div>
        <div className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between">
          <span className="text-xs text-[#6B7280] font-medium">
            🎬 Entertainment
          </span>
          <span
            className="text-sm font-bold font-mono text-[#111827] mt-1"
            id="cat-ent-total"
          >
            ${totalEntertainment.toLocaleString()}
          </span>
        </div>
        <div className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between">
          <span className="text-xs text-[#6B7280] font-medium">💊 Medical</span>
          <span
            className="text-sm font-bold font-mono text-[#111827] mt-1"
            id="cat-med-total"
          >
            ${totalMedical.toLocaleString()}
          </span>
        </div>
        <div className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between">
          <span className="text-xs text-[#6B7280] font-medium">
            ⚡ Utilities
          </span>
          <span
            className="text-sm font-bold font-mono text-[#111827] mt-1"
            id="cat-util-total"
          >
            ${totalUtilities.toLocaleString()}
          </span>
        </div>
        <div className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between">
          <span className="text-xs text-[#6B7280] font-medium">
            🛍️ Shopping
          </span>
          <span
            className="text-sm font-bold font-mono text-[#111827] mt-1"
            id="cat-shop-total"
          >
            ${totalShopping.toLocaleString()}
          </span>
        </div>
      </div>
    </section>
  );
}
