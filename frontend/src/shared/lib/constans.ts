import type { FilterOption } from '../types';

export enum Routes {
  ANY = '*',
  NOT_FOUMD = '/404',
  HOME = '/',
  DASHBOARD = '/dashboard',
  CITIZENS = '/citizens',
  INFO_CITIZENS = '/citizens/:citizenId',
}

export const sexOptions: FilterOption[] = [
  { value: 'men', label: 'Мужской' },
  { value: 'women', label: 'Женский' },
];
