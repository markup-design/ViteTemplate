import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Page {
  name?: string;
}

const initialState: Page = {};

const pageSlice = createSlice({
  name: 'page',
  initialState,
  reducers: {
    setPage(state: Page, action: PayloadAction<string>) {
      console.log('[test] Setting page to:', action.payload);
      state.name = action.payload;
    },
  },
});

export default pageSlice;
