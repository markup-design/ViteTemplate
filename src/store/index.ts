import { configureStore } from '@reduxjs/toolkit';

import PageSlice from './pages/PageSlice';

const store = configureStore({
  reducer: {
    page: PageSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
