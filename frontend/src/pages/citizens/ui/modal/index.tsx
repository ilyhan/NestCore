import { useState } from 'react';
import clsx from 'clsx';
import { useGetAges, useGetCities } from '@/shared/api';
import { ArrowIcon, CloseIcon } from '@/shared/assets/icons';
import type { FilterOption, FiltersType } from '@/shared/types';
import {
  Button,
  Checkbox,
  IconButton,
  Modal,
  Typo,
} from '@/shared/ui';
import css from './styles.module.scss';
import { sexOptions } from '@/shared/lib/constans';

const filterSections = [
  { label: 'Город', chapter: 'city' },
  { label: 'Пол', chapter: 'sex' },
  { label: 'Возраст', chapter: 'age' },
] as const;

type ModalFiltersProps = {
  isOpen: boolean;
  onClose: () => void;
  filters: FiltersType;
  onChangeFilters: (filters: FiltersType) => void;
};

export const ModalFilters = ({
  isOpen,
  onClose,
  filters,
  onChangeFilters,
}: ModalFiltersProps) => {
  const [curFilters, setCurFilters] = useState(filters);
  const [chapter, setChapter] = useState<keyof FiltersType | null>(
    null,
  );

  const citiesQuery = useGetCities();
  const agesQuery = useGetAges();

  const optionsByChapter: FiltersType = {
    city: (citiesQuery.data ?? []).map(({ id, name }) => ({
      value: id,
      label: name,
    })),
    sex: sexOptions,
    age: (agesQuery.data ?? []).map(({ id, label }) => ({
      value: id,
      label,
    })),
  };

  const title =
    filterSections.find((section) => section.chapter === chapter)
      ?.label ?? 'Фильтры';

  const toggleOption = (
    key: keyof FiltersType,
    option: FilterOption,
  ) => {
    setCurFilters((current) => {
      const selected = current[key];
      const remaining = selected.filter(
        (item) => item.value !== option.value,
      );

      return {
        ...current,
        [key]:
          remaining.length === selected.length
            ? [...selected, option]
            : remaining,
      };
    });
  };

  const handleClose = () => {
    setChapter(null);
    onClose();
  };

  const resetValue = { city: [], sex: [], age: [] };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className={css.modal}>
        <div className={css.modal__header}>
          <IconButton
            icon={
              <ArrowIcon
                width={16}
                height={16}
                currentColor="var(--border-gray-focus)"
              />
            }
            className={clsx(css.prev, chapter && css.visible)}
            onClick={() => setChapter(null)}
          />

          <Typo as="h2" design="Heading_S">
            {title}
          </Typo>

          <IconButton
            icon={
              <CloseIcon
                width={14}
                height={14}
                currentColor="var(--border-gray-focus)"
              />
            }
            className={css.close}
            onClick={handleClose}
          />
        </div>

        <div className={css.modal__wrapper}>
          <div className={css.modal__content}>
            {chapter === null
              ? filterSections.map((section) => (
                  <button
                    key={section.chapter}
                    type="button"
                    onClick={() => setChapter(section.chapter)}
                    className={css.chapter_btn}
                  >
                    {section.label}
                    <ArrowIcon
                      width={16}
                      height={16}
                      currentColor="var(--border-gray-focus)"
                    />
                  </button>
                ))
              : optionsByChapter[chapter].map((option) => (
                  <Checkbox
                    key={option.value}
                    name={`${chapter}-${option.value}`}
                    label={option.label}
                    checked={curFilters[chapter].some(
                      (item) => item.value === option.value,
                    )}
                    onChecked={() => toggleOption(chapter, option)}
                  />
                ))}
          </div>

          <div className={css.modal__actions}>
            <Button
              type="button"
              mode="gray"
              onClick={() => {
                setCurFilters(resetValue);
                onChangeFilters(resetValue);
              }}
            >
              Сбросить всё
            </Button>

            <Button
              type="button"
              onClick={() => {
                onChangeFilters(curFilters);
                handleClose();
              }}
            >
              Применить
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
