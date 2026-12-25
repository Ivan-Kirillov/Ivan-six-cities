import { Link } from 'react-router-dom';
import { MouseEvent } from 'react';
import type { TCity, TPointsContainer } from '../types/types-mock';
import { AppRoute } from '../const';

type TListProps = TPointsContainer & {
  onListItemHover: (listItemName: string) => void;
  className: string;
  maxOffers?: number;
  currentCity: TCity | undefined;
};

function Cards({ points, onListItemHover, className, maxOffers, currentCity }: TPointsContainer & TListProps): JSX.Element {
  const handleListItemHover = (event: MouseEvent<HTMLLIElement>) => {
    event.preventDefault();
    onListItemHover(event.currentTarget.id);
  };

  const currentPoints = points.filter((point) => point.city.name === currentCity?.name).map((point) => point);
  const maxOffersCount = maxOffers ? maxOffers : (currentPoints.length);

  return (
    <>
      {currentPoints.map((point, index) => (
        index < maxOffersCount && point !== undefined &&
        <article
          key={point.id}
          className={`${className}__card place-card`}
          onMouseEnter={handleListItemHover}
          id={point.id}
        >
          <div className="place-card__mark">
            <span>Premium</span>
          </div>
          <div className={`${className}__image-wrapper place-card__image-wrapper`}>
            <Link to={AppRoute.Offer}>
              <img
                className="place-card__image"
                src={point.previewImage}
                width={260}
                height={200}
                alt="Place image"
              />
            </Link>
          </div>
          <div className="place-card__info">
            <div className="place-card__price-wrapper">
              <div className="place-card__price">
                <b className="place-card__price-value">€{point?.price}</b>
                <span className="place-card__price-text">/&nbsp;night</span>
              </div>
              <button
                className="place-card__bookmark-button button"
                type="button"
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
                <span style={{ width: '100%' }} />
                <span className="visually-hidden">Rating</span>
              </div>
            </div>
            <h2 className="place-card__name">
              <Link to={AppRoute.Offer}>{point?.title}</Link>
            </h2>
            <p className="place-card__type">{point?.type}</p>
          </div>
        </article>
      )
      )}
    </>
  );
}

export default Cards;
