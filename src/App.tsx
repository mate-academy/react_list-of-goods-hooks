import React, { useState } from 'react';
import 'bulma/css/bulma.css';
import './App.scss';
import { DisplayGoodsList } from './GoodsList/GoodsList';
import { SortType } from './Types/SortType';
import { Goods } from './Types/Good';
import { Reverse } from './Types/Reverse';

export const goodsFromServer: Goods[] = [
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

function sortListOfGood(
  goods: Goods[],
  trigger: SortType,
  reverseTrigger: Reverse,
) {
  const result = [...goods].sort((good1, good2) => {
    switch (trigger) {
      case SortType.SORT_ALPHABETICALLY:
        return good1.localeCompare(good2);

      case SortType.SORT_BY_LENGTH:
        return good1.length - good2.length;

      default:
        return 0;
    }
  });

  if (reverseTrigger) {
    result.reverse();
  }

  return result;
}

export const App: React.FC = () => {
  const [trigger, setTrigger] = useState<SortType>(SortType.DEFAULT);
  const [isReversed, setIsReversed] = useState(false);

  const listToUse = sortListOfGood(goodsFromServer, trigger, isReversed);

  return (
    <div className="section content">
      <div className="buttons">
        <button
          onClick={() => {
            setTrigger(SortType.SORT_ALPHABETICALLY);
          }}
          type="button"
          className={
            trigger !== SortType.SORT_ALPHABETICALLY
              ? 'button is-info is-light'
              : 'button is-info'
          }
        >
          Sort alphabetically
        </button>

        <button
          onClick={() => {
            setTrigger(SortType.SORT_BY_LENGTH);
          }}
          type="button"
          className={
            trigger !== SortType.SORT_BY_LENGTH
              ? 'button is-success is-light'
              : 'button is-success'
          }
        >
          Sort by length
        </button>

        <button
          onClick={() => setIsReversed(!isReversed)}
          type="button"
          className={
            !isReversed ? 'button is-warning is-light' : 'button is-warning'
          }
        >
          Reverse
        </button>

        {listToUse.some((value, index) => value !== goodsFromServer[index]) && (
          <button
            onClick={() => {
              setTrigger(SortType.DEFAULT);
              setIsReversed(false);
            }}
            type="button"
            className="button is-danger is-light"
          >
            Reset
          </button>
        )}
      </div>

      <DisplayGoodsList goods={listToUse} />
    </div>
  );
};
