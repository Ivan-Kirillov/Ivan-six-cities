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

export type TCurrentCityName = {
  currentCityName: string;
}

// export type TCity = {
//   title: string;
//   lat: number;
//   lng: number;
//   zoom: number;
// };

// export type TPoint = {
//   title: string;
//   lat: number;
//   lng: number;
// };

// export type TPoints = TPoint[];

// export interface TPointsCity {
//   points: TPoints;
//   city: TCity;
// }

export type TCities = string[];

export type TLocation = {
latitude: number;
longitude: number;
zoom: number;
}

export type TCity = {
name: string;
location: TLocation;
}

export type TPoint = {
id: string;
title: string;
type: string;
price: number;
city: TCity;
location: TLocation;
isFavorite: boolean;
isPremium: boolean;
rating: number;
previewImage: string;
}

export type TPoints = TPoint[];

export interface TPointsContainer {
  points: TPoints;
}


export interface TReview {
  id: number;
  src: string;
  name: string;
  description: string;
  dateTime: string;
  date: string;
}

export interface TReviews {
  reviews: TReview[];
}

