import React from 'react';

// third party
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

// types
import { Page } from '../../../store/pages/PageSlice';

interface HomePageProps extends Page {
  loggedIn?: boolean; // Optional prop
}

const HomePage: React.FC<HomePageProps> = ({ loggedIn }) => {
  return (
    <div>
      <h1>Home Page</h1>
      <Stack spacing={2} direction="column">
        <Button variant="text">Text</Button>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
      </Stack>
    </div>
  );
};

export default HomePage;
