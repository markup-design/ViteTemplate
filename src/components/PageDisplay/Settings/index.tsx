import React from 'react';

// third party
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

// types
import { Page } from '../../../store/pages/PageSlice';

interface SettingsPageProps extends Page {
  loggedIn?: boolean; // Optional prop
}

const SettingsPage: React.FC<SettingsPageProps> = ({ loggedIn }) => {
  return (
    <div className="page">
      <h1 className="page-title">Settings</h1>
      <Grid container spacing={2} sx={{ justifyContent: 'center', alignItems: 'center' }}>
        <Stack spacing={2} direction="column">
          <div>
            <h2>Audio</h2>
          </div>
          <div>
            <h2>Key Binds</h2>
          </div>
        </Stack>
      </Grid>
    </div>
  );
};

export default SettingsPage;
