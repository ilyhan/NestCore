import { useState } from 'react';
import { Button, Input } from '@/shared/ui';
import { SearchIcon } from '@/shared/assets/icons';
import type { FiltersType } from '@/shared/types';
import { ModalFilters } from '../modal';
import css from './styles.module.scss';

type FiltersProps = {
  search: string;
  filters: FiltersType;
  onSearchChange: (_: string) => void;
  onFiltersChange: (_: FiltersType) => void;
};

export const Filters = ({
  search,
  filters,
  onSearchChange,
  onFiltersChange,
}: FiltersProps) => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  return (
    <div className={css.filters}>
      <Input
        icon={<SearchIcon />}
        value={search}
        placeholder="Поиск по ФИО"
        onChange={(e) => onSearchChange(e.target.value)}
        className={css.filters__search}
      />

      <Button onClick={() => setIsFiltersOpen(true)}>Фильтры</Button>

      {isFiltersOpen && (
        <ModalFilters
          isOpen={isFiltersOpen}
          onClose={() => setIsFiltersOpen(false)}
          filters={filters}
          onChangeFilters={onFiltersChange}
        />
      )}
    </div>
  );
};
