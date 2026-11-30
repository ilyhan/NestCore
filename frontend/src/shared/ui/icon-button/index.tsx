import type { CSSProperties, ReactNode } from 'react';
import { Button } from '../button';
import css from './styles.module.scss';
import clsx from 'clsx';

type IconButtonProps = {
  icon: ReactNode;
  size?: number;
  onClick?: () => void;
  className?: string;
};

export const IconButton = ({
  icon,
  className,
  onClick,
  size = 24,
}: IconButtonProps) => {
  return (
    <Button
      mode="gray"
      className={clsx(css.button, className)}
      style={{ '--size': size } as CSSProperties}
      onClick={onClick}
    >
      {icon}
    </Button>
  );
};
