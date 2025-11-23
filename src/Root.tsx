import React from 'react';
import { Provider } from 'react-redux';
import store from './store';
import App from './components';

const Root: React.FC = () => (
  <Provider store={store}>
    <App />
  </Provider>
);

export default Root;
