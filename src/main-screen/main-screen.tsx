import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAppSelector } from '../hooks';
import MainScreenCities from './main-srceen-cities';
import MainScreenEmptyCities from './main-screen-empty-cities';
import MainScreenHeaders from './main-screen-headers';
import Header from '../header/header';
import { DEFAULT_OPTION_NAME } from '../const/const-main';

function MainScreen(): JSX.Element {
  const offers = useAppSelector((state) => state.offers);
  const [currentOptionName, setCurrentOptionName] = useState<string>(DEFAULT_OPTION_NAME);
  return (
    <div className="page page--gray page--main">
      <Helmet>
        <title>Шесть городов. Главная стараница</title>
      </Helmet>
      <Header />
      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <MainScreenHeaders setCurrentOptionName={setCurrentOptionName}/>
        </div>
        <div className="cities">
          {offers.length ? <MainScreenCities currentOptionName={currentOptionName} setCurrentOptionName={setCurrentOptionName}/> : <MainScreenEmptyCities />}
        </div>
      </main>
    </div>
  );
}

export default MainScreen;
