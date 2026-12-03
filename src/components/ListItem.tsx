type Props = {
  item: string;
};

export const ListItem: React.FC<Props> = ({ item }) => {
  return <li data-cy="Good">{item}</li>;
};
