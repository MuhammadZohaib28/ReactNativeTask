import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action) {
      state.isAuthenticated = true;
      const { email } = action.payload || {};
      state.user = { email: email || '' };
    },
    logout(state) {
      state.isAuthenticated = false;
      state.user = null;
    },
    reset(state) {
      state.isAuthenticated = false;
      state.user = null;
    },
  },
});

export const { login, logout, reset } = authSlice.actions;
export default authSlice.reducer;
