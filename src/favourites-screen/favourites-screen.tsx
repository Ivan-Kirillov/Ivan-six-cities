import FavoritesScreenFull from './favorites-screen-full';
import FavouritesScreenEmpty from './favourites-screen-empty';
import type { HasFavoritesOffersInterface } from '../types/types-components';

function FavouritesScreen({ hasFavoritesOffers = false }: HasFavoritesOffersInterface): JSX.Element {
  const FavoriteComponent = hasFavoritesOffers ? <FavoritesScreenFull /> : <FavouritesScreenEmpty />;
  return (
    FavoriteComponent
  );
}

export default FavouritesScreen;
