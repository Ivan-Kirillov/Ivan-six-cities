import { createAction } from '@reduxjs/toolkit';
import type { TCity, TOffer } from '../types/types-mock';
import { TAuthorizationStatus } from '../types/types-state';

export const getOffers = createAction('main/getOffers');

export const updateOffers = createAction<TOffer[]>('cards/updateOffers');

export const getPickedOffer = createAction<TOffer | undefined>('offer/getOffer');

export const getHoverOffer = createAction<TOffer | undefined>('map/getHoverOffer');

export const getReviews = createAction('offer/getReviews');

export const changeCity = createAction<{ currentCity: TCity | undefined }>('main/changeCity');

export const changeOffersOrder = createAction<TOffer[]>('main/changeOffersOrder');

export const requireAuthorization = createAction<TAuthorizationStatus[keyof TAuthorizationStatus]>('offer/requireAuthorization');
