import React from 'react';
import 'bulma/css/bulma.css';
import './App.scss';
import { useState } from 'react';
import { SortButton } from './components/SortButton';
import { List } from './components/List';

enum SortType {
  ALPHABET = 'alphabet',
  LENGTH = 'length',
  DEFAULT = 'default',
}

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

const sortGoodsBy = (goods: string[], query: SortType) => {
  const copyOfGoods = [...goods];

  switch (query) {
    case SortType.ALPHABET:
      return copyOfGoods.sort((a, b) => a.localeCompare(b));

    case SortType.LENGTH:
      return copyOfGoods.sort((a, b) => a.length - b.length);

    default:
      return goods;
  }
};

export const App: React.FC = () => {
  const [visibleGood, setVisibleGood] = useState(goodsFromServer);
  const [isReversed, setIsReversed] = useState(false);
  const [activeResetButton, setActiveResetButton] = useState(false);
  const [activeSort, setActiveSort] = useState<SortType>(SortType.DEFAULT);

  const goodsToShow: string[] = isReversed
    ? [...visibleGood].reverse()
    : visibleGood;

  return (
    <div className="section content">
      <div className="buttons">
        <SortButton
          colorClass="is-info"
          isActive={activeSort === SortType.ALPHABET}
          onClick={() => {
            setVisibleGood(sortGoodsBy(visibleGood, SortType.ALPHABET));
            setActiveResetButton(true);
            setActiveSort(SortType.ALPHABET);
          }}
          label="Sort alphabetically"
        />

        <SortButton
          colorClass="is-success"
          isActive={activeSort === SortType.LENGTH}
          onClick={() => {
            setVisibleGood(sortGoodsBy(visibleGood, SortType.LENGTH));
            setActiveResetButton(true);
            setActiveSort(SortType.LENGTH);
          }}
          label="Sort by length"
        />

        <SortButton
          colorClass="is-warning"
          isActive={isReversed}
          onClick={() => {
            setIsReversed(!isReversed);
          }}
          label="Reverse"
        />

        {(isReversed || activeResetButton) && (
          <SortButton
            colorClass="is-danger"
            isActive={isReversed || activeResetButton}
            onClick={() => {
              setVisibleGood(goodsFromServer);
              setIsReversed(false);
              setActiveResetButton(false);
              setActiveSort(SortType.DEFAULT);
            }}
            label="Reset"
          />
        )}
      </div>

      <List list={goodsToShow} />
    </div>
  );
};
