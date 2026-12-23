import { Route, BrowserRouter, Routes } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../const';
import { HelmetProvider } from 'react-helmet-async';
import { TOffersCount, TIsAuth, THasFavoritesOffers } from '../types/types-components';
import type { TReviews, TPointsContainer, TPoint, TCity } from '../types/types-mock';
import MainScreen from '../main-screen/main-screen';
import FavouritesScreen from '../favourites-screen/favourites-screen';
import LoginScreen from '../login-screen/login-screen';
import OffersScreen from '../offers-screen/offers-screen';
import NotFoundScreen from '../not-found-screen/not-found-screen';
import PrivateRoute from '../private-route/private-route';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import { useState } from 'react';

interface TAppProps extends
TReviews,
TOffersCount,
TIsAuth,
THasFavoritesOffers,
TPointsContainer
{}

const myDefaultCity: TCity = {
  'name': 'Amsterdam',
  'location': {
    'latitude': 52.35514938496378,
    'longitude': 4.673877537499948,
    'zoom': 8
  }
};

function App({ offersCount, isAuth, hasFavoritesOffers, points, reviews }: TAppProps): JSX.Element {
  const defaultPoint: TPoint | undefined = points?.find((point: TPoint) => point.city.name === DEFAULT_CITY_NAME);
  const defaultCity: TCity = defaultPoint?.city || myDefaultCity;
  const [currentCity, setCurrentCity] = useState<TCity>(defaultCity);
  const [currentCityName, setCurrentCityName] = useState<string>(DEFAULT_CITY_NAME);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path={AppRoute.Root}
            element={
              <MainScreen
                offersCount={offersCount}
                points={points}
                currentCityName={currentCityName}
                setCurrentCity={setCurrentCity}
                setCurrentCityName={setCurrentCityName}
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
                points={points}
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
                <FavouritesScreen hasFavoritesOffers={hasFavoritesOffers} points={points} />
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
