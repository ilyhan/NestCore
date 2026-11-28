import clsx from 'clsx';
import type { ColumnType } from '../../types';
import css from './styles.module.scss';

type TableProps<T> = {
  data: T[];
  columns: ColumnType<T>[];
  getRowId: (row: T) => string;
  onRowClick?: (row: T) => void;
  className?: string;
};

export const Table = <T,>({
  data,
  columns,
  getRowId,
  onRowClick,
  className,
}: TableProps<T>) => {
  return (
    <div className={css.wrapper}>
      <table className={clsx(css.table, className)}>
        <thead className={css.thead}>
          <tr>
            {columns.map((col) => (
              <th key={col.name}>{col.header}</th>
            ))}
          </tr>
        </thead>

        <tbody className={css.tbody}>
          {data.map((row) => (
            <tr key={getRowId(row)} onClick={() => onRowClick?.(row)}>
              {columns.map((col) => (
                <td key={col.name}>{col.render(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
