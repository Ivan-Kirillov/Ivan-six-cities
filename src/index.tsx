import React from 'react';
import ReactDOM from 'react-dom/client';
import {Provider} from 'react-redux';
import { POINTS } from './mock/points';
import { REVIEWS } from './mock/reviews';
import App from './app/app';
import { store } from './store';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <Provider store = {store}>
      <App
        offersCount={POINTS.length}
        isAuth
        hasFavoritesOffers
        points={POINTS}
        reviews={REVIEWS}
      />
    </Provider>

  </React.StrictMode>
);
