import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { Page } from './PageSlice';

export interface PageStack {
  stack: string[];
}

const initialState: PageStack = {
  stack: [],
};

const pageSlice = createSlice({
  name: 'pageStack',
  initialState,
  reducers: {
    add(state: PageStack, action: PayloadAction<string>) {
      state.stack.push(action.payload);
    },
    remove(state: PageStack) {
      state.stack.pop();
    },
    clear(state: PageStack) {
      state.stack = [];
    },
  },
});

export default pageSlice;
