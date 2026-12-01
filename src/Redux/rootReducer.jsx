import { combineReducers } from '@reduxjs/toolkit';
import budgetReducer from './BudgetReducer';
import expenseReducer from './ExpenseReducer';

export default combineReducers({
  budget: budgetReducer,
  expense: expenseReducer,
});
