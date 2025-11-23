import React from 'react';
import { connect, ConnectedProps } from 'react-redux';

import Button from '@mui/material/Button';
import KeyboardReturnIcon from '@mui/icons-material/KeyboardReturn';

import PageActions from '../sagas/PageActions';

import { selectPageStack } from '../sagas/PageSaga';

import PageDisplay from './PageDisplay';

const mapStateToProps = (state: any) => {
  return {
    // Map your state to props here
    pageStack: selectPageStack(state),
  };
};

const connector = connect(mapStateToProps);
type PropsFromRedux = ConnectedProps<typeof connector>;

type ConnectedAppProps = PropsFromRedux;

const App: React.FC<ConnectedAppProps> = ({ dispatch, pageStack }) => {
  const handleBackClick = () => {
    // Logic to navigate back to Home page
    // This would typically involve dispatching an action to change the page state
    // For example:
    dispatch({ type: PageActions.PAGE_BACK });
  };

  return (
    <div>
      {pageStack.length ? (
        <Button variant="contained" startIcon={<KeyboardReturnIcon />} onClick={handleBackClick}>
          Back
        </Button>
      ) : null}
      <PageDisplay />
    </div>
  );
};

export default connector(App);
