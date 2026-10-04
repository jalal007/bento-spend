import { useState } from "react";
import CategoryOverview from "./components/CategoryOverview";
import DeleteConfirmModal from "./components/DeleteConfirmModal";
import ExpenseList from "./components/ExpenseList";
import ExpenseModal from "./components/ExpenseModal";
import FilterBar from "./components/FilterBar";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Summary from "./components/Summary";
import { initialExpenses } from "./data/data";
const emptyForm = {
  title: "",
  amount: "",
  category: "",
  date: "",
  note: "",
};

const App = () => {
  const [expenses, setExpenses] = useState(initialExpenses);
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);

  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState("");
  const [deleteExpense, setDeleteExpense] = useState(null);
  const [sort, setSort] = useState("default");
  const [category, setCategory] = useState("ALL");

  function handleCloseExpenseModal() {
    setShowAddExpenseModal(false);
  }
  const remove = (expense) => {
    setDeleteExpense(expense);
  };
  const confirmDelete = () => {
    setExpenses(expenses.filter((item) => item.id !== deleteExpense.id));
    setDeleteExpense(null);
  };
  return (
    <>
      <Header
        search={search}
        setSearch={setSearch}
        onAddExpense={() => setShowAddExpenseModal(true)}
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <Summary expenses={expenses} />
        <CategoryOverview expenses={expenses} />
        <FilterBar
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
          category={category}
          setCategory={setCategory}
        />
        <ExpenseList
          search={search}
          setSearch={setSearch}
          expenses={expenses}
          setExpenses={setExpenses}
          setEditingId={setEditingId}
          setFormData={setFormData}
          setShowAddExpenseModal={setShowAddExpenseModal}
          onRemove={remove}
          sort={sort}
          category={category}
          setSort={setSort}
          setCategory={setCategory}
        />
      </main>
      {showAddExpenseModal && (
        <ExpenseModal
          expenses={expenses}
          setExpenses={setExpenses}
          onCloseExpense={handleCloseExpenseModal}
          formData={formData}
          setFormData={setFormData}
          editingId={editingId}
          setEditingId={setEditingId}
          errors={errors}
          setErrors={setErrors}
          emptyForm={emptyForm}
          setShowAddExpenseModal={setShowAddExpenseModal}
        />
      )}
      <Footer />
      {deleteExpense && (
        <DeleteConfirmModal
          onCancel={() => setDeleteExpense(null)}
          onConfirm={confirmDelete}
        />
      )}
    </>
  );
};

export default App;
