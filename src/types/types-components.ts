export interface TOffersCount {
  offersCount?: number;
}

export interface TIsAuth {
  isAuth: boolean;
}

export interface THasFavoritesOffers {
  hasFavoritesOffers?: boolean;
}

export interface TAppProps extends TOffersCount, TIsAuth, THasFavoritesOffers { }
