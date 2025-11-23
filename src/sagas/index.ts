// @ts-ignore
import { all } from 'redux-saga/effects';

import PageSaga from './PageSaga';

export default function* rootSaga() {
  yield all([...PageSaga]);
}
