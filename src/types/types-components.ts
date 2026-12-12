export interface TMainProps {
  offersCount?: number;
}

export interface TOfferProps {
  isAuth: boolean;
}

export interface THasFavoritesOffers {
  hasFavoritesOffers?: boolean;
}

export interface AppProps extends TMainProps, TOfferProps, THasFavoritesOffers { }
