import { Helmet } from 'react-helmet-async';
import { useAppSelector } from '../hooks';
import MainScreenCities from './main-srceen-cities';
import MainScreenEmptyCities from './main-screen-empty-cities';
import MainScreenHeaders from './main-screen-headers';
import Header from '../header/header';

function MainScreen(): JSX.Element {
  const offers = useAppSelector((state) => state.offers);
  return (
    <div className="page page--gray page--main">
      <Helmet>
        <title>Шесть городов. Главная стараница</title>
      </Helmet>
      <Header />
      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <MainScreenHeaders />
        </div>
        <div className="cities">
          {offers.length ? <MainScreenCities /> : <MainScreenEmptyCities />}
        </div>
      </main>
    </div>
  );
}

export default MainScreen;
