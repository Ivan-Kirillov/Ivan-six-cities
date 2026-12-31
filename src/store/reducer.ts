import {createReducer} from '@reduxjs/toolkit';
import {changeCity, getPoints, getPoint, changePointsOrder, requireAuthorization} from './action';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import { POINTS } from '../mock/points';
import { AuthorizationStatus } from '../const/const-api';
import { TAuthorizationStatus } from '../types/types-state';
import type { TPoint, TCity } from '../types/types-mock';

const getCurrentCity = (points: TPoint[]) => points.find((point) => point.city.name === DEFAULT_CITY_NAME)?.city;
type TinitialState = {
  points: TPoint[];
  point: TPoint | null;
  currentCity: TCity | undefined;
  authorizationStatus: TAuthorizationStatus[keyof TAuthorizationStatus];
}

const initialState: TinitialState = {
  points: [],
  point: POINTS[0],
  currentCity: getCurrentCity(POINTS),
  authorizationStatus: AuthorizationStatus.Unknown
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(getPoints, (state) => {
      state.points = POINTS;
    })
    .addCase(getPoint, (state) => {
      state.point = POINTS[0];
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
