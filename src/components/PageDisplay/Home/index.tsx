import React from 'react';
import { connect, ConnectedProps } from 'react-redux';

// third party
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

// types
import { Page } from '../../../store/pages/PageSlice';
import PageActions, { PageSetAction } from '../../../sagas/PageActions';
import { PageNames } from '../../../utils/constants/PageConstants';

const mapStateToProps = (state: any) => {
  return {
    // Map your state to props here
    page: state.page,
  };
};

const connector = connect(mapStateToProps);
type PropsFromRedux = ConnectedProps<typeof connector>;
type ConnectedHomeProps = PropsFromRedux & Page;

const HomePage: React.FC<ConnectedHomeProps> = ({ dispatch }) => {
  const handleSettingButtonClick = () => {
    // Logic to navigate to Settings page
    dispatch({ type: PageActions.PAGE_SET, payload: PageNames.SETTINGS });
  };

  return (
    <div className="page">
      <h1 className="page-title">Home Page</h1>
      <Grid container spacing={2} sx={{ justifyContent: 'center', alignItems: 'center' }}>
        <Stack spacing={2} direction="column">
          <Button variant="text">START GAME</Button>
          <Button variant="contained" onClick={handleSettingButtonClick}>
            SETTINGS
          </Button>
          <Button variant="outlined">QUIT</Button>
        </Stack>
      </Grid>
    </div>
  );
};

export default connector(HomePage);
