import { HasFavoritesOffers } from '../types/types-components';
import { TDataCards } from '../types/types-mock';
import FavoritesScreenFull from './favorites-screen-full';
import FavouritesScreenEmpty from './favourites-screen-empty';

function FavouritesScreen({ hasFavoritesOffers = false, dataCards }: HasFavoritesOffers & TDataCards): JSX.Element {
  const FavoriteComponent = hasFavoritesOffers ? <FavoritesScreenFull dataCards={dataCards} /> : <FavouritesScreenEmpty />;
  return (
    FavoriteComponent
  );
}

export default FavouritesScreen;
