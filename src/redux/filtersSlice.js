import { createSlice } from '@reduxjs/toolkit';

const initialState = { selectedHouse: 'ALL', searchTerm: '' };

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setHouseFilter(state, action) {
      state.selectedHouse = action.payload;
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
  },
});

export const { setHouseFilter, setSearchTerm } = filtersSlice.actions;
export default filtersSlice.reducer;
