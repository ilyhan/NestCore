import type { ReactNode, SubmitEvent } from 'react';
import css from './styles.module.scss';
import { Button } from '@/shared/ui';

type TabFormProps = {
  children: ReactNode;
  isEdit: boolean;
  onChangeEdit: () => void;
  onCancel: () => void;
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
};

export const TabForm = ({
  children,
  isEdit,
  onChangeEdit,
  onCancel,
  onSubmit,
}: TabFormProps) => {
  return (
    <form className={css.form} onSubmit={onSubmit}>
      <div className={css.form__content}>{children}</div>

      <div className={css.form__actions}>
        {isEdit && (
          <Button
            className={css.form__button}
            type="gray"
            onClick={onCancel}
          >
            Отменить
          </Button>
        )}
        <Button className={css.form__button} onClick={onChangeEdit}>
          {isEdit ? 'Сохранить' : 'Редактировать'}
        </Button>
      </div>
    </form>
  );
};
