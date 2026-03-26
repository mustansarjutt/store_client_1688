import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  email: null
};

const tempSlice = createSlice({
  name: "temp",
  initialState,
  reducers: {
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    clearEmail: (state) => {
      state.email = null;
    }
  }
});

export const { setEmail, clearEmail } = tempSlice.actions;
export default tempSlice.reducer;