export interface IOffersCount {
  offersCount?: number;
}

export interface IIsAuth {
  isAuth: boolean;
}

export interface AppPropsInterface extends IOffersCount, IIsAuth { }

export type TOptionsProps = {
  currentOptionName: string;
  setCurrentOptionName: (currentOptionName: string) => void;
}
