import React from 'react';
import cn from 'classnames';

import { SortType } from '../../enums/SortType';

type Props = {
  setSortType: (sortType: SortType) => void;
  setReverse: (reverse?: boolean) => void;
  sortType: SortType;
  reverse: boolean;
};

const Actions: React.FC<Props> = ({
  setSortType,
  sortType,
  setReverse,
  reverse,
}) => {
  const handleSort = (typeSort: SortType) => {
    setSortType(typeSort);
  };

  const handleReset = () => {
    setSortType(SortType.Default);
    setReverse(false);
  };

  const isShowResetButton =
    sortType === SortType.Alphabetical ||
    sortType === SortType.ByLength ||
    reverse;

  return (
    <div className="buttons">
      <button
        type="button"
        className={cn('button is-info', {
          'is-light': sortType !== SortType.Alphabetical,
        })}
        onClick={() => handleSort(SortType.Alphabetical)}
      >
        Sort alphabetically
      </button>

      <button
        type="button"
        className={cn('button is-success', {
          'is-light': sortType !== SortType.ByLength,
        })}
        onClick={() => handleSort(SortType.ByLength)}
      >
        Sort by length
      </button>

      <button
        type="button"
        className={cn('button is-warning', { 'is-light': !reverse })}
        onClick={() => setReverse()}
      >
        Reverse
      </button>

      {isShowResetButton && (
        <button
          type="button"
          className="button is-danger"
          onClick={() => handleReset()}
        >
          Reset
        </button>
      )}
    </div>
  );
};

export { Actions };
