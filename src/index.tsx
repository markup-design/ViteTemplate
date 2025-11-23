import React from 'react';
import './css/globals.css';
import './css/page.css';
import ReactDOM from 'react-dom/client';
import Root from './Root';

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
