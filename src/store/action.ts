import {createAction} from '@reduxjs/toolkit';
import { TCity, TPoint } from '../types/types-mock';

export const getPoints = createAction('main/getPoints');
export const changeCity = createAction<{currentCity: TCity | undefined}>('main/changeCity');
export const changePointsOrder = createAction<{newPoints: TPoint[] }>('main/changePointsOrder');

