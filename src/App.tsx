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

enum SorType {
  Length = 'length',
  Alphabet = 'alphabet',
  Default = '',
}

interface FilterParams {
  sortType: SorType | undefined;
  sortDescending: boolean;
}

function goodsResult(
  goods: string[],
  { sortType, sortDescending }: FilterParams,
) {
  const result = [...goods];

  if (sortType) {
    result.sort((good1, good2) => {
      switch (sortType) {
        case SorType.Alphabet:
          return good1.localeCompare(good2);

        case SorType.Length:
          return good1.length - good2.length;

        default:
          return 0;
      }
    });
  }

  return sortDescending ? result.reverse() : result;
}

export const App: React.FC = () => {
  const [sortType, setSortType] = useState<SorType | undefined>();
  const [sortDescending, setDescending] = useState(false);

  const goods = goodsResult(goodsFromServer, { sortType, sortDescending });
  const isChanged = goods.every(
    (good, index) => good === goodsFromServer[index],
  );

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={cn('button', 'is-info', {
            'is-light': sortType !== 'alphabet',
          })}
          onClick={() => {
            setSortType(SorType.Alphabet);
          }}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={cn('button', 'is-success', {
            'is-light': sortType !== 'length',
          })}
          onClick={() => {
            setSortType(SorType.Length);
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
              setSortType(SorType.Default);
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
