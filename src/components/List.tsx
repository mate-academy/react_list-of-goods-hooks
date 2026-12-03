import { ListItem } from './ListItem';

type Props = {
  list: string[];
};

export const List: React.FC<Props> = ({ list }) => {
  return (
    <ul>
      {list.map(item => {
        return <ListItem key={item} item={item} />;
      })}
    </ul>
  );
};
