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
