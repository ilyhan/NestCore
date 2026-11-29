import { useState, type SubmitEvent } from 'react';
import { Input, Typo } from '@/shared/ui';
import { TabForm } from '../tab-form';
import type { Citizens } from '@/shared/types';
import css from './styles.module.scss';

export const Documents = ({ documents }: Citizens) => {
  const [isEdit, setIsEdit] = useState(false);

  const { passport, inn, snils } = documents;

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const handleReset = () => {
    setIsEdit(false);
  };

  const handleEdit = () => {
    setIsEdit((prev) => !prev);
  };
  return (
    <TabForm
      isEdit={isEdit}
      onChangeEdit={handleEdit}
      onCancel={handleReset}
      onSubmit={handleSubmit}
    >
      <div className={css.wrapper}>
        <Typo as="p" design="Text_M" className={css.chapter}>
          Паспорт РФ
        </Typo>
        <div className={css.content}>
          <Input
            value={passport.series}
            label="Серия"
            disabled={!isEdit}
          />
          <Input
            value={passport.number}
            label="Номер"
            disabled={!isEdit}
          />
          <Input
            value={passport.issuedBy}
            label="Кем выдан"
            disabled={!isEdit}
          />
          <Input
            value={passport.issueDate}
            label="Дата выдачи"
            disabled={!isEdit}
          />
          <Input
            value={passport.departmentCode}
            label="Код подразделения"
            disabled={!isEdit}
          />
        </div>

        <Typo as="p" design="Text_M" className={css.chapter}>
          СНИЛС
        </Typo>
        <div className={css.content}>
          <Input value={snils} label="Номер" disabled={!isEdit} />
        </div>

        <Typo as="p" design="Text_M" className={css.chapter}>
          ИНН
        </Typo>
        <div className={css.content}>
          <Input value={inn} label="Номер" disabled={!isEdit} />
        </div>
      </div>
    </TabForm>
  );
};
