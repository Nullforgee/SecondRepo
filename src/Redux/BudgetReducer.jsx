import { createSlice } from '@reduxjs/toolkit';

const budgetSlice = createSlice({
  name: 'budget',
  initialState: { budget: 0 },
  reducers: {
    addBudget(state, action) {
      state.budget += action.payload;
    },
  },
});

export const { addBudget } = budgetSlice.actions;
export default budgetSlice.reducer;
