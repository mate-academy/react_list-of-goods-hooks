import classNames from 'classnames';

type Props = {
  colorClass: string;
  isActive: boolean;
  onClick: () => void;
  label: string;
};

export const SortButton: React.FC<Props> = ({
  colorClass,
  isActive,
  onClick,
  label,
}) => (
  <button
    type="button"
    className={classNames('button', colorClass, {
      'is-light': !isActive,
    })}
    onClick={onClick}
  >
    {label}
  </button>
);
