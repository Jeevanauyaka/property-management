import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "../features/wishlistSlice";

export const store = configureStore({
  reducer: {
    wishlist: wishlistReducer
  }
});

// Keep saved properties in localStorage
store.subscribe(() => {
  localStorage.setItem("wishlist", JSON.stringify(store.getState().wishlist));
});
