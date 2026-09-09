import { configureStore } from '@reduxjs/toolkit';
import navigationReducer from './slices/navigationSlice';
import contactReducer from './slices/contactSlice';
import performanceReducer from './slices/performanceSlice';

export const store = configureStore({
  reducer: {
    navigation: navigationReducer,
    contact: contactReducer,
    performance: performanceReducer,
  },
});
