import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Service {
  id: string;
  name: string;
  price: number;
}

const initialState = {
  items: [] as Service[],
};

export const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {
    addService: (state, action: PayloadAction<Service>) => {
      state.items.push(action.payload);
    },
    updateService: (state, action: PayloadAction<Service>) => {
      const index = state.items.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteService: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(s => s.id !== action.payload);
    },
  },
});

export const { addService, updateService, deleteService } = servicesSlice.actions;
export default servicesSlice.reducer;