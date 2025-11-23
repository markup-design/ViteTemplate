import React from 'react';
import { connect } from 'react-redux';

import Button from '@mui/material/Button';
import KeyboardReturnIcon from '@mui/icons-material/KeyboardReturn';

import PageDisplay from './PageDisplay';

const App: React.FC = () => {
  return (
    <div>
      <Button variant="contained" startIcon={<KeyboardReturnIcon />}>
        Back
      </Button>
      <PageDisplay />
    </div>
  );
};

export default connect()(App);
