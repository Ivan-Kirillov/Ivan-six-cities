import React from 'react';
import ReactDOM from 'react-dom/client';
import {Provider} from 'react-redux';
import { REVIEWS } from './mock/reviews';
import { store } from './store';
import App from './app/app';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <Provider store = {store}>
      <App
        isAuth
        hasFavoritesOffers
        reviews={REVIEWS}
      />
    </Provider>

  </React.StrictMode>
);
