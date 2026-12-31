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
  description: string;
  bedrooms: number;
  goods: string[];
  host: {
  name: string;
  avatarUrl: string;
  isPro: boolean;
  };
  images: string[];
  maxAdults: number;
}

export interface IPointsContainer {
  points: TPoint[];
}

export interface IReview {
  id: number;
  src: string;
  name: string;
  description: string;
  dateTime: string;
  date: string;
}

export interface IReviews {
  reviews: IReview[];
}

