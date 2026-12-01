import type { ReactNode, SubmitEvent } from 'react';
import css from './styles.module.scss';
import { Button } from '@/shared/ui';

type TabFormProps = {
  children: ReactNode;
  isEdit: boolean;
  onChangeEdit: () => void;
  onCancel: () => void;
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  isLoading?: boolean;
};

export const TabForm = ({
  children,
  isEdit,
  onChangeEdit,
  onCancel,
  onSubmit,
  isLoading,
}: TabFormProps) => {
  return (
    <form className={css.form} onSubmit={onSubmit}>
      <div className={css.form__content}>{children}</div>

      <div className={css.form__actions}>
        {isEdit ? (
          <>
            <Button
              key="cancel"
              type="button"
              mode="gray"
              className={css.form__button}
              onClick={onCancel}
              disabled={isLoading}
            >
              Отменить
            </Button>

            <Button
              className={css.form__button}
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? 'Сохранение...' : 'Сохранить'}
            </Button>
          </>
        ) : (
          <Button
            className={css.form__button}
            onClick={onChangeEdit}
            type="button"
          >
            Редактировать
          </Button>
        )}
      </div>
    </form>
  );
};
