import { Fragment, ReactEventHandler, useState } from 'react';
import { rating } from '../const/const';

type TChangeHandler = ReactEventHandler<HTMLInputElement | HTMLTextAreaElement>;

function OffersScreenForm(): JSX.Element {
  const [review, setReview] = useState({ rating: 0, review: '' });

  const handleChange: TChangeHandler = (event) => {
    const { name, value } = event.currentTarget;
    setReview({ ...review, [name]: value });
  };

  return (
    <form className="reviews__form form" action="#" method="post">
      <label className="reviews__label form__label" htmlFor="review">
        Your review
      </label>
      <div className="reviews__rating-form form__rating">
        {rating.map(({ starsCount, starsDescriprion }) => (
          <Fragment key={starsCount}>
            <input
              className="form__rating-input visually-hidden"
              name="rating"
              defaultValue={starsCount}
              id={`${starsCount}-stars`}
              type="radio"
              onChange={handleChange}
            />
            <label
              htmlFor={`${starsCount}-stars`}
              className="reviews__rating-label form__rating-label"
              title={starsDescriprion}
            >
              <svg className="form__star-image" width={37} height={33}>
                <use xlinkHref="#icon-star" />
              </svg>
            </label>
          </Fragment>
        )
        )}
      </div>
      <textarea
        className="reviews__textarea form__textarea"
        id="review"
        name="review"
        onChange={handleChange}
        placeholder="Tell how was your stay, what you like and what can be improved"
        defaultValue={''}
      />
      <div className="reviews__button-wrapper">
        <p className="reviews__help">
          To submit review please make sure to set{' '}
          <span className="reviews__star">rating</span> and describe
          your stay with at least{' '}
          <b className="reviews__text-amount">50 characters</b>.
        </p>
        <button
          className="reviews__submit form__submit button"
          type="submit"
          disabled={review.review.length < 50 || review.rating === 0}
        >
          Submit
        </button>
      </div>
    </form>
  );
}

export default OffersScreenForm;
