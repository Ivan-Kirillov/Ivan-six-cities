import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../hooks';
import { CITIES } from '../mock/cities';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import { CITY_CLASS_ACTIVE } from '../const';
import { TCity } from '../types/types-mock';

type TMainScreenHeaders = {
  setCurrentCity: (param: TCity | undefined) => void;
}

function MainScreenHeaders({setCurrentCity} : TMainScreenHeaders): JSX.Element {
  const points = useAppSelector((state) => state.points);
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
