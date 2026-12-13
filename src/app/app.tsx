import { Route, BrowserRouter, Routes } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../const';
import { HelmetProvider } from 'react-helmet-async';
import { TAppProps } from '../types/types-components';
import type { TDataCards, TPointsCity, TReviews } from '../types/types-mock';
import MainScreen from '../main-screen/main-screen';
import FavouritesScreen from '../favourites-screen/favourites-screen';
import LoginScreen from '../login-screen/login-screen';
import OffersScreen from '../offers-screen/offers-screen';
import NotFoundScreen from '../not-found-screen/not-found-screen';
import PrivateRoute from '../private-route/private-route';

function App({ offersCount, dataCards, isAuth, hasFavoritesOffers, points, city, reviews }: TAppProps & TDataCards & TPointsCity & TReviews): JSX.Element {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path={AppRoute.Root}
            element={
              <MainScreen
                offersCount={offersCount}
                dataCards={dataCards}
                points={points}
                city={city}
              />
            }
          />
          <Route
            path={AppRoute.Login}
            element={<LoginScreen />}
          />
          <Route
            path={AppRoute.Offer}
            element={
              <OffersScreen
                isAuth={isAuth}
                dataCards={dataCards}
                points={points}
                city={city}
                reviews={reviews}
              />
            }
          />
          <Route
            path={AppRoute.Favorites}
            element={
              <PrivateRoute
                authorizationStatus={AuthorizationStatus.Auth}
              >
                <FavouritesScreen hasFavoritesOffers={hasFavoritesOffers} dataCards={dataCards} />
              </PrivateRoute>
            }
          />
          <Route
            path='*'
            element={<NotFoundScreen />}
          />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
