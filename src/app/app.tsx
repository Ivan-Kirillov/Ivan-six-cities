import { Route, BrowserRouter, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { getPoints, requireAuthorization } from '../store/action';
import { useAppDispatch, useAppSelector } from '../hooks';
import { AppRoute } from '../const/const';
import { AuthorizationStatus } from '../const/const-api';
import PrivateRoute from '../private-route/private-route';
import MainScreen from '../main-screen/main-screen';
import FavouritesScreen from '../favourites-screen/favourites-screen';
import LoginScreen from '../login-screen/login-screen';
import OffersScreen from '../offers-screen/offers-screen';
import NotFoundScreen from '../not-found-screen/not-found-screen';
import type { IReviews } from '../types/types-mock';

interface AppPropsInterface extends
  IReviews { }

function App({ reviews }: AppPropsInterface): JSX.Element {
  const dispatch = useAppDispatch();
  dispatch(getPoints());
  dispatch(requireAuthorization(AuthorizationStatus.Auth));
  const authorizationStatus = useAppSelector((state) => state.authorizationStatus);
  const isAuth = authorizationStatus === AuthorizationStatus.Auth;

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
                isAuth={isAuth}
              >
                <FavouritesScreen/>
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
