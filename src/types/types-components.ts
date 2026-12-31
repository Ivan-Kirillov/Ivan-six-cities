export interface IOffersCount {
  offersCount?: number;
}

export interface IIsAuth {
  isAuth: boolean;
}

export interface AppPropsInterface extends IOffersCount, IIsAuth { }
