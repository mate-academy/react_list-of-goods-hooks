import React, { useState } from 'react';
import 'bulma/css/bulma.css';
import './App.scss';
import classNames from 'classnames';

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
  Default = '',
  Alphabet = 'alphabet',
  Length = 'length',
}

export const App: React.FC = () => {
  const [goods, setGoods] = useState<SortType>(SortType.Default);
  const [goodsReverse, setGoodsReverse] = useState(false);
  const visibleGoods = [...goodsFromServer];

  function sortAlphabet(array: string[]): string[] {
    return array.sort((a, b) => a.localeCompare(b));
  }

  function sortLength(array: string[]): string[] {
    return array.sort((a, b) => a.length - b.length);
  }

  function reset() {
    setGoods(SortType.Default);
    setGoodsReverse(false);
  }

  switch (goods) {
    case SortType.Alphabet:
      sortAlphabet(visibleGoods);
      break;
    case SortType.Length:
      sortLength(visibleGoods);
      break;
    default:
      break;
  }

  if (goodsReverse) {
    visibleGoods.reverse();
  }

  return (
    <div className="section content">
      <div className="buttons">
        <button
          type="button"
          className={classNames(`button is-info`, {
            'is-light': goods !== SortType.Alphabet,
          })}
          onClick={() => setGoods(SortType.Alphabet)}
        >
          Sort alphabetically
        </button>

        <button
          type="button"
          className={classNames(`button is-success`, {
            'is-light': goods !== SortType.Length,
          })}
          onClick={() => setGoods(SortType.Length)}
        >
          Sort by length
        </button>

        <button
          type="button"
          className={classNames('button is-warning', {
            'is-light': !goodsReverse,
          })}
          onClick={() => setGoodsReverse(!goodsReverse)}
        >
          Reverse
        </button>

        {(goods || goodsReverse) && (
          <button
            type="button"
            className="button is-danger is-light"
            onClick={() => reset()}
          >
            Reset
          </button>
        )}
      </div>

      <ul>
        {visibleGoods.map(good => (
          <li data-cy="Good" key={good}>
            {good}
          </li>
        ))}
      </ul>
    </div>
  );
};
