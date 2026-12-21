import { Good } from '../Good/Good';
import { Props } from '../Types/GoodListProp';

export const GoodsList: React.FC<Props> = ({ goods }) => {
  return (
    <ul>
      {goods.map(good => (
        <Good key={good} good={good} />
      ))}
    </ul>
  );
};
