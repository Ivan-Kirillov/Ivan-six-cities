import FavoritesScreenFull from './favorites-screen-full';
import FavouritesScreenEmpty from './favourites-screen-empty';
import type { IHasFavoritesOffers } from '../types/types-components';

function FavouritesScreen({ hasFavoritesOffers = false }: IHasFavoritesOffers): JSX.Element {
  const FavoriteComponent = hasFavoritesOffers ? <FavoritesScreenFull /> : <FavouritesScreenEmpty />;
  return (
    FavoriteComponent
  );
}

export default FavouritesScreen;
