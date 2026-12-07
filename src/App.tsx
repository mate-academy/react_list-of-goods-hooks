import 'bulma/css/bulma.css';
import cn from 'classnames';
import React, { useState } from 'react';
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
  Length = 'length',
  Alphabet = 'alphabet',
  Default = '',
}

interface FilterParams {
  sortType: SortType | undefined;
  sortDescending: boolean;
}

function getFilteredGoods(
  goods: string[],
  { sortType, sortDescending }: FilterParams,
) {
  const result = [...goods];

  if (sortType) {
    result.sort((good1, good2) => {
      switch (sortType) {
        case SortType.Alphabet:
          return good1.localeCompare(good2);

        case SortType.Length:
          return good1.length - good2.length;

        default:
          return 0;
      }
    });
  }

  return sortDescending ? result.reverse() : result;
}

export const App: React.FC = () => {
  const [sortType, setSortType] = useState<SortType | undefined>();
  const [sortDescending, setDescending] = useState(false);

  const goods = getFilteredGoods(goodsFromServer, { sortType, sortDescending });
  const isChanged = goods.every(
    (good, index) => good === goodsFromServer[index],
  );

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={cn('button', 'is-info', {
            'is-light': sortType !== SortType.Alphabet,
          })}
          onClick={() => {
            setSortType(SortType.Alphabet);
          }}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={cn('button', 'is-success', {
            'is-light': sortType !== SortType.Length,
          })}
          onClick={() => {
            setSortType(SortType.Length);
          }}
        >
          Sort by length
        </button>

        <button
          type="button"
          className={cn('button', 'is-warning', {
            'is-light': !sortDescending,
          })}
          onClick={() => {
            setDescending(!sortDescending);
          }}
        >
          Reverse
        </button>

        {!isChanged && (
          <button
            type="button"
            className={cn('button', 'is-danger', 'is-light')}
            onClick={() => {
              setSortType(SortType.Default);
              setDescending(false);
            }}
          >
            Reset
          </button>
        )}
      </div>

      <ul>
        {goods.map((good, index) => (
          <li data-cy="Good" key={index}>
            {good}
          </li>
        ))}
      </ul>
    </div>
  );
};
