import { useAppSelector } from '../hooks';
import { MAIN_CARDS_CLASSNAME } from '../const/const-main';
import { MAIN_PAGE_MAP } from '../const/const-map';
import Cards from '../cards/cards';
import Map from '../map/map';
import MainScreenSortingOptions from './main-screen-sorting-options';


function MainScreenCities(): JSX.Element {
  const currentCity = useAppSelector((state) => state.currentCity);
  const points = useAppSelector((state) => state.points);
  const currentPoints = points.filter((point) => point.city.name === currentCity?.name);
  const offersCount = currentPoints.length;

  return (
    <div className="cities__places-container container">
      <section className="cities__places places">
        <h2 className="visually-hidden">Places</h2>
        <b className="places__found">{offersCount} places to stay in {currentCity?.name}</b>
        <MainScreenSortingOptions />
        <div className="cities__places-list places__list tabs__content">
          <div className="cities__places-list places__list tabs__content">
            <Cards
              points={points}
              currentCity={currentCity}
              className={MAIN_CARDS_CLASSNAME}
            />
          </div>
        </div>
      </section>
      <div className="cities__right-section">
        <Map
          currentCity={currentCity}
          points={points}
          className={MAIN_PAGE_MAP}
        />
      </div>
    </div>
  );
}

export default MainScreenCities;
