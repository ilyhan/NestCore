import { useState } from 'react';
import type { Citizens } from '@/shared/types';
import { Input, Select } from '@/shared/ui';
import { TabForm } from '../tab-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { generalInfoSchema, type GeneralInfoFormValues } from './lib';
import { useForm } from 'react-hook-form';

const nameFields = [
  { name: 'firstName', label: 'Имя', required: true },
  { name: 'lastName', label: 'Фамилия', required: true },
  { name: 'middleName', label: 'Отчество', required: false },
] as const;

const sexOptions = [
  { value: 'men', title: 'Мужской' },
  { value: 'women', title: 'Женский' },
];

export const GeneralInfo = ({ general }: Citizens) => {
  const [isEdit, setIsEdit] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GeneralInfoFormValues>({
    resolver: zodResolver(generalInfoSchema),
    defaultValues: {
      ...general,
      dateBirtday: general.dateBirtday.toISOString().slice(0, 10),
    },
  });

  const handleSubmitForm = () => {
    console.log('general');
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
      {nameFields.map(({ name, label, required }) => (
        <Input
          {...register(name)}
          key={name}
          id={name}
          label={label}
          disabled={!isEdit}
          error={errors[name]?.message}
          required={required}
          validate
        />
      ))}

      <Select
        {...register('sex')}
        id="sex"
        label="Пол"
        options={sexOptions}
        disabled={!isEdit}
        withEmptyPlacholder
        required
      />

      <Input
        {...register('city')}
        id="city"
        label="Город"
        disabled={!isEdit}
        error={errors.city?.message}
        required
        validate
      />

      <Input
        {...register('dateBirtday')}
        id="dateBirtday"
        type="date"
        label="Дата рождения"
        disabled={!isEdit}
        error={errors.dateBirtday?.message}
        required
        validate
      />
    </TabForm>
  );
};
