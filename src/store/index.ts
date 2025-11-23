import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';

import PageStack from './pages/PageStack';
import PageSlice from './pages/PageSlice';
import rootSaga from '../sagas';

const sagaMiddleware = createSagaMiddleware();

// Custom middleware to log prevState -> action -> nextState
const loggerMiddleware = (storeAPI: any) => (next: any) => (action: any) => {
  const prevState = storeAPI.getState();
  const result = next(action);
  const nextState = storeAPI.getState();
  console.log('State change:', { prevState, action, nextState });
  return result;
};

const store = configureStore({
  reducer: {
    page: PageSlice.reducer,
    pageStack: PageStack.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    [...getDefaultMiddleware(), loggerMiddleware, sagaMiddleware] as any,
});

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
