import type React from 'react';

type Props = {
  name: string;
};

const ListItem: React.FC<Props> = ({ name }) => {
  return <li data-cy="Good">{name}</li>;
};

export { ListItem };
