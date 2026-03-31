import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Service } from './servicesSlice';

interface FormState {
  name: string;
  price: string;
  editingId: string | null;
  errors: {
    name?: string;
    price?: string;
  };
}

const initialState: FormState = {
  name: '',
  price: '',
  editingId: null,
  errors: {},
};

export const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setFormField: (state, action: PayloadAction<{ field: 'name' | 'price'; value: string }>) => {
      state[action.payload.field] = action.payload.value;
      if (state.errors[action.payload.field]) {
        state.errors[action.payload.field] = undefined;
      }
    },
    startEditing: (state, action: PayloadAction<Service>) => {
      state.name = action.payload.name;
      state.price = action.payload.price.toString();
      state.editingId = action.payload.id;
      state.errors = {};
    },
    cancelEditing: () => {
      return initialState;
    },
    setValidationError: (state, action: PayloadAction<{ name?: string; price?: string }>) => {
      state.errors = action.payload;
    },
  },
});

export const { setFormField, startEditing, cancelEditing, setValidationError } = formSlice.actions;
export default formSlice.reducer;