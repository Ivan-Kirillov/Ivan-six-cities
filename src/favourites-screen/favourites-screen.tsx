import { useAppSelector } from '../hooks';
import FavoritesScreenFull from './favorites-screen-full';
import FavouritesScreenEmpty from './favourites-screen-empty';

function FavouritesScreen(): JSX.Element {
  const points = useAppSelector((state) => state.points);
  const favoritePoints = points.filter((point) => point.isFavorite);
  const FavoriteComponent = points.length ? <FavoritesScreenFull favoritePoints={favoritePoints}/> : <FavouritesScreenEmpty />;
  return (
    FavoriteComponent
  );
}

export default FavouritesScreen;
