import {createReducer} from '@reduxjs/toolkit';
import {changeCity, getPoints, changePointsOrder} from './action';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import { POINTS } from '../mock/points';
import { TPoint, TCity } from '../types/types-mock';
import { getCurrentCity } from '../utils/utils';

// const getCurrentCity = (points: TPoint[]) => points.find((point) => point.city.name === DEFAULT_CITY_NAME)?.city;
type TinitialState = {
  points: TPoint[];
  currentCity: TCity | undefined;
}

const initialState: TinitialState = {
  points: [],
  currentCity: getCurrentCity<TPoint, TCity>(POINTS, DEFAULT_CITY_NAME),
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(getPoints, (state) => {
      state.points = POINTS;
    })
    .addCase(changePointsOrder, (state, action) => {
      state.points = action.payload.sortHightToLow(POINTS);
    })
    .addCase(changeCity, (state, action) => {
      state.currentCity = action.payload.currentCity;
    });
});

export {reducer};
