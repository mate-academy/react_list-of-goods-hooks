import React, { useState } from 'react';

import 'bulma/css/bulma.css';
import './App.scss';
import { Actions } from './components/actions/Actions';
import { SortType } from './enums/SortType';
import { List } from './components/list/List';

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

const sortGoods = (goods: string[]): Record<SortType, () => string[]> => {
  return {
    [SortType.Alphabetical]: () => goods.toSorted((a, b) => a.localeCompare(b)),
    [SortType.ByLength]: () => goods.toSorted((a, b) => a.length - b.length),
    [SortType.Default]: () => goods, // No sorting
  };
};

export const App: React.FC = () => {
  const [sortType, setSortType] = useState<SortType>(SortType.Default);
  const [reverse, setReverse] = useState<boolean>(false);

  const reverseHandler = (r?: boolean) => {
    setReverse(prevReverse => r ?? !prevReverse);
  };

  return (
    <div className="section content">
      <Actions
        setSortType={setSortType}
        sortType={sortType}
        setReverse={reverseHandler}
        reverse={reverse}
      />

      <List
        list={
          reverse
            ? sortGoods(goodsFromServer)[sortType]().toReversed()
            : sortGoods(goodsFromServer)[sortType]()
        }
      />
    </div>
  );
};
