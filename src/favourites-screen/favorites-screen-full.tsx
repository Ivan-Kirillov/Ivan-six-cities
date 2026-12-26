import { Helmet } from 'react-helmet-async';
import { useAppSelector } from '../hooks';
import Header from '../header/header';
import FavoritesScreenCards from './favorites-screen-cards';

function FavoritesScreenFull(): JSX.Element {
  const points = useAppSelector((state) => state.points);
  const favoritePoints = points.filter((point) => point.isFavorite);
  const favoriteCities = favoritePoints.map((point) => point.city.name);
  const currentFavoritePoints = (favoriteCity: string) => favoritePoints.filter((point) => point.city.name === favoriteCity);
  return (
    <div className="page">
      <Helmet>
        <title>Шесть городов. Избранные предложения</title>
      </Helmet>
      <Header/>
      <main className="page__main page__main--favorites">
        <div className="page__favorites-container container">
          <section className="favorites">
            <h1 className="favorites__title">Saved listing</h1>
            <ul className="favorites__list">
              {favoriteCities.map((favoriteCity, index) =>
                (
                  <li key={favoritePoints[index].id} className="favorites__locations-items">
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <a className="locations__item-link" href="#">
                          <span>{favoriteCity}</span>
                        </a>
                      </div>
                    </div>
                    <FavoritesScreenCards points={currentFavoritePoints(favoriteCity)} />
                  </li>
                ))}
            </ul>
          </section>
        </div>
      </main>
      <footer className="footer container">
        <a className="footer__logo-link" href="main.html">
          <img className="footer__logo" src="img/logo.svg" alt="6 cities logo" width="64" height="33" />
        </a>
      </footer>
    </div>
  );
}

export default FavoritesScreenFull;
