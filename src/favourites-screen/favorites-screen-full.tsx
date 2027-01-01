import { Helmet } from 'react-helmet-async';
import Header from '../header/header';
import FavoritesScreenCards from './favorites-screen-cards';
import { TOffer } from '../types/types-mock';

type TFavoritesScreenFullProps = {
  favoriteOffers: TOffer[];
}

function FavoritesScreenFull({ favoriteOffers }: TFavoritesScreenFullProps): JSX.Element {
  const favoriteCities = favoriteOffers.map((offer) => offer.city.name);
  const currentFavoriteOffers = (favoriteCity: string) => favoriteOffers.filter((offer) => offer.city.name === favoriteCity);
  return (
    <div className="page">
      <Helmet>
        <title>Шесть городов. Избранные предложения</title>
      </Helmet>
      <Header />
      <main className="page__main page__main--favorites">
        <div className="page__favorites-container container">
          <section className="favorites">
            <h1 className="favorites__title">Saved listing</h1>
            <ul className="favorites__list">
              {favoriteCities.map((favoriteCity) =>
              (
                <li key={favoriteCity} className="favorites__locations-items">
                  <div className="favorites__locations locations locations--current">
                    <div className="locations__item">
                      <a className="locations__item-link" href="#">
                        <span>{favoriteCity}</span>
                      </a>
                    </div>
                  </div>
                  <FavoritesScreenCards offers={currentFavoriteOffers(favoriteCity)} />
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
