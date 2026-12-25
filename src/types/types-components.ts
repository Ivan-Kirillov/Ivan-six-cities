export interface OffersCountInterface {
  offersCount?: number;
}

export interface IsAuthInterface {
  isAuth: boolean;
}

export interface HasFavoritesOffersInterface {
  hasFavoritesOffers?: boolean;
}

export interface AppPropsInterface extends OffersCountInterface, IsAuthInterface, HasFavoritesOffersInterface { }
