import { useState } from 'react';
import { useAppSelector } from '../hooks';
import { MAIN_PAGE_MAP, MAIN_CARDS_CLASSNAME } from '../const';
import Cards from '../cards/cards';
import Map from '../map/map';
import type { TPoint, TCity } from '../types/types-mock';


type TMainProps = {
  currentCity: TCity | undefined;
};

function MainScreenCities({ currentCity }: TMainProps): JSX.Element {
  const points = useAppSelector((state) => state.points);
  const [selectedPoint, setSelectedPoint] = useState<TPoint | undefined>(
    undefined
  );

  const handleListItemHover = (pointId: string) => {
    const currentPoint = points.find((point) => point.id === pointId);
    setSelectedPoint(currentPoint);
  };

  const currentPoints = points.filter((point) => point.city.name === currentCity?.name);
  const offersCount = currentPoints.length;

  return (
    <div className="cities__places-container container">
      <section className="cities__places places">
        <h2 className="visually-hidden">Places</h2>
        <b className="places__found">{offersCount} places to stay in {currentCity?.name}</b>
        <form className="places__sorting" action="#" method="get">
          <span className="places__sorting-caption">Sort by</span>
          <span className="places__sorting-type" tabIndex={0}>
            Popular
            <svg className="places__sorting-arrow" width="7" height="4">
              <use xlinkHref="#icon-arrow-select"></use>
            </svg>
          </span>
          <ul className="places__options places__options--custom places__options--opened">
            <li className="places__option places__option--active" tabIndex={0}>Popular</li>
            <li className="places__option" tabIndex={0}>Price: low to high</li>
            <li className="places__option" tabIndex={0}>Price: high to low</li>
            <li className="places__option" tabIndex={0}>Top rated first</li>
          </ul>
        </form>
        <div className="cities__places-list places__list tabs__content">
          <div className="cities__places-list places__list tabs__content">
            <Cards
              currentCity={currentCity}
              points={points}
              onListItemHover={handleListItemHover}
              className={MAIN_CARDS_CLASSNAME}
            />
          </div>
        </div>
      </section>
      <div className="cities__right-section">
        <Map
          currentCity={currentCity}
          points={points}
          selectedPoint={selectedPoint}
          className={MAIN_PAGE_MAP}
        />
      </div>
    </div>
  );
}

export default MainScreenCities;
