export type TDataCard = {
  src: string;
  price: number;
  description: string;
  type: string;
  id: number;
}

export interface TDataCards {
  dataCards: TDataCard[];
}

export type TCity = {
  title: string;
  lat: number;
  lng: number;
  zoom: number;
};

export type TPoint = {
  title: string;
  lat: number;
  lng: number;
};

export type TPoints = TPoint[];

export interface TPointsCity {
  points: TPoints;
  city: TCity;
}

export type TReview = {
  id: number;
  src: string;
  name: string;
  description: string;
  dateTime: string;
  date: string;
}

export type TReviews = {
  reviews: TReview[];
}

