import type { Citizens } from '@/shared/types';
import { Input, Select } from '@/shared/ui';
import { useState, type SubmitEvent } from 'react';
import { TabForm } from '../tab-form';

export const GeneralInfo = ({ general }: Citizens) => {
  const [isEdit, setIsEdit] = useState(false);

  const { firstName, lastName, middleName, sex, city, dateBirtday } =
    general;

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
        value={firstName}
        label="Имя"
        required
        disabled={!isEdit}
      />
      <Input value={lastName} label="Фамилия" disabled={!isEdit} />
      <Input value={middleName} label="Отчетво" disabled={!isEdit} />
      <Select
        value={sex}
        label="Пол"
        options={[
          { value: 'test', title: 'test' },
          { value: 'test2', title: 'test2' },
        ]}
        withEmptyPlacholder={true}
        disabled={!isEdit}
      />
      <Input value={city} label="Город" disabled={!isEdit} />
      <Input
        type="date"
        defaultValue={dateBirtday.toISOString().slice(0, 10)}
        label="Дата рождения"
        disabled={!isEdit}
      />
    </TabForm>
  );
};
