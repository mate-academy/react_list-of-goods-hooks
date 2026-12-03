import React from 'react';
import 'bulma/css/bulma.css';
import './App.scss';
import { useState } from 'react';
import { SortButton } from './components/SortButton';
import { List } from './components/List';

enum SortTypes {
  ALPHABET = 'alphabet',
  LENGTH = 'length',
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

const sortGoodsBy = (goods: string[], query: SortTypes) => {
  const copyOfGoods = [...goods];

  switch (query) {
    case SortTypes.ALPHABET:
      return copyOfGoods.sort((a, b) => a.localeCompare(b));

    case SortTypes.LENGTH:
      return copyOfGoods.sort((a, b) => a.length - b.length);

    default:
      return goods;
  }
};

export const App: React.FC = () => {
  const [visibleGood, setVisibleGood] = useState(goodsFromServer);
  const [isReversed, setIsReversed] = useState(false);
  const [activeResetButton, setActiveResetButton] = useState(false);
  const [activeSort, setActiveSort] = useState<SortTypes | null>(null);

  const goodsToShow: string[] = isReversed
    ? [...visibleGood].reverse()
    : visibleGood;

  return (
    <div className="section content">
      <div className="buttons">
        <SortButton
          colorClass="is-info"
          isActive={activeSort === SortTypes.ALPHABET}
          onClick={() => {
            setVisibleGood(sortGoodsBy(visibleGood, SortTypes.ALPHABET));
            setActiveResetButton(true);
            setActiveSort(SortTypes.ALPHABET);
          }}
          label="Sort alphabetically"
        />

        <SortButton
          colorClass="is-success"
          isActive={activeSort === SortTypes.LENGTH}
          onClick={() => {
            setVisibleGood(sortGoodsBy(visibleGood, SortTypes.LENGTH));
            setActiveResetButton(true);
            setActiveSort(SortTypes.LENGTH);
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
              setActiveSort(null);
            }}
            label="Reset"
          />
        )}
      </div>

      <List list={goodsToShow} />
    </div>
  );
};
