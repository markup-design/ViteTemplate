import React from 'react';
import { connect } from 'react-redux';

import PageDisplay from './PageDisplay';

const App: React.FC = () => {
  return (
    <div>
      <PageDisplay />
    </div>
  );
};

export default connect()(App);
