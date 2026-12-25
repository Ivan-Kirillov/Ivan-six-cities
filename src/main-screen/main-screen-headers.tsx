import { Link } from 'react-router-dom';
import { CITY_CLASS_ACTIVE } from '../const';
import { CITIES } from '../mock/cities';
import { TPointsContainer } from '../types/types-mock';
import { TCity } from '../types/types-mock';
import { useState } from 'react';
import { DEFAULT_CITY_NAME } from '../mock/cities';

type TMainScreenHeaders = {
  setCurrentCity: (param: TCity | undefined) => void;
}

function MainScreenHeaders({setCurrentCity, points} : TMainScreenHeaders & TPointsContainer): JSX.Element {
  const [currentCityName, setCurrentCityName] = useState<string>(DEFAULT_CITY_NAME);
  return (
    <section className="locations container">
      <ul className="locations__list tabs__list">
        {CITIES.map((city: string) => (
          <li key={city} className="locations__item">
            <Link
              className={`locations__item-link tabs__item ${(currentCityName === city) && CITY_CLASS_ACTIVE}`}
              to="#"
              onClick={() => {
                const currentCity = points.find((point) => point.city.name === city)?.city;
                setCurrentCity(currentCity);
                setCurrentCityName(city);
              }}
            >
              <span>{city}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MainScreenHeaders;
