import { DisplayGood } from '../Good/Good';
import { Props } from '../Types/GoodListProp';
import React from 'react';

export const DisplayGoodsList: React.FC<Props> = ({ goods }) => {
  return (
    <ul>
      {goods.map(good => (
        <DisplayGood key={good} good={good} />
      ))}
    </ul>
  );
};
