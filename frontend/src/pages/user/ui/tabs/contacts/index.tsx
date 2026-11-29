import type { Citizens } from '@/shared/types';
import { useState, type SubmitEvent } from 'react';
import { TabForm } from '../tab-form';
import { Input } from '@/shared/ui';

export const Contacts = ({ contacts }: Citizens) => {
  const { phoneNumber, email, telegram, cite } = contacts;
  const [isEdit, setIsEdit] = useState(false);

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
      <Input
        value={phoneNumber}
        label="Номер телефона"
        required
        disabled={!isEdit}
      />
      <Input value={email} label="Почта" disabled={!isEdit} />
      <Input value={telegram} label="Телеграм" disabled={!isEdit} />
      <Input value={cite} label="Сайт" disabled={!isEdit} />
    </TabForm>
  );
};
