import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import css from './styles.module.scss';

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  children: ReactNode;
  link?: string;
  mode?: 'blue' | 'gray' | 'transparent';
};

export const Button = ({
  children,
  link,
  mode = 'blue',
  className,
  style,
  onClick,
  ...props
}: ButtonProps) => {
  const typeClasses = {
    blue: css.blue,
    gray: css.gray,
    transparent: css.transparent,
  };

  const classes = clsx(css.button, typeClasses[mode], className);

  return link ? (
    <Link to={link} className={classes} style={style}>
      {children}
    </Link>
  ) : (
    <button
      {...props}
      className={classes}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
};
