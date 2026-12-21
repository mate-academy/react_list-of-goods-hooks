import React from 'react';
import { Props } from '../Types/GoodProps';

export const DisplayGood: React.FC<Props> = ({ good }) => {
  return <li data-cy="Good">{good}</li>;
};
