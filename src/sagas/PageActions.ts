export interface PageSetAction {
  type: 'PAGE_SET';
  payload: string;
}

export enum PageActionTypes {
  PAGE_SET = 'PAGE_SET',
}

export default PageActionTypes;
