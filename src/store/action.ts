import {createAction} from '@reduxjs/toolkit';
import { TCity, TPoint } from '../types/types-mock';
// import { sortHightToLow } from '../utils/utils';

export const getPoints = createAction('main/getPoints');
export const changeCity = createAction<{currentCity: TCity | undefined}>('main/changeCity');
export const changePointsOrder = createAction<{sortHightToLow: (points: TPoint[]) => TPoint[] }>('main/changePointsOrder');

