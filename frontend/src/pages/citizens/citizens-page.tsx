import { useNavigate } from 'react-router-dom';
import { PageLayout, Table } from '@/shared/ui';
import { citizens } from '@/shared/mock/citizens';
import type { CitizensMain } from '@/shared/types';
import { columns } from './lib';
import css from './styles.module.scss';
import { Filters } from './ui/filters';

export const CitizensPage = () => {
  const navigate = useNavigate();

  const generateRowId = (row: CitizensMain) => String(row.id);

  const data = citizens.map((c) => c.general);

  const handleClick = (row: CitizensMain) => {
    navigate(`${row.id}`);
  };

  return (
    <PageLayout header="Картотека">
      <div className={css.wrapper}>
        <Filters />
        <div className={css.table}>
          <Table<CitizensMain>
            columns={columns}
            data={data}
            getRowId={generateRowId}
            onRowClick={handleClick}
          />
        </div>
      </div>
    </PageLayout>
  );
};
