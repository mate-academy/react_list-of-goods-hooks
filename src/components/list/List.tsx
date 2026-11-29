import type React from 'react';
import { ListItem } from '../listItem/ListItem';

type Props = {
  list: string[];
};

const List: React.FC<Props> = ({ list }) => {
  return (
    <ul>
      {list &&
        list.length > 0 &&
        list.map(item => <ListItem key={item} name={item} />)}
      {list && list.length === 0 && <li>No items found</li>}
    </ul>
  );
};

export { List };
