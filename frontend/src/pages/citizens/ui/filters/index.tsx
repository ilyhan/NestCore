import { useState } from 'react';
import { Button, Input } from '@/shared/ui';
import { SearchIcon } from '@/shared/assets/icons';
import css from './styles.module.scss';
import type { FiltersType } from '@/shared/types';
import { ModalFilters } from '../modal';

export const Filters = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<FiltersType>({
    city: [],
    sex: [],
    age: [],
  });

  return (
    <div className={css.filters}>
      <Input
        icon={<SearchIcon />}
        value={search}
        placeholder="Поиск по ФИО"
        onChange={(e) => setSearch(e.target.value)}
        className={css.filters__search}
      />

      <Button onClick={() => setIsFiltersOpen(true)}>Фильтры</Button>

      {isFiltersOpen && (
        <ModalFilters
          isOpen={isFiltersOpen}
          onClose={() => setIsFiltersOpen(false)}
          filters={filters}
          onChangeFilters={setFilters}
        />
      )}
    </div>
  );
};
