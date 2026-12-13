import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/app';
import { Setting, DataCards } from './mock/offers';
import { CITY } from './mock/city';
import { POINTS } from './mock/points';
import { REVIEWS } from './mock/reviews';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App
      offersCount={Setting.offersCount}
      dataCards={DataCards}
      isAuth
      hasFavoritesOffers
      points={POINTS}
      city={CITY}
      reviews={REVIEWS}
    />
  </React.StrictMode>
);
