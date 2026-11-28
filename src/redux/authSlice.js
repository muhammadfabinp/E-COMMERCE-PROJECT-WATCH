
import { createSlice } from "@reduxjs/toolkit";


const getSavedUser = () => {
  try {
    const savedUser = localStorage.getItem("kairos_user");
    return savedUser ? JSON.parse(savedUser) : null;
  } catch {
    return null;
  }
};

const savedUser = getSavedUser();


const authSlice = createSlice({
    
  name: "auth",

 initialState: {
  user: savedUser,
  isLoggedIn: Boolean(savedUser),
},


reducers: {
  login: (state, action) => {
    state.user = action.payload;
    state.isLoggedIn = true;

    localStorage.setItem(
      "kairos_user",
      JSON.stringify(action.payload)
    );
  },

  logout: (state) => {
    state.user = null;
    state.isLoggedIn = false;

    localStorage.removeItem("kairos_user");
  },
},

});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
