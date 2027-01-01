import { createReducer } from '@reduxjs/toolkit';
import { changeCity, getOffers, updateOffers, getPickedOffer, getHoverOffer, getReviews, changeOffersOrder, requireAuthorization } from './action';
import { DEFAULT_CITY_NAME } from '../mock/cities';
import { OFFERS } from '../mock/offers';
import { REVIEWS } from '../mock/reviews';
import { AuthorizationStatus } from '../const/const-api';
import { TAuthorizationStatus } from '../types/types-state';
import type { TOffer, TCity, IReview } from '../types/types-mock';

const getCurrentCity = (offers: TOffer[]) => offers.find((offer) => offer.city.name === DEFAULT_CITY_NAME)?.city;
const currentOffer: TOffer | undefined = OFFERS.find((offer) => offer.city.name === DEFAULT_CITY_NAME);
type TinitialState = {
  offers: TOffer[];
  pickedOffer: TOffer | undefined;
  hoverOffer: TOffer | undefined;
  currentCity: TCity | undefined;
  authorizationStatus: TAuthorizationStatus[keyof TAuthorizationStatus];
  reviews: IReview[];
}

const initialState: TinitialState = {
  offers: [],
  pickedOffer: currentOffer,
  hoverOffer: undefined,
  currentCity: getCurrentCity(OFFERS),
  authorizationStatus: AuthorizationStatus.Unknown,
  reviews: [],
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(getOffers, (state) => {
      state.offers = OFFERS;
    })
    .addCase(updateOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(getPickedOffer, (state, action) => {
      state.pickedOffer = action.payload || currentOffer;
    })
    .addCase(getHoverOffer, (state, action) => {
      state.hoverOffer = action.payload;
    })
    .addCase(getReviews, (state) => {
      state.reviews = REVIEWS;
    })
    .addCase(changeOffersOrder, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(changeCity, (state, action) => {
      state.currentCity = action.payload.currentCity;
    })
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    });
});

export { reducer };
