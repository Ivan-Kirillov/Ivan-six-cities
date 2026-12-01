import {Route, BrowserRouter, Routes} from 'react-router-dom';
import { AppRoute } from '../const';
import MainScreen from '../main-screen/main-screen';
import FavouritesScreen from '../favourites-screen/favourites-screen';
import LoginScreen from '../login-screen/login-screen';
import OfferScreen from '../offer-screen/offer-screen';
// import OfferNotLoggedScreen from '../offer-screen/offer-not-logged-screen'; ! будет добавлен в дальнейшем

type AppProps = {
  offersCount: number;
}

function App({offersCount}: AppProps): JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={AppRoute.Root}
          element={<MainScreen offersCount={offersCount}/>}
        />
        <Route
          path={AppRoute.Login}
          element={<LoginScreen />}
        />
        <Route
          path={AppRoute.Offer}
          element={<OfferScreen />}
        />
        <Route
          path={AppRoute.Favorites}
          element={<FavouritesScreen />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
