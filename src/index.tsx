import React from 'react';
import ReactDOM from 'react-dom/client';
import { POINTS } from './mock/points';
import { REVIEWS } from './mock/reviews';
import App from './app/app';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App
      offersCount={POINTS.length}
      isAuth
      hasFavoritesOffers
      points={POINTS}
      reviews={REVIEWS}
    />
  </React.StrictMode>
);
