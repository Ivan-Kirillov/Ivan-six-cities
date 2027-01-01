import { useState } from 'react';
import { Link } from 'react-router-dom';
import { changeCity, getSelectedPoint } from '../store/action';
import { useAppSelector, useAppDispatch } from '../hooks';
import { CITIES } from '../mock/cities';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import { CITY_CLASS_ACTIVE } from '../const/const-main';
import type { TPoint } from '../types/types-mock';

function MainScreenHeaders(): JSX.Element {
  const dispatch = useAppDispatch();
  const points = useAppSelector((state) => state.points);
  const [currentCityName, setCurrentCityName] = useState<string>(DEFAULT_CITY_NAME);
  return (
    <section className="locations container">
      <ul className="locations__list tabs__list">
        {CITIES.map((city: string) => {
          const getCurrentCity = (currentPoints: TPoint[]) => currentPoints.find((point) => point.city.name === city)?.city;
          return (
            <li key={city} className="locations__item">
              <Link
                className={`locations__item-link tabs__item ${(currentCityName === city) && CITY_CLASS_ACTIVE}`}
                to="#"
                onClick={() => {
                  const currentCity = getCurrentCity(points);
                  dispatch(changeCity({ currentCity }));
                  dispatch(getSelectedPoint(undefined));
                  setCurrentCityName(city);
                }}
              >
                <span>{city}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default MainScreenHeaders;
