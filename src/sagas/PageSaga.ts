// for some reason takeEvery throws type errors
// @ts-ignore
import { put, takeEvery } from 'redux-saga/effects';

import PageActions, { PageSetAction } from './PageActions';

import PageSlice from '../store/pages/PageSlice';

function* pageSet(action: PageSetAction) {
  try {
    yield put(PageSlice.actions.setPage(action.payload));
  } catch (e: any) {
    console.error('Error in pageSet saga:', e);
  }
}

export function* pageSaga() {
  yield takeEvery(PageActions.PAGE_SET, pageSet);
}

export default [pageSaga()];
