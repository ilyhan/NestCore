import type { QueryKey } from '@tanstack/react-query';
import type { CitizensFilterParam } from '../types';

export const CITIES_QUETY_KEY: QueryKey = ['cities'];
export const AGES_QUERY_KEY: QueryKey = ['ages'];
export const STATISTICS_QUERY_KEY: QueryKey = ['statistics'];
export const CITIZENS_QUERY_KEY: QueryKey = ['citizens'];
export const CITIZEN_QUERY_KEY: QueryKey = ['citizen'];

export const getCitizensKey = (
  params: Partial<CitizensFilterParam>,
) => [...CITIZENS_QUERY_KEY, params];

export const getCitizenByIdKey = (id?: string) => [
  ...CITIZENS_QUERY_KEY,
  id,
];
