import { createSlice } from '@reduxjs/toolkit';

const initialState = { name: '', house: 'Gryffondor', year: '1', errors: {} };

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    updateFormField(state, action) {
      const { field, value } = action.payload;
      state[field] = value;
      delete state.errors[field];
    },
    setFormErrors(state, action) {
      state.errors = action.payload;
    },
    resetForm() {
      return initialState;
    },
  },
});

export const { updateFormField, setFormErrors, resetForm } = formSlice.actions;
export default formSlice.reducer;
