export function expenseReducer(state, action) {
  switch (action.type) {
    case "ADD_EXPENSE":
      return [action.payload, ...state];

    case "UPDATE_EXPENSE":
      return state.map((expense) =>
        expense.id === action.payload.id
          ? {
              ...expense,
              ...action.payload.data,
            }
          : expense,
      );

    case "DELETE_EXPENSE":
      return state.filter((expense) => expense.id !== action.payload);

    default:
      return state;
  }
}
