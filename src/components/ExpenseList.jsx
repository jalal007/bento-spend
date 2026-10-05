import EmptyState from "./EmptyState";
import ExpenseItem from "./ExpenseItem";
import NotFoundState from "./NotFoundState";
import { useExpenses } from "../context/ExpenseContext";

export default function ExpenseList({
  setEditingId,
  setFormData,
  setShowAddExpenseModal,
  search,
  onRemove,
  sort,
  category,
  setSearch,
  setSort,
  setCategory,
}) {
  const { expenses } = useExpenses();

  let filtered = [...expenses];

  const totalEntries = expenses.length;

  /* Search */
  const searchKeyword = search.trim().toLowerCase();
  if (search && !searchKeyword) {
    filtered = [];
  } else if (searchKeyword) {
    filtered = filtered.filter((expense) =>
      (expense.title || "").toLowerCase().includes(searchKeyword),
    );
  }

  /* Category */
  if (category !== "ALL") {
    filtered = filtered.filter((expense) => expense.category === category);
  }

  /* Sort */
  switch (sort) {
    case "date-desc":
      filtered.sort((a, b) => b.date.localeCompare(a.date));
      break;

    case "date-asc":
      filtered.sort((a, b) => a.date.localeCompare(b.date));
      break;

    case "amount-desc":
      filtered.sort((a, b) => Number(b.amount) - Number(a.amount));
      break;

    case "amount-asc":
      filtered.sort((a, b) => Number(a.amount) - Number(b.amount));
      break;

    default:
      break;
  }

  /* Empty State */
  if (!expenses.length) {
    return <EmptyState setShowAddExpenseModal={setShowAddExpenseModal} />;
  }

  /* Not Found State */
  if (!filtered.length) {
    return (
      <NotFoundState
        setSearch={setSearch}
        setSort={setSort}
        setCategory={setCategory}
      />
    );
  }
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-[#111827]">
            Transactions & Records
          </h2>
          <span
            id="activeCountBadge"
            className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#80A1C1]/20 text-[#111827]"
          >
            {totalEntries} Records
          </span>
        </div>
        <div className="text-xs text-[#6B7280]">
          Click pencil to edit, trash to delete
        </div>
      </div>

      <div id="expenseListContainer" className="space-y-3">
        {filtered.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            setEditingId={setEditingId}
            setFormData={setFormData}
            setShowAddExpenseModal={setShowAddExpenseModal}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  );
}
