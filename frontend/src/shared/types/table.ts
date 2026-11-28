export type ColumnType<T = string> = {
  name: string;
  header: string;
  render: (value: T) => React.ReactNode;
};
