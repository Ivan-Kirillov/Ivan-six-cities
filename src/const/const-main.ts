import type { TPoint } from '../types/types-mock';

export const CITY_CLASS_ACTIVE = 'tabs__item--active';

export const OPTION_CLASS_ACTIVE = 'places__option--active';

export const OPTIONS = ['Popular', 'Price: low to high', 'Price: high to low', 'Top rated first'];

export const options = [
  {
    label: 'Popular',
    sort: (points: TPoint[]) => [...points],
  },
  {
    label: 'Price: low to high',
    sort: (points: TPoint[]) => [...points].sort((pointA, pointB) => pointA.price - pointB.price)
  },
  {
    label: 'Price: high to low',
    sort: (points: TPoint[]) => [...points].sort((pointA, pointB) => pointB.price - pointA.price)
  },
  {
    label: 'Top rated first',
    sort: (points: TPoint[]) => [...points].sort((pointA, pointB) => pointB.rating - pointA.rating)
  }
];

export const DEFAULT_OPTION_NAME = OPTIONS[0];

export const MAIN_CARDS_CLASSNAME = 'cities';
