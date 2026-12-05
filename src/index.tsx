import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/app';
import { Setting } from './mock';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App offersCount={Setting.offersCount} isLogged hasFavoritesOffers />
  </React.StrictMode>
);
