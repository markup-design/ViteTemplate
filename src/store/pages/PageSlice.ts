import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Page {
  name?: string;
}

const initialState: Page = {};

const userSlice = createSlice({
  name: 'page',
  initialState,
  reducers: {
    setPage(state: Page, action: PayloadAction<string>) {
      state.name = action.payload;
    },
  },
});

export default userSlice;
