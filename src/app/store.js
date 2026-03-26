import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import tempReducer from "../features/temp/tempSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    temp: tempReducer
  }
});