import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import css from './style.module.scss';
import clsx from 'clsx';
import { Typo } from '../typo';

type InputProps = ComponentPropsWithoutRef<'input'> & {
  label?: string;
  icon?: ReactNode;
};

export const Input = ({ icon, label, ...props }: InputProps) => {
  return (
    <div>
      {label && (
        <label className={css.label} htmlFor={props.name}>
          <Typo as="p" design="Text_S">
            {label} {props.required && '*'}
          </Typo>
        </label>
      )}
      <div className={css.wrapper}>
        {icon && icon}
        <input
          {...props}
          className={clsx(css.input, props.className)}
        />
      </div>
    </div>
  );
};
