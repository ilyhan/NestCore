import { useState } from 'react';
import clsx from 'clsx';
import type { FilterOption, FiltersType } from '@/shared/types';
import {
  Button,
  Checkbox,
  IconButton,
  Modal,
  Typo,
} from '@/shared/ui';
import { ArrowIcon, CloseIcon } from '@/shared/assets/icons';
import css from './styles.module.scss';

const cityMock: FilterOption[] = [
  {
    value: 'Москва',
    label: 'Москва',
  },
  {
    value: 'Воронеж',
    label: 'Воронеж',
  },
];

const ageMock: FilterOption<number[]>[] = [
  {
    value: [0, 18],
    label: '0 - 18',
  },
  {
    value: [19, 30],
    label: '19 - 30',
  },
  {
    value: [31, 45],
    label: '31 - 45',
  },
  {
    value: [46, 60],
    label: '46 - 60',
  },
  {
    value: [65, 150],
    label: '65+',
  },
];

type FiltersList = {
  label: string;
  chapter: keyof FiltersType;
};

const filtersMock: FiltersList[] = [
  {
    label: 'Город',
    chapter: 'city',
  },
  {
    label: 'Пол',
    chapter: 'sex',
  },
  {
    label: 'Возраст',
    chapter: 'age',
  },
];

const sexMock: FilterOption[] = [
  { value: 'men', label: 'Мужской' },
  { value: 'women', label: 'Женский' },
];

const optionsByChapter: FiltersType = {
  city: cityMock,
  sex: sexMock,
  age: ageMock,
};

type ModalFiltersProps = {
  isOpen: boolean;
  onClose: () => void;
  filters: FiltersType;
  onChangeFilters: (_: FiltersType) => void;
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

  const title =
    filtersMock.find((item) => item.chapter === chapter)?.label ??
    'Фильтры';

  const toggleOption = <Q extends keyof FiltersType>(
    key: Q,
    option: FiltersType[Q][number],
  ) => {
    setCurFilters((current) => {
      const selected = current[key];
      const remain = selected.filter(
        (item) => String(item.value) !== String(option.value),
      );

      return {
        ...current,
        [key]:
          remain.length === selected.length
            ? [...selected, option]
            : remain,
      };
    });
  };

  const handlePrev = () => {
    setChapter(null);
  };

  const handleClose = () => {
    setChapter(null);
    onClose();
  };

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
            onClick={handlePrev}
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
            {chapter ? (
              <>
                {optionsByChapter[chapter].map((option, index) => (
                  <Checkbox
                    key={String(option.value)}
                    name={`${chapter}-${index}`}
                    label={option.label}
                    checked={curFilters[chapter].some(
                      (item) =>
                        String(item.value) === String(option.value),
                    )}
                    onChecked={() => toggleOption(chapter, option)}
                  />
                ))}
              </>
            ) : (
              <>
                {filtersMock.map((item) => (
                  <button
                    key={item.chapter}
                    onClick={() => setChapter(item.chapter)}
                    className={css.chapter_btn}
                  >
                    {item.label}
                    <ArrowIcon
                      width={16}
                      height={16}
                      currentColor="var(--border-gray-focus)"
                    />
                  </button>
                ))}
              </>
            )}
          </div>

          <div className={css.modal__actions}>
            <Button
              type="gray"
              onClick={() =>
                setCurFilters({ city: [], sex: [], age: [] })
              }
            >
              Сбросить всё
            </Button>

            <Button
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
