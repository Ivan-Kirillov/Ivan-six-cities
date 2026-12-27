import { Route, BrowserRouter, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { getPoints } from '../store/action';
import { useAppDispatch } from '../hooks';
import { AppRoute, AuthorizationStatus } from '../const/const';
import PrivateRoute from '../private-route/private-route';
import MainScreen from '../main-screen/main-screen';
import FavouritesScreen from '../favourites-screen/favourites-screen';
import LoginScreen from '../login-screen/login-screen';
import OffersScreen from '../offers-screen/offers-screen';
import NotFoundScreen from '../not-found-screen/not-found-screen';
import { IsAuthInterface, HasFavoritesOffersInterface } from '../types/types-components';
import type { TReviews } from '../types/types-mock';

interface AppPropsInterface extends
  TReviews,
  IsAuthInterface,
  HasFavoritesOffersInterface { }

function App({ isAuth, hasFavoritesOffers, reviews }: AppPropsInterface): JSX.Element {
  const dispatch = useAppDispatch();
  dispatch(getPoints());

  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path={AppRoute.Root}
            element={
              <MainScreen />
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
                <FavouritesScreen hasFavoritesOffers={hasFavoritesOffers} />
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
