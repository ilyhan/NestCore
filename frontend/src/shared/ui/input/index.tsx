import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import css from './style.module.scss';
import clsx from 'clsx';

type InputProps = ComponentPropsWithoutRef<'input'> & {
  icon?: ReactNode;
};

export const Input = ({ icon, ...props }: InputProps) => {
  return (
    <div className={css.wrapper}>
      {icon && icon}
      <input
        {...props}
        className={clsx(css.input, props.className)}
      />
    </div>
  );
};
