
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  admin: JSON.parse(localStorage.getItem("kairos_admin")) || null,
  isLoggedIn: !!localStorage.getItem("kairos_admin"),
};

const adminAuthSlice = createSlice({
  name: "adminAuth",
  initialState,
  reducers: {
    adminLogin: (state, action) => {
      state.admin = action.payload;
      state.isLoggedIn = true;
      localStorage.setItem(
        "kairos_admin",
        JSON.stringify(action.payload)
      );
    },

    adminLogout: (state) => {
      state.admin = null;
      state.isLoggedIn = false;
      localStorage.removeItem("kairos_admin");
    },
  },
});

export const { adminLogin, adminLogout } = adminAuthSlice.actions;

export default adminAuthSlice.reducer;
