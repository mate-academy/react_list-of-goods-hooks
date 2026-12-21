import { Props } from '../Types/GoodProps';

export const Good: React.FC<Props> = ({ good }) => {
  return <li data-cy="Good">{good}</li>;
};
