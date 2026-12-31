import { getDateMonthYear, getRating } from '../utils/utls';
import { useAppDispatch, useAppSelector } from '../hooks';
import { getReviews } from '../store/action';

function OfferScreenReviewsList(): JSX.Element {
  const dispatch = useAppDispatch();
  dispatch(getReviews());
  const reviews = useAppSelector((state) => state.reviews);
  return (
    <ul className="reviews__list">
      <h2 className="reviews__title">
        Reviews · <span className="reviews__amount">{reviews.length}</span>
      </h2>
      {reviews.map((review) => (
        <li key={review.id} className="reviews__item">
          <div className="reviews__user user">
            <div className="reviews__avatar-wrapper user__avatar-wrapper">
              <img
                className="reviews__avatar user__avatar"
                src={review.user.avatarUrl}
                width={54}
                height={54}
                alt="Reviews avatar"
              />
            </div>
            <span className="reviews__user-name">{review.user.name}</span>
          </div>
          <div className="reviews__info">
            <div className="reviews__rating rating">
              <div className="reviews__stars rating__stars">
                <span style={{ width: `${getRating(review.rating)}%` }} />
                <span className="visually-hidden">Rating</span>
              </div>
            </div>
            <p className="reviews__text">
              {review.comment}
            </p>
            <time className="reviews__time" dateTime={review.date}>
              {getDateMonthYear(review.date)}
            </time>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default OfferScreenReviewsList;
