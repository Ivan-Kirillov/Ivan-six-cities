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

export type Point = {
  title: string;
  lat: number;
  lng: number;
};

export type TPoints = Point[];

export type TPointsCity = {
  points: TPoints;
  city: TCity;
}

