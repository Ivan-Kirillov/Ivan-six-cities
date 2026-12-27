import { useState } from 'react';
import { useAppDispatch } from '../hooks';
import { changePointsOrder } from '../store/action';
import { OPTION_CLASS_ACTIVE, option, DEFAULT_OPTION_NAME } from '../const';
import { sortHightToLow } from '../utils/utils';

function MainScreenSortingOptions(): JSX.Element {
  const dispatch = useAppDispatch();
  const [currentOptionName, setCurrentOptionName] = useState<string>(DEFAULT_OPTION_NAME);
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
        {option.map((currentOption: string) => (
          <li key={1}
            className={`places__option ${(currentOption === currentOptionName) && OPTION_CLASS_ACTIVE}`}
            tabIndex={0}
            onClick={() => {
              dispatch(changePointsOrder({sortHightToLow}));
              setCurrentOptionName(currentOption);
            }}
          >
            {currentOption}
          </li>
        ))}
      </ul>
    </form>
  );
}

export default MainScreenSortingOptions;
