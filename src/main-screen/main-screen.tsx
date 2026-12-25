import { Helmet } from 'react-helmet-async';
import type { TOffersCount } from '../types/types-components';
import type { TPointsContainer } from '../types/types-mock';
import MainScreenCities from './main-srceen-cities';
import MainScreenEmptyCities from './main-screen-empty-cities';
import MainScreenHeaders from './main-screen-headers';
import Header from '../header/header';
import { TCity, TCurrentCityName } from '../types/types-mock';

type TMainProps = TOffersCount & TPointsContainer & TCurrentCityName & {
  setCurrentCity: (param: TCity | undefined) => void;
  setCurrentCityName: (param: string) => void;
  currentCity: TCity | undefined;
}

function MainScreen({ offersCount = 0, points, currentCityName, setCurrentCity, setCurrentCityName, currentCity }: TMainProps): JSX.Element {
  return (
    <div className="page page--gray page--main">
      <Helmet>
        <title>Шесть городов. Главная стараница</title>
      </Helmet>
      <Header />
      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <MainScreenHeaders
            points={points}
            currentCityName={currentCityName}
            setCurrentCity={setCurrentCity}
            setCurrentCityName={setCurrentCityName}
          />
        </div>
        <div className="cities">
          {offersCount ? <MainScreenCities offersCount={offersCount} points={points} currentCity={currentCity} /> : <MainScreenEmptyCities />}
        </div>
      </main>
    </div>
  );
}

export default MainScreen;
