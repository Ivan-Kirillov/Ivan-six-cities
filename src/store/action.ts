import {createAction} from '@reduxjs/toolkit';
import type { TCity, TPoint } from '../types/types-mock';
import { TAuthorizationStatus } from '../types/types-state';

export const getPoints = createAction('main/getPoints');

export const getPoint = createAction<TPoint | undefined>('offer/getPoint');

export const getSelectedPoint = createAction<TPoint | undefined>('map/getSelectedPoint');

export const getReviews = createAction('offer/getReviews');

export const changeCity = createAction<{currentCity: TCity | undefined}>('main/changeCity');

export const changePointsOrder = createAction<TPoint[]>('main/changePointsOrder');

export const requireAuthorization = createAction<TAuthorizationStatus[keyof TAuthorizationStatus]>('offer/requireAuthorization');
