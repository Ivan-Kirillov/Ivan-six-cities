import { Helmet } from 'react-helmet-async';
import { useAppSelector } from '../hooks';
import MainScreenCities from './main-srceen-cities';
import MainScreenEmptyCities from './main-screen-empty-cities';
import MainScreenHeaders from './main-screen-headers';
import Header from '../header/header';
import { TCity } from '../types/types-mock';

type TMainProps = {
  setCurrentCity: (param: TCity | undefined) => void;
  currentCity: TCity | undefined;
}

function MainScreen({ setCurrentCity, currentCity }: TMainProps): JSX.Element {
  const points = useAppSelector((state) => state.points);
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
            setCurrentCity={setCurrentCity}
          />
        </div>
        <div className="cities">
          {points.length ? <MainScreenCities currentCity={currentCity} /> : <MainScreenEmptyCities />}
        </div>
      </main>
    </div>
  );
}

export default MainScreen;
