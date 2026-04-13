import { createSlice } from "@reduxjs/toolkit";
import { calculateTotals, loadCartFromStorage } from "../../utils/cartHelpers";

const savedCart = loadCartFromStorage();

const initialState = savedCart || {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
  version: 1
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.totalQuantity = 0;

      localStorage.removeItem("cart-v1");
    },
    setCartState: (state, action) => {
      state.items = action.payload;

      const totals = calculateTotals(state.items);
      state.totalPrice = totals.totalPrice;
      state.totalQuantity = totals.totalQuantity;

      localStorage.setItem("cart-v1", JSON.stringify(state));
    }
  }
});

export const { setCartState, clearCart } = cartSlice.actions;
export default cartSlice.reducer;