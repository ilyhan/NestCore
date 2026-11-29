import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import css from './styles.module.scss';

type ButtonProps = {
  children: ReactNode;
  link?: string;
  onClick?: () => void;
  className?: string;
  type?: 'blue' | 'gray' | 'transparent';
  style?: CSSProperties;
};

export const Button = ({
  children,
  link,
  onClick,
  className,
  type = 'blue',
  style,
}: ButtonProps) => {
  const typeClasses = {
    blue: css.blue,
    gray: css.gray,
    transparent: css.transparent,
  };

  const classes = clsx(css.button, typeClasses[type], className);

  return link ? (
    <Link to={link} className={classes} style={style}>
      {children}
    </Link>
  ) : (
    <button className={classes} onClick={onClick} style={style}>
      {children}
    </button>
  );
};
