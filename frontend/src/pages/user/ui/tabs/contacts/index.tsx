import type { Citizens } from '@/shared/types';
import { useState } from 'react';
import { TabForm } from '../tab-form';
import { Input } from '@/shared/ui';
import { useForm } from 'react-hook-form';
import { contactSchema, type ContactsFormValues } from './lib';
import { zodResolver } from '@hookform/resolvers/zod';

const fields = [
  { name: 'phoneNumber', label: 'Номер телефона', type: 'tel' },
  { name: 'email', label: 'Почта', type: 'email' },
  { name: 'telegram', label: 'Телеграм', type: 'text' },
  { name: 'cite', label: 'Сайт', type: 'url' },
] as const;

export const Contacts = ({ contacts }: Citizens) => {
  const [isEdit, setIsEdit] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactsFormValues>({
    values: contacts,
    resolver: zodResolver(contactSchema),
  });

  const handleSubmitForm = () => {
    console.log('New');
    setIsEdit(false);
  };

  const handleReset = () => {
    reset(contacts);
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
      {fields.map(({ name, label, type }) => (
        <Input
          {...register(name)}
          key={name}
          id={name}
          type={type}
          label={label}
          required={name === 'phoneNumber'}
          disabled={!isEdit}
          error={errors[name]?.message}
          validate
        />
      ))}
    </TabForm>
  );
};
