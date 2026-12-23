import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/app';
import { Setting } from './mock/offers';
import { POINTS } from './mock/points';
import { REVIEWS } from './mock/reviews';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App
      offersCount={Setting.offersCount}
      isAuth
      hasFavoritesOffers
      points={POINTS}
      reviews={REVIEWS}
    />
  </React.StrictMode>
);
