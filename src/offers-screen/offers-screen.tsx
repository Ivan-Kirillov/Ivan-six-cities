import { Helmet } from 'react-helmet-async';
import classNames from 'classnames';
import { useAppSelector, useAppDispatch } from '../hooks';
import { getReviews } from '../store/action';
import { OFFERS_CARDS_CLASSNAME } from '../const/const';
import { MAX_NEAR_OFFERS, OFFERS_PAGE_MAP } from '../const/const-map';
import { getRating } from '../utils/utls';
import Header from '../header/header';
import OffersScreenForm from './offers-screen-form';
import Cards from '../cards/cards';
import OfferScreenReviewsList from './offer-screen-reviews-list';
import Map from '../map/map';
import { TOffer } from '../types/types-mock';

type TOffersProps = {
  isAuth: boolean;
}

function OffersScreen({ isAuth }: TOffersProps): JSX.Element {
  const dispatch = useAppDispatch();
  dispatch(getReviews());
  const reviews = useAppSelector((state) => state.reviews);

  const currentCity = useAppSelector((state) => state.currentCity);
  const offers = useAppSelector((state) => state.offers);
  const pickedOffer = useAppSelector((state) => state.pickedOffer) as TOffer;
  const currentOffers = offers.filter((offer)=>
    offer.city.name === pickedOffer?.city.name &&
    offer.id !== pickedOffer.id);
  // console.log(currentOffers);
  // console.log(offers);
  const myOffers = offers.map((offer) => {
    const choosedOffer = currentOffers.find((currentOffer) => currentOffer.id === offer.id);
    return choosedOffer ? choosedOffer : offer;
  });
  return (
    <div className="page">
      <Helmet>
        <title>Шесть городов. Предложения</title>
      </Helmet>
      {isAuth ? <Header /> : <Header isAuth={false} />}
      <main className="page__main page__main--offer">
        <section className="offer">
          <div className="offer__gallery-container container">
            <div className="offer__gallery">
              {pickedOffer?.images.map((image) => (
                <div key={image} className="offer__image-wrapper">
                  <img
                    className="offer__image"
                    src={image}
                    alt={image}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              {pickedOffer?.isPremium &&
                <div className="offer__mark">
                  <span>Premium</span>
                </div>}
              <div className="offer__name-wrapper">
                <h1 className="offer__name">
                  {pickedOffer.title}
                </h1>
                <button
                  id={pickedOffer.id}
                  className={classNames('offer__bookmark-button', 'button', pickedOffer.isFavorite && 'offer__bookmark-button--active')}
                  type="button"
                >
                  <svg className="offer__bookmark-icon" width={31} height={33}>
                    <use xlinkHref="#icon-bookmark" />
                  </svg>
                  <span className="visually-hidden">To bookmarks</span>
                </button>
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: `${getRating(pickedOffer.rating)}%` }} />
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">{pickedOffer.rating}</span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">{pickedOffer.type}</li>
                <li className="offer__feature offer__feature--bedrooms">
                  {pickedOffer.bedrooms} Bedrooms
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max {pickedOffer.maxAdults} adults
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">€{pickedOffer.price}</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {pickedOffer?.goods.map((value) => (
                    <li key={value} className="offer__inside-item">{value}</li>
                  ))}
                </ul>
              </div>
              <div className="offer__host">
                <h2 className="offer__host-title">Meet the host</h2>
                <div className="offer__host-user user">
                  <div className="offer__avatar-wrapper offer__avatar-wrapper--pro user__avatar-wrapper">
                    <img
                      className="offer__avatar user__avatar"
                      src={pickedOffer.host.avatarUrl}
                      width={74}
                      height={74}
                      alt={pickedOffer.host.name}
                    />
                  </div>
                  <span className="offer__user-name">{pickedOffer.host.name}</span>
                  <span className="offer__user-status">{pickedOffer.host.isPro && 'Pro'}</span>
                </div>
                <div className="offer__description">
                  <p className="offer__text">
                    {pickedOffer.description}
                  </p>
                </div>
              </div>
              <section className="offer__reviews reviews">
                <OfferScreenReviewsList reviews={reviews}/>
                {isAuth && <OffersScreenForm />}
              </section>
            </div>
          </div>
          <Map
            currentCity={currentCity}
            offers={offers}
            className={OFFERS_PAGE_MAP}
          />
        </section>
        <div className="container">
          <section className="near-places places">
            <h2 className="near-places__title">
              Other places in the neighbourhood
            </h2>
            <div className="near-places__list places__list">
              <Cards
                offers={myOffers}
                currentCity={currentCity}
                className={OFFERS_CARDS_CLASSNAME}
                maxOffers={MAX_NEAR_OFFERS}
                isOfferScreen
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default OffersScreen;
