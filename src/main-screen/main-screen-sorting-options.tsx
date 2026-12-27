import { useState } from 'react';
import { changePointsOrder } from '../store/action';
import { useAppDispatch, useAppSelector } from '../hooks';
import { OPTION_CLASS_ACTIVE, options, DEFAULT_OPTION_NAME} from '../const/const-main';

function MainScreenSortingOptions(): JSX.Element {
  const points = useAppSelector((state) => state.points);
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
        {options.map((currentOption) => {
          const newPoints = currentOption.sort(points);
          return (
            <li key={currentOption.label}
              className={`places__option ${(currentOption.label === currentOptionName) && OPTION_CLASS_ACTIVE}`}
              tabIndex={0}
              onClick={() => {
                dispatch(changePointsOrder({newPoints}));
                setCurrentOptionName(currentOption.label);
              }}
            >
              {currentOption.label}
            </li>
          );
        })}
      </ul>
    </form>
  );
}

export default MainScreenSortingOptions;
