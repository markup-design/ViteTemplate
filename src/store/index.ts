import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import PageSlice from './pages/PageSlice';
import rootSaga from '../sagas';

const sagaMiddleware = createSagaMiddleware();

// Custom middleware to log actions
const loggerMiddleware = (storeAPI: any) => (next: any) => (action: any) => {
  console.log('Dispatching action:', action);
  return next(action);
};

const store = configureStore({
  reducer: {
    page: PageSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    [...getDefaultMiddleware(), loggerMiddleware, sagaMiddleware] as any,
});

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
