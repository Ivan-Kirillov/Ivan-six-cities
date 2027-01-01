import { useState } from 'react';
import { Link } from 'react-router-dom';
import { changeCity, getHoverOffer } from '../store/action';
import { useAppSelector, useAppDispatch } from '../hooks';
import { CITIES } from '../mock/cities';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import { CITY_CLASS_ACTIVE, DEFAULT_OPTION_NAME } from '../const/const-main';
import type { TOffer } from '../types/types-mock';
import type { TOptionsProps } from '../types/types-components';

function MainScreenHeaders({setCurrentOptionName}: Pick<TOptionsProps, 'setCurrentOptionName'>): JSX.Element {
  const dispatch = useAppDispatch();
  const offers = useAppSelector((state) => state.offers);
  const [currentCityName, setCurrentCityName] = useState<string>(DEFAULT_CITY_NAME);
  return (
    <section className="locations container">
      <ul className="locations__list tabs__list">
        {CITIES.map((city: string) => {
          const getCurrentCity = (currentOffers: TOffer[]) => currentOffers.find((offer) => offer.city.name === city)?.city;
          return (
            <li key={city} className="locations__item">
              <Link
                className={`locations__item-link tabs__item ${(currentCityName === city) && CITY_CLASS_ACTIVE}`}
                to="#"
                onClick={() => {
                  const currentCity = getCurrentCity(offers);
                  dispatch(changeCity({ currentCity }));
                  dispatch(getHoverOffer(undefined));
                  setCurrentCityName(city);
                  setCurrentOptionName(DEFAULT_OPTION_NAME);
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
