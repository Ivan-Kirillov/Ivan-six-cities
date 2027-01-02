import { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import { AppRoute, CARD_BUTTON_ACTIVE } from '../const/const';
import { useAppDispatch, useAppSelector } from '../hooks';
import { getHoverOffer, getPickedOffer, updateOffers } from '../store/action';
import { getRating } from '../utils/utls';
import type { TCity, IOffersContainer, TOffer } from '../types/types-mock';

type TCardsProps = {
  className: string;
  currentCity: TCity | undefined;
  maxOffers?: number;
  isOfferScreen?: boolean;
};

function Cards({ offers, className, maxOffers, currentCity, isOfferScreen = false }: TCardsProps & IOffersContainer): JSX.Element {
  const dispatch = useAppDispatch();
  const pickedOffer = useAppSelector((state) => state.pickedOffer) as TOffer;

  const onListItemHover = (offerId: string) => {
    const currentOffer = offers.find((offer) => offer.id === offerId);
    dispatch(getHoverOffer(currentOffer));
  };

  const handleListItemHover = (event: MouseEvent<HTMLLIElement>) => {
    event.preventDefault();
    onListItemHover(event.currentTarget.id);
  };

  const onListItemClick = (offerId: string) => {
    const currentOffer = offers.find((offer) => offer.id === offerId);
    dispatch(getPickedOffer(currentOffer));
  };

  const handleListItemCLick = (event: MouseEvent<HTMLLIElement>) => {
    event.preventDefault();
    onListItemClick(event.currentTarget.id);
  };

  const onButtonClick = (offerId: string) => {
    const currentOffer = {...offers.find((offer) => offer.id === offerId)} as TOffer;
    const currentOfferIndex = offers.findIndex((offer) => offer.id === offerId);
    if (currentOffer) {
      currentOffer.isFavorite = !currentOffer.isFavorite;
      const newOffers = [...offers];
      newOffers[currentOfferIndex] = {...currentOffer};
      const isLosePickedOffer = newOffers.some((newOffer: TOffer) => newOffer.id !== pickedOffer.id);
      if (isLosePickedOffer && isOfferScreen) {
        newOffers.push(pickedOffer);
      }
      dispatch(updateOffers(newOffers));
    }
  };

  const handleButtonCLick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    onButtonClick(event.currentTarget.id);
  };

  const currentOffers = offers.filter((offer) => offer.city.name === currentCity?.name).map((offer) => offer);
  const maxOffersCount = maxOffers ? maxOffers : (currentOffers.length);

  return (
    <>
      {currentOffers.map((offer, index) => (
        index < maxOffersCount && offer !== undefined &&
        <article
          key={offer.id}
          className={`${className}__card place-card`}
          onMouseEnter={handleListItemHover}
          onClick={handleListItemCLick}
          id={offer.id}
        >
          {offer.isPremium &&
          <div className="place-card__mark">
            <span>Premium</span>
          </div> }
          <div className={`${className}__image-wrapper place-card__image-wrapper`}>
            <Link to={AppRoute.Offer}>
              <img
                className="place-card__image"
                src={offer.previewImage}
                width={260}
                height={200}
                alt={offer.title}
              />
            </Link>
          </div>
          <div className="place-card__info">
            <div className="place-card__price-wrapper">
              <div className="place-card__price">
                <b className="place-card__price-value">€{offer?.price}</b>
                <span className="place-card__price-text">/&nbsp;night</span>
              </div>
              <button
                id={offer.id}
                className={classNames('place-card__bookmark-button', 'button', (offer.isFavorite && CARD_BUTTON_ACTIVE))}
                type="button"
                onClick={handleButtonCLick}
              >
                <svg
                  className="place-card__bookmark-icon"
                  width={18}
                  height={19}
                >
                  <use xlinkHref="#icon-bookmark" />
                </svg>
                <span className="visually-hidden">To bookmarks</span>
              </button>
            </div>
            <div className="place-card__rating rating">
              <div className="place-card__stars rating__stars">
                <span style={{ width: `${getRating(offer.rating)}%` }} />
                <span className="visually-hidden">Rating</span>
              </div>
            </div>
            <h2 className="place-card__name">
              <Link to={AppRoute.Offer}>{offer?.title}</Link>
            </h2>
            <p className="place-card__type">{offer?.type}</p>
          </div>
        </article>
      )
      )}
    </>
  );
}

export default Cards;
