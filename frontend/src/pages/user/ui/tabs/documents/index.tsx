import { useState } from 'react';
import { Input, Typo } from '@/shared/ui';
import { TabForm } from '../tab-form';
import type { Citizens } from '@/shared/types';
import css from './styles.module.scss';
import { useForm } from 'react-hook-form';
import { documentSchema, type DocumentsFormValues } from './lib';
import { zodResolver } from '@hookform/resolvers/zod';

const passportFields = [
  { name: 'series', label: 'Серия', type: 'text' },
  { name: 'number', label: 'Номер', type: 'text' },
  { name: 'issuedBy', label: 'Кем выдан', type: 'text' },
  { name: 'issueDate', label: 'Дата выдачи', type: 'date' },
  {
    name: 'departmentCode',
    label: 'Код подразделения',
    type: 'text',
  },
] as const;

export const Documents = ({ documents }: Citizens) => {
  const [isEdit, setIsEdit] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DocumentsFormValues>({
    values: documents,
    resolver: zodResolver(documentSchema),
  });

  const handleSubmitForm = () => {
    console.log('submit');
    setIsEdit(false);
  };

  const handleReset = () => {
    reset();
    setIsEdit(false);
  };

  const handleEdit = () => {
    setIsEdit(true);
  };
  return (
    <TabForm
      isEdit={isEdit}
      onChangeEdit={handleEdit}
      onCancel={handleReset}
      onSubmit={handleSubmit(handleSubmitForm)}
    >
      <div className={css.wrapper}>
        <Typo as="p" design="Text_M" className={css.chapter}>
          Паспорт РФ
        </Typo>
        <div className={css.content}>
          {passportFields.map(({ name, label, type }) => (
            <Input
              {...register(`passport.${name}`)}
              key={name}
              id={`passport.${name}`}
              label={label}
              disabled={!isEdit}
              type={type}
              error={errors.passport?.[name]?.message}
              validate
            />
          ))}
        </div>

        <Typo as="p" design="Text_M" className={css.chapter}>
          СНИЛС
        </Typo>
        <div className={css.content}>
          <Input
            {...register('snils')}
            id="snils"
            label="Номер СНИЛС"
            disabled={!isEdit}
            error={errors.snils?.message}
            validate
          />
        </div>

        <Typo as="p" design="Text_M" className={css.chapter}>
          ИНН
        </Typo>
        <div className={css.content}>
          <Input
            {...register('inn')}
            id="inn"
            label="Номер ИНН"
            disabled={!isEdit}
            error={errors.inn?.message}
            validate
          />
        </div>
      </div>
    </TabForm>
  );
};
