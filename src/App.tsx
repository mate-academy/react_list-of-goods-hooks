import React, { useState } from 'react';
import cn from 'classnames';
import 'bulma/css/bulma.css';
import './App.scss';

export const goodsFromServer = [
  'Dumplings',
  'Carrot',
  'Eggs',
  'Ice cream',
  'Apple',
  'Bread',
  'Fish',
  'Honey',
  'Jam',
  'Garlic',
];

enum SortType {
  NONE,
  ALPHABET,
  LENGTH,
}

type ReorderOptions = {
  sortType: SortType;
  reversed: boolean;
};

function getPreparedGoods(
  goods: string[],
  { sortType, reversed }: ReorderOptions,
) {
  const preparedGoods = [...goods];

  if (sortType === SortType.LENGTH) {
    preparedGoods.sort((goodA, goodB) => goodA.length - goodB.length);
  } else if (sortType === SortType.ALPHABET) {
    preparedGoods.sort((goodA, goodB) => goodA.localeCompare(goodB));
  }

  if (reversed) {
    preparedGoods.reverse();
  }

  return preparedGoods;
}

export const App: React.FC = () => {
  const [{ sortType, reversed }, setOrderOption] = useState<ReorderOptions>({
    sortType: SortType.NONE,
    reversed: false,
  });

  const visibleGoods = getPreparedGoods(goodsFromServer, {
    sortType,
    reversed,
  });

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={`${cn({ 'is-light': sortType !== SortType.ALPHABET })} button is-info`}
          onClick={() => {
            setOrderOption(prev => ({ ...prev, sortType: SortType.ALPHABET }));
          }}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={`${cn({
            'is-light': sortType !== SortType.LENGTH,
          })} button is-success`}
          onClick={() => {
            setOrderOption(prev => ({ ...prev, sortType: SortType.LENGTH }));
          }}
        >
          Sort by length
        </button>

        <button
          type="button"
          className={`${cn({ 'is-light': !reversed })} button is-warning`}
          onClick={() => {
            setOrderOption(prev => ({ ...prev, reversed: !prev.reversed }));
          }}
        >
          Reverse
        </button>

        {(sortType || reversed) && (
          <button
            type="button"
            className="button is-danger is-light"
            onClick={() => {
              setOrderOption({ sortType: SortType.NONE, reversed: false });
            }}
          >
            Reset
          </button>
        )}
      </div>

      <ul>
        {visibleGoods.map(good => (
          <li key={good} data-cy="Good">
            {good}
          </li>
        ))}
      </ul>
    </div>
  );
};
