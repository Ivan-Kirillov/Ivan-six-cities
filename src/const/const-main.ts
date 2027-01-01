import type { TOffer } from '../types/types-mock';

export const CITY_CLASS_ACTIVE = 'tabs__item--active';

export const OPTION_CLASS_ACTIVE = 'places__option--active';

export const OPTIONS = ['Popular', 'Price: low to high', 'Price: high to low', 'Top rated first'];

export const options = [
  {
    label: 'Popular',
    sort: (offers: TOffer[]) => [...offers],
  },
  {
    label: 'Price: low to high',
    sort: (offers: TOffer[]) => [...offers].sort((offerA, offerB) => offerA.price - offerB.price)
  },
  {
    label: 'Price: high to low',
    sort: (offers: TOffer[]) => [...offers].sort((offerA, offerB) => offerB.price - offerA.price)
  },
  {
    label: 'Top rated first',
    sort: (offers: TOffer[]) => [...offers].sort((offerA, offerB) => offerB.rating - offerA.rating)
  }
];

export const DEFAULT_OPTION_NAME = OPTIONS[0];

export const MAIN_CARDS_CLASSNAME = 'cities';
