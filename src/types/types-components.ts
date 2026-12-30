export interface IOffersCount {
  offersCount?: number;
}

export interface IIsAuth {
  isAuth: boolean;
}

export interface IHasFavoritesOffers {
  hasFavoritesOffers?: boolean;
}

export interface AppPropsInterface extends IOffersCount, IIsAuth, IHasFavoritesOffers { }
