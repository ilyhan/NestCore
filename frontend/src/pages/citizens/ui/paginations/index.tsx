import { Button } from '@/shared/ui';
import { ArrowIcon } from '@/shared/assets/icons';
import css from './styles.module.scss';

type PaginationProps = {
  page: number;
  onChangePage: (page: number) => void;
  totalPages: number;
};

export const Pagination = ({
  page,
  totalPages,
  onChangePage,
}: PaginationProps) => {
  const firstPage = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from(
    { length: Math.min(totalPages, 5) },
    (_, index) => firstPage + index,
  );

  return (
    <nav className={css.pagination} aria-label="Страницы картотеки">
      <Button
        mode="gray"
        className={css.button}
        disabled={page <= 1}
        onClick={() => onChangePage(page - 1)}
      >
        <ArrowIcon className={css.prev} />
      </Button>

      {pages.map((pageNumber) => (
        <Button
          key={pageNumber}
          type="button"
          mode={pageNumber === page ? 'blue' : 'gray'}
          className={css.button}
          onClick={() => onChangePage(pageNumber)}
        >
          {pageNumber}
        </Button>
      ))}

      <Button
        type="button"
        mode="gray"
        className={css.button}
        disabled={page >= totalPages}
        onClick={() => onChangePage(page + 1)}
      >
        <ArrowIcon />
      </Button>
    </nav>
  );
};
