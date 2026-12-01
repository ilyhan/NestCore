import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { PageLayout, Table } from '@/shared/ui';
import type { CitizensMain, FiltersType } from '@/shared/types';
import { useGetCitizens } from '@/shared/api';
import { Filters, Pagination } from './ui';
import { columns } from './lib';
import css from './styles.module.scss';

export const CitizensPage = () => {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<FiltersType>({
    city: [],
    sex: [],
    age: [],
  });

  const { data } = useGetCitizens({
    page: page,
    pageSize: 10,
    search: search.trim(),
    filters: {
      city: filters.city.map(({ value }) => value),
      sex: filters.sex.map(({ value }) => value),
      age: filters.age.map(({ value }) => value),
    },
  });

  const generateRowId = (row: CitizensMain) => String(row.id);

  const handleClick = (row: CitizensMain) => {
    navigate(`${row.id}`);
  };

  const changeSearch = (val: string) => {
    setPage(1);
    setSearch(val);
  };

  const changeFilters = (val: FiltersType) => {
    setPage(1);
    setFilters(val);
  };

  return (
    <PageLayout header="Картотека" className={css.wrapper}>
      <Filters
        search={search}
        filters={filters}
        onSearchChange={changeSearch}
        onFiltersChange={changeFilters}
      />
      <div className={css.table}>
        <Table<CitizensMain>
          columns={columns}
          data={data?.items || []}
          getRowId={generateRowId}
          onRowClick={handleClick}
        />
        <Pagination
          page={page}
          onChangePage={setPage}
          totalPages={data?.totalPages ?? 0}
        />
      </div>
    </PageLayout>
  );
};
