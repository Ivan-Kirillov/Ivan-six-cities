import {createReducer} from '@reduxjs/toolkit';
import {changeCity, getPoints, getPoint, getSelectedPoint, getReviews, changePointsOrder, requireAuthorization} from './action';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import { POINTS } from '../mock/points';
import { REVIEWS } from '../mock/reviews';
import { AuthorizationStatus } from '../const/const-api';
import { TAuthorizationStatus } from '../types/types-state';
import type { TPoint, TCity, IReview } from '../types/types-mock';

const getCurrentCity = (points: TPoint[]) => points.find((point) => point.city.name === DEFAULT_CITY_NAME)?.city;
type TinitialState = {
  points: TPoint[];
  point: TPoint;
  selectedPoint: TPoint | undefined;
  currentCity: TCity | undefined;
  authorizationStatus: TAuthorizationStatus[keyof TAuthorizationStatus];
  reviews: IReview[];
}

const initialState: TinitialState = {
  points: [],
  point: POINTS[0],
  selectedPoint: undefined,
  currentCity: getCurrentCity(POINTS),
  authorizationStatus: AuthorizationStatus.Unknown,
  reviews: [],
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(getPoints, (state) => {
      state.points = POINTS;
    })
    .addCase(getPoint, (state, action) => {
      state.point = action.payload || POINTS[15];
    })
    .addCase(getSelectedPoint, (state, action) => {
      state.selectedPoint = action.payload;
    })
    .addCase(getReviews, (state) => {
      state.reviews = REVIEWS;
    })
    .addCase(changePointsOrder, (state, action) => {
      state.points = action.payload;
    })
    .addCase(changeCity, (state, action) => {
      state.currentCity = action.payload.currentCity;
    })
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    });
});

export {reducer};
