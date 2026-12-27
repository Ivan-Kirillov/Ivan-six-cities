import { useState } from 'react';
import { Route, BrowserRouter, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useAppSelector, useAppDispatch } from '../hooks';
import { getPoints } from '../store/action';
import { AppRoute, AuthorizationStatus } from '../const';
import PrivateRoute from '../private-route/private-route';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import MainScreen from '../main-screen/main-screen';
import FavouritesScreen from '../favourites-screen/favourites-screen';
import LoginScreen from '../login-screen/login-screen';
import OffersScreen from '../offers-screen/offers-screen';
import NotFoundScreen from '../not-found-screen/not-found-screen';
import { IsAuthInterface, HasFavoritesOffersInterface } from '../types/types-components';
import type { TReviews, TPoint, TCity } from '../types/types-mock';

interface AppPropsInterface extends
  TReviews,
  IsAuthInterface,
  HasFavoritesOffersInterface{ }

function App({ isAuth, hasFavoritesOffers, reviews }: AppPropsInterface): JSX.Element {
  const dispatch = useAppDispatch();
  dispatch(getPoints());
  const points = useAppSelector((state) => state.points);
  const defaultPoint: TPoint | undefined = points?.find((point: TPoint) => point.city.name === DEFAULT_CITY_NAME);
  const defaultCity: TCity | undefined = defaultPoint?.city;
  const [currentCity, setCurrentCity] = useState<TCity | undefined>(defaultCity);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path={AppRoute.Root}
            element={
              <MainScreen
                setCurrentCity={setCurrentCity}
                currentCity={currentCity}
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
                reviews={reviews}
                currentCity={currentCity}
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
