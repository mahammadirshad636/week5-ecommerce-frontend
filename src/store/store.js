import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice.js';
import productReducer from './productSlice.js';
import userReducer from './userSlice.js';
import { loadState, saveState } from '../utils/storage.js';

const persistedState = loadState();

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
    user: userReducer
  },
  preloadedState: persistedState
});

store.subscribe(() => {
  const state = store.getState();
  saveState({
    cart: state.cart,
    user: state.user
  });
});
