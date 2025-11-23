// for some reason takeEvery throws type errors
// @ts-ignore
import { put, select, takeEvery } from 'redux-saga/effects';

import PageActions, { PageBackAction, PageSetAction } from './PageActions';

import PageSlice from '../store/pages/PageSlice';
import PageStack from '../store/pages/PageStack';

function* pageBack(action: PageBackAction): Generator<any, void, any> {
  try {
    // remove the current page from the stack
    yield put(PageStack.actions.remove());

    // set the page to the new top of the stack
    const pageStack = yield select(selectPageStack);
    const currentPage = pageStack[pageStack.length - 1];
    yield put(PageSlice.actions.setPage(currentPage));
  } catch (e: any) {
    console.error('Error in pageBack saga:', e);
  }
}

function* pageSet(action: PageSetAction): Generator<any, void, any> {
  try {
    yield put(PageSlice.actions.setPage(action.payload));

    // add the page to the stack
    yield put(PageStack.actions.add(action.payload));
  } catch (e: any) {
    console.error('Error in pageSet saga:', e);
  }
}

export const selectPageStack = (state: any) => state.pageStack.stack;

export function* pageSaga(): Generator<any, void, any> {
  yield takeEvery(PageActions.PAGE_BACK, pageBack);
  yield takeEvery(PageActions.PAGE_SET, pageSet);
}

export default [pageSaga()];
