import type { CitizensMain, ColumnType } from '@/shared/types';
import { Typo } from '@/shared/ui';

export const columns: ColumnType<CitizensMain>[] = [
  {
    name: 'full-name',
    header: 'ФИО',
    render: ({ firstName, lastName, middleName }) => (
      <Typo design="Text_S" style={{ fontWeight: 700 }}>
        {lastName + ' ' + firstName + ' ' + middleName || ''}
      </Typo>
    ),
  },
  {
    name: 'birtday',
    header: 'Дата рождения',
    render: ({ dateBirtday }) => (
      <Typo design="Text_S">
        {new Date(dateBirtday).toLocaleDateString('ru-RU')}
      </Typo>
    ),
  },
  {
    name: 'sex',
    header: 'Пол',
    render: ({ sex }) => <Typo design="Text_S">{sex}</Typo>,
  },
  {
    name: 'city',
    header: 'Город',
    render: ({ city }) => <Typo design="Text_S">{city}</Typo>,
  },
];
