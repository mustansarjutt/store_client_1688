import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import tempReducer from "../features/temp/tempSlice";
import searchReducer from "../features/search-bar/searchBarSlice";
import cartSlice from "../features/cart/cartSlice";
import checkoutSlice from "../features/checkout/checkoutSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    temp: tempReducer,
    search: searchReducer,
    cart: cartSlice,
    checkout: checkoutSlice
  }
});