import FavoritesScreenFull from './favorites-screen-full';
import FavouritesScreenEmpty from './favourites-screen-empty';
import type { HasFavoritesOffersInterface } from '../types/types-components';
import type { TPointsContainer } from '../types/types-mock';

type TFavoriteProps = HasFavoritesOffersInterface & TPointsContainer

function FavouritesScreen({ hasFavoritesOffers = false, points }: TFavoriteProps): JSX.Element {
  const FavoriteComponent = hasFavoritesOffers ? <FavoritesScreenFull points={points} /> : <FavouritesScreenEmpty />;
  return (
    FavoriteComponent
  );
}

export default FavouritesScreen;
