import { createContext, useContext, useReducer } from "react";
import { initialExpenses } from "../data/data";
import { expenseReducer } from "../reducer/expenseReducer";

const ExpenseContext = createContext(null);

export function ExpenseProvider({ children }) {
  const [expenses, dispatch] = useReducer(expenseReducer, initialExpenses);

  return (
    <ExpenseContext.Provider value={{ expenses, dispatch }}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);

  if (!context) {
    throw new Error("useExpenses must be used inside an ExpenseProvider");
  }

  return context;
}
