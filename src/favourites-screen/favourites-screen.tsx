import { HasFavoritesOffers } from '../util/util-types';
import FavoritesScreenFull from './favorites-screen-full';
import FavouritesScreenEmpty from './favourites-screen-empty';

function FavouritesScreen({hasFavoritesOffers = false}: HasFavoritesOffers): JSX.Element {
  const FavoriteComponent = hasFavoritesOffers ? <FavoritesScreenFull /> : <FavouritesScreenEmpty />;
  return (
    FavoriteComponent
  );
}

export default FavouritesScreen;
