import classNames from 'classnames';
import { changeOffersOrder } from '../store/action';
import { useAppDispatch, useAppSelector } from '../hooks';
import { OPTION_CLASS_ACTIVE, options } from '../const/const-main';
import type { TOptionsProps } from '../types/types-components';

function MainScreenSortingOptions({currentOptionName, setCurrentOptionName}: TOptionsProps): JSX.Element {
  const offers = useAppSelector((state) => state.offers);
  const dispatch = useAppDispatch();
  return (
    <form className="places__sorting" action="#" method="get">
      <span className="places__sorting-caption">Sort by</span>
      <span className="places__sorting-type" tabIndex={0}>
        {currentOptionName}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select"></use>
        </svg>
      </span>
      <ul className="places__options places__options--custom places__options--opened">
        {options.map((currentOption) => (
          <li key={currentOption.label}
            className={classNames('places__option', (currentOption.label === currentOptionName) && OPTION_CLASS_ACTIVE)}
            tabIndex={0}
            onClick={() => {
              dispatch(changeOffersOrder(currentOption.sort(offers)));
              setCurrentOptionName(currentOption.label);
            }}
          >
            {currentOption.label}
          </li>
        )
        )}
      </ul>
    </form>
  );
}

export default MainScreenSortingOptions;
