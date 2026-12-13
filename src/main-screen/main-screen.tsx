import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import type { TOffersCount } from '../types/types-components';
import type { TDataCards, TPointsCity } from '../types/types-mock';
import MainScreenCities from './main-srceen-cities';
import MainScreenEmptyCities from './main-screen-empty-cities';
import Header from '../header/header';

type TMainProps = TOffersCount & TDataCards & TPointsCity;

function MainScreen({ offersCount = 0, dataCards, points, city }: TMainProps): JSX.Element {
  return (
    <div className="page page--gray page--main">
      <Helmet>
        <title>Шесть городов. Главная стараница</title>
      </Helmet>
      <Header />
      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <ul className="locations__list tabs__list">
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Paris</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Cologne</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Brussels</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item tabs__item--active" to="#">
                  <span>Amsterdam</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Hamburg</span>
                </Link>
              </li>
              <li className="locations__item">
                <Link className="locations__item-link tabs__item" to="#">
                  <span>Dusseldorf</span>
                </Link>
              </li>
            </ul>
          </section>
        </div>
        <div className="cities">
          {offersCount ? <MainScreenCities dataCards={dataCards} points={points} city={city} /> : <MainScreenEmptyCities />}
        </div>
      </main>
    </div>
  );
}

export default MainScreen;
