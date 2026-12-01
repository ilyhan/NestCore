import { useState } from 'react';
import type { Citizens } from '@/shared/types';
import { Input, Select } from '@/shared/ui';
import { TabForm } from '../tab-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { generalInfoSchema, type GeneralInfoFormValues } from './lib';
import { Controller, useForm } from 'react-hook-form';
import { useGetCities, useUpdateCitizen } from '@/shared/api';
import { sexOptions } from '@/shared/lib/constans';

const nameFields = [
  { name: 'firstName', label: 'Имя', required: true },
  { name: 'lastName', label: 'Фамилия', required: true },
  { name: 'middleName', label: 'Отчество', required: false },
] as const;

type GeneralInfoProps = Citizens & {
  id: string;
};

export const GeneralInfo = ({ id, general }: GeneralInfoProps) => {
  const [isEdit, setIsEdit] = useState(false);
  const { mutate, isPending } = useUpdateCitizen(id);

  const { data: cities } = useGetCities();

  const currentCity = [{ value: general.city, label: general.city }];
  const cityOptions = cities
    ? cities.map(({ name }) => ({
        value: name,
        label: name,
      }))
    : currentCity;

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GeneralInfoFormValues>({
    resolver: zodResolver(generalInfoSchema),
    defaultValues: general,
  });

  const handleSubmitForm = (values: GeneralInfoFormValues) => {
    mutate(
      { general: values },
      {
        onSuccess: ({ general: savedGeneral }) => {
          reset(savedGeneral);
          setIsEdit(false);
        },
      },
    );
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
      isLoading={isPending}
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

      <Controller
        name="city"
        control={control}
        render={({ field, fieldState }) => (
          <Select
            {...field}
            id="city"
            label="Город"
            options={cityOptions}
            disabled={!isEdit}
            error={fieldState.error}
            required
          />
        )}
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
