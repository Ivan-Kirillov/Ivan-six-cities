import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useAppSelector } from '../hooks';
import { SrcImage, offerInsideDescriptions } from '../mock/offers';
import { OFFERS_CARDS_CLASSNAME} from '../const/const';
import { MAX_NEAR_OFFERS } from '../const/const-map';
import { OFFERS_PAGE_MAP } from '../const/const-map';
import Header from '../header/header';
import OffersScreenForm from './offers-screen-form';
import Cards from '../cards/cards';
import OfferScreenReviewsList from './offer-screen-reviews-list';
import Map from '../map/map';
import type { IsAuthInterface } from '../types/types-components';
import type { TPoint } from '../types/types-mock';
import type { TReviews } from '../types/types-mock';

type TOffersProps = IsAuthInterface & TReviews

function OffersScreen({ isAuth, reviews }: TOffersProps): JSX.Element {
  const currentCity = useAppSelector((state) => state.currentCity);
  const points = useAppSelector((state) => state.points);

  const [selectedPoint, setSelectedPoint] = useState<TPoint | undefined>(
    undefined
  );

  const handleListItemHover = (pointId: string) => {
    const currentPoint = points.find((point) => point.id === pointId);
    setSelectedPoint(currentPoint);
  };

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
              {Object.entries(SrcImage).map(([key, value]) => (
                <div key={key} className="offer__image-wrapper">
                  <img
                    className="offer__image"
                    src={value}
                    alt={key}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="offer__container container">
            <div className="offer__wrapper">
              <div className="offer__mark">
                <span>Premium</span>
              </div>
              <div className="offer__name-wrapper">
                <h1 className="offer__name">
                  Beautiful &amp; luxurious studio at great location
                </h1>
                <button className="offer__bookmark-button button" type="button">
                  <svg className="offer__bookmark-icon" width={31} height={33}>
                    <use xlinkHref="#icon-bookmark" />
                  </svg>
                  <span className="visually-hidden">To bookmarks</span>
                </button>
              </div>
              <div className="offer__rating rating">
                <div className="offer__stars rating__stars">
                  <span style={{ width: '80%' }} />
                  <span className="visually-hidden">Rating</span>
                </div>
                <span className="offer__rating-value rating__value">4.8</span>
              </div>
              <ul className="offer__features">
                <li className="offer__feature offer__feature--entire">Apartment</li>
                <li className="offer__feature offer__feature--bedrooms">
                  3 Bedrooms
                </li>
                <li className="offer__feature offer__feature--adults">
                  Max 4 adults
                </li>
              </ul>
              <div className="offer__price">
                <b className="offer__price-value">€120</b>
                <span className="offer__price-text">&nbsp;night</span>
              </div>
              <div className="offer__inside">
                <h2 className="offer__inside-title">What&apos;s inside</h2>
                <ul className="offer__inside-list">
                  {offerInsideDescriptions.map((value) => (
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
                      src="img/avatar-angelina.jpg"
                      width={74}
                      height={74}
                      alt="Host avatar"
                    />
                  </div>
                  <span className="offer__user-name">Angelina</span>
                  <span className="offer__user-status">Pro</span>
                </div>
                <div className="offer__description">
                  <p className="offer__text">
                    A quiet cozy and picturesque that hides behind a a river by the
                    unique lightness of Amsterdam. The building is green and from
                    18th century.
                  </p>
                  <p className="offer__text">
                    An independent House, strategically located between Rembrand
                    Square and National Opera, but where the bustle of the city
                    comes to rest in this alley flowery and colorful.
                  </p>
                </div>
              </div>
              <section className="offer__reviews reviews">
                <OfferScreenReviewsList reviews={reviews} />
                {isAuth && <OffersScreenForm />}
              </section>
            </div>
          </div>
          <Map
            currentCity={currentCity}
            points={points}
            selectedPoint={selectedPoint}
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
                currentCity={currentCity}
                points={points}
                onListItemHover={handleListItemHover}
                className={OFFERS_CARDS_CLASSNAME}
                maxOffers={MAX_NEAR_OFFERS}
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default OffersScreen;
