import { useAppSelector } from '../hooks';
import FavoritesScreenFull from './favorites-screen-full';
import FavouritesScreenEmpty from './favourites-screen-empty';

function FavouritesScreen(): JSX.Element {
  const offers = useAppSelector((state) => state.offers);
  const favoriteOffers = offers.filter((offer) => offer.isFavorite);
  const FavoriteComponent = offers.length ? <FavoritesScreenFull favoriteOffers={favoriteOffers} /> : <FavouritesScreenEmpty />;
  return (
    FavoriteComponent
  );
}

export default FavouritesScreen;
