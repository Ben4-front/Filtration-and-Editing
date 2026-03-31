import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const initialState = {
  searchTerm: '',
};

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    clearSearch: (state) => {
      state.searchTerm = '';
    },
  },
});

export const { setSearchTerm, clearSearch } = filterSlice.actions;
export default filterSlice.reducer;