import EmptyState from "./EmptyState";
import ExpenseItem from "./ExpenseItem";
import NotFoundState from "./NotFoundState";

export default function ExpenseList({
  expenses,
  setExpenses,
  setEditingId,
  setFormData,
  setShowAddExpenseModal,
  search,
  onRemove,
  sort,
  category,
  setSearch,
}) {
  let filtered = [...expenses];

  const totalEntries = expenses.length;

  /* Search */
  const searchResult = filtered.filter((expense) =>
    (expense.title || "").toLowerCase().includes((search || "").toLowerCase()),
  );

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
      filtered.sort((a, b) => b.amount - a.amount);
      break;

    case "amount-asc":
      filtered.sort((a, b) => a.amount - b.amount);
      break;

    default:
      break;
  }

  if (!searchResult.length) {
    return <NotFoundState setSearch={setSearch} />;
  }

  /* empty state */
  if (!filtered.length) {
    return <EmptyState setShowAddExpenseModal={setShowAddExpenseModal} />;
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
            expenses={expenses}
            setExpenses={setExpenses}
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
