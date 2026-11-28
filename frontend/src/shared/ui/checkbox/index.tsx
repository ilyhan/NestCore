import type { ChangeEvent } from 'react';
import css from './styles.module.scss';

interface ICheckboxProps {
  name: string;
  label?: string;
  isRequired?: boolean;
  onChecked?: (_: boolean) => void;
  checked?: boolean;
}

export const Checkbox = ({
  name,
  label = '',
  isRequired = false,
  onChecked,
  checked = false,
}: ICheckboxProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChecked?.(!e.target.checked);
  };

  return (
    <div className={css.checkbox__wrapper}>
      <label htmlFor={name}>
        <input
          type="checkbox"
          id={name}
          className={css.checkbox}
          required={isRequired}
          onChange={handleChange}
          checked={checked}
        />
        <span className={css.checkbox__icon}>
          <svg width="9px" height="9px" viewBox="0 0 12 12">
            <polyline points="1 6.29411765 4.5 10 11 1"></polyline>
          </svg>
        </span>
        <span className={css.checkbox__label_text}>{label}</span>
      </label>
    </div>
  );
};
