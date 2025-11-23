// Example slice (replace with your own)
import { createSlice } from '@reduxjs/toolkit';

interface User {
  id?: string;
  name?: string;
  loggedIn: boolean;
}

const initialState: User = {
  loggedIn: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login(state: User) {
      state.loggedIn = true;
    },
    logout(state: User) {
      state.loggedIn = false;
    },
  },
});

export const { login, logout } = userSlice.actions;

export default userSlice.reducer;
