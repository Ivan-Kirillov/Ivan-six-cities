import {createReducer} from '@reduxjs/toolkit';
import {changeCity, getPoints} from './action';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import { POINTS } from '../mock/points';
import { TPoint } from '../types/types-mock';

const getCurrentCity = (points: TPoint[]) => points.find((point) => point.city.name === DEFAULT_CITY_NAME)?.city;

const initialState = {
  points: POINTS,
  currentCity: getCurrentCity(POINTS),
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(getPoints, (state) => {
      state.points = POINTS;
    })
    .addCase(changeCity, (state, action) => {
      state.currentCity = action.payload.currentCity;
    });
});

export {reducer};
