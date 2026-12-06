export interface MainProps {
  offersCount?: number;
}

export interface OfferProps {
  isLogged: boolean;
}

export interface HasFavoritesOffers {
  hasFavoritesOffers?: boolean;
}

export interface AppProps extends MainProps, OfferProps, HasFavoritesOffers{}
