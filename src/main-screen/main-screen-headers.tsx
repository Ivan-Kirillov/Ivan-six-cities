import { Link } from 'react-router-dom';
import { CITY_CLASS_ACTIVE } from '../const';
import { CITIES } from '../mock/cities';
import { TCurrentCityName, TPointsContainer } from '../types/types-mock';
import { TCity } from '../types/types-mock';

type TMainScreenHeaders = {
  setCurrentCity: (param: TCity) => void;
  setCurrentCityName: (param: string) => void;
}

const myDefaultCity: TCity = {
  'name': 'Amsterdam',
  'location': {
    'latitude': 52.35514938496378,
    'longitude': 4.673877537499948,
    'zoom': 8
  }
};

function MainScreenHeaders({currentCityName, setCurrentCityName, setCurrentCity, points} : TCurrentCityName & TMainScreenHeaders & TPointsContainer): JSX.Element {
  return (
    <section className="locations container">
      <ul className="locations__list tabs__list">
        {CITIES.map((city: string) => (
          <li key={city} className="locations__item">
            <Link
              className={`locations__item-link tabs__item ${(currentCityName === city) && CITY_CLASS_ACTIVE}`}
              to="#"
              onClick={() => {
                setCurrentCityName(city);
                const currentCity = points.find((point) => point.city.name === currentCityName)?.city;
                setCurrentCity(currentCity || myDefaultCity);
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
