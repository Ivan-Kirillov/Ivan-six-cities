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
}] as const;


export const OFFERS_CARDS_CLASSNAME = 'near-places';

