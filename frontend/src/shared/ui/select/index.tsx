import type { ComponentPropsWithRef } from 'react';
import type { FieldError } from 'react-hook-form';
import clsx from 'clsx';
import { Typo } from '../typo';
import css from './styles.module.scss';
import type { FilterOption } from '@/shared/types';

type SelectProps = ComponentPropsWithRef<'select'> & {
  label?: string;
  error?: FieldError;
  isRequired?: boolean;
  options?: FilterOption[];
  withEmptyPlacholder?: boolean;
};

export const Select = ({
  label,
  error,
  options,
  withEmptyPlacholder = false,
  className,
  ...props
}: SelectProps) => {
  delete props.isRequired;

  return (
    <div>
      {label && (
        <label className={css.label} htmlFor={props.name}>
          <Typo as="p" design="Text_S">
            {label} {props.required && '*'}
          </Typo>
        </label>
      )}

      <div className={clsx(css.wrapper, error && css.wrapper_error)}>
        <select
          {...props}
          className={clsx(css.select, className)}
          defaultValue={withEmptyPlacholder ? '' : undefined}
        >
          {withEmptyPlacholder && <option value="" hidden disabled />}

          {options?.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <Typo design="Text_S" className={css.error}>
          {error.message}
        </Typo>
      )}
    </div>
  );
};
