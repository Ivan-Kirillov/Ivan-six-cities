export enum AppRoute {
  Login = '/login',
  Offer = '/offer:id',
  Favorites = '/favorites',
  Root = '/',
}

export enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN',
}

export const rating = [{
  starsCount: 5,
  starsDescriprion: 'perfect'
},
{
  starsCount: 4,
  starsDescriprion: 'good'
},
{
  starsCount: 3,
  starsDescriprion: 'not bad'
},
{
  starsCount: 2,
  starsDescriprion: 'badly'
},
{
  starsCount: 1,
  starsDescriprion: 'terribly'
}];

export const URL_MARKER_DEFAULT =
  'https://assets.htmlacademy.ru/content/intensive/javascript-1/demo/interactive-map/pin.svg';

export const URL_MARKER_CURRENT =
  'https://assets.htmlacademy.ru/content/intensive/javascript-1/demo/interactive-map/main-pin.svg';

export const MAIN_PAGE_MAP = 'cities__map map';

export const OFFERS_PAGE_MAP = 'offer__map map';

export const TILE_LAYER_URL_PATTERN = 'https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5ph1_1_72d2f47fb728cf39fd047ffc';

export const TILE_LAYER_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

export const MAX_NEAR_OFFERS = 3;

export const MAIN_CARDS_CLASSNAME = 'cities';

export const OFFERS_CARDS_CLASSNAME = 'near-places';

export const CITY_CLASS_ACTIVE = 'tabs__item--active';


