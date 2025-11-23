export interface PageBackAction {
  type: 'PAGE_BACK';
}

export interface PageSetAction {
  type: 'PAGE_SET';
  payload: string;
}

export enum PageActionTypes {
  PAGE_BACK = 'PAGE_BACK',
  PAGE_SET = 'PAGE_SET',
}

export default PageActionTypes;
