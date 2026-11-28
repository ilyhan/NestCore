export type FilterOption<T = string> = {
  label: string;
  value: T;
};

export type FiltersType = {
  city: FilterOption[];
  sex: FilterOption[];
  age: FilterOption<number[]>[];
};
