import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import css from './style.module.scss';
import clsx from 'clsx';
import { Typo } from '../typo';

type InputProps = ComponentPropsWithoutRef<'input'> & {
  label?: string;
  icon?: ReactNode;
  error?: string;
  validate?: boolean;
};

export const Input = ({
  icon,
  label,
  error,
  validate = false,
  ...props
}: InputProps) => {
  return (
    <div>
      {label && (
        <label className={css.label} htmlFor={props.name}>
          <Typo as="p" design="Text_S">
            {label} {props.required && '*'}
          </Typo>
        </label>
      )}

      <div className={clsx(validate && css.validate)}>
        <div
          className={clsx(css.wrapper, error && css.wrapper_error)}
        >
          {icon && icon}
          <input
            {...props}
            className={clsx(css.input, props.className)}
          />
          {error && (
            <Typo design="Text_XS" className={css.error}>
              {error}
            </Typo>
          )}
        </div>
      </div>
    </div>
  );
};
