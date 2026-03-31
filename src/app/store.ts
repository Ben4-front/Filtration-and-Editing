import { configureStore } from '@reduxjs/toolkit';
import servicesReducer from '../features/services/servicesSlice';
import formReducer from '../features/services/formSlice';
import filterReducer from '../features/services/filterSlice';

export const store = configureStore({
  reducer: {
    services: servicesReducer,
    form: formReducer,
    filter: filterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;