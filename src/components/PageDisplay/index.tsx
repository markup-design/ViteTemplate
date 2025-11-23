import React from 'react';
import { connect, ConnectedProps } from 'react-redux';

// types
import { Page } from '../../store/pages/PageSlice';

// components
import HomePage from './Home';
import SettingsPage from './Settings';

// utils
import { PageNames } from '../../utils/constants/PageConstants';

const mapStateToProps = (state: any) => {
  return {
    // Map your state to props here
    page: state.page,
  };
};

const connector = connect(mapStateToProps);
type PropsFromRedux = ConnectedProps<typeof connector>;

type ConnectedMenuProps = PropsFromRedux & Page;

const PageDisplay: React.FC<ConnectedMenuProps> = ({ page }) => {
  if (!page) {
    return null;
  }

  switch (page.name) {
    case PageNames.HOME:
      return <HomePage />;
    case PageNames.SETTINGS:
      return <SettingsPage />;
    case PageNames.GAME:
      return <div>Game Page Content</div>;
    default:
      return <HomePage />;
  }
};

export default connector(PageDisplay);
