import { createSlice } from "@reduxjs/toolkit"; 

const initialState = {
  address: null,
  contactNumber: null
}

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    setCheckoutAddressContact: (state, action) => {
      const { address, contactNumber } = action.payload;
      state.address = address;
      state.contactNumber = contactNumber;
    },
    clearCheckoutAddressContact: (state) => {
      state.address = null;
      state.contactNumber = null;
    }
  }
});

export const { setCheckoutAddressContact, clearCheckoutAddressContact } = checkoutSlice.actions;
export default checkoutSlice.reducer;