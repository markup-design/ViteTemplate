import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import { PageNames } from '../../utils/constants/PageConstants';

export interface Page {
  name: string;
}

const initialState: Page = {
  name: PageNames.HOME,
};

const pageSlice = createSlice({
  name: 'page',
  initialState,
  reducers: {
    setPage(state: Page, action: PayloadAction<string>) {
      state.name = action.payload;
    },
  },
});

export default pageSlice;
