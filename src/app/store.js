// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});
