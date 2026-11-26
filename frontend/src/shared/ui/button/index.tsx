import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import css from './styles.module.scss';

type ButtonProps = {
  children: ReactNode;
  link?: string;
  onClick?: () => void;
  className?: string;
};

export const Button = ({ children, link, onClick, className }: ButtonProps) => {
  const classes = clsx(css.button, className);

  return link ? (
    <Link to={link} className={classes}>
      {children}
    </Link>
  ) : (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
};
