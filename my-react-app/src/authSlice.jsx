import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: JSON.parse(localStorage.getItem("users")) || [],
  currentUser: JSON.parse(localStorage.getItem("currentUser")) || null,
  isAuthenticated: !!localStorage.getItem("currentUser"),
  error: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signup(state, action) {
      const { email, password } = action.payload;

      const exists = state.users.find(u => u.email === email);
      if (exists) {
        state.error = "User already exists";
        return;
      }

      const newUser = { email, password };
      state.users.push(newUser);

      localStorage.setItem("users", JSON.stringify(state.users));
      state.error = null;
    },

    login(state, action) {
      const { email, password } = action.payload;

      const user = state.users.find(
        u => u.email === email && u.password === password
      );

      if (user) {
        state.currentUser = user;
        state.isAuthenticated = true;
        localStorage.setItem("currentUser", JSON.stringify(user));
        state.error = null;
      } else {
        state.error = "Invalid Email or Password";
      }
    },

    logout(state) {
      state.currentUser = null;
      state.isAuthenticated = false;
      localStorage.removeItem("currentUser");
    }
  }
});

export const { signup, login, logout } = authSlice.actions;
export default authSlice.reducer;
