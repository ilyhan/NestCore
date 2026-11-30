import { useQuery } from '@tanstack/react-query';
import {
  AGES_QUERY_KEY,
  CITIES_QUETY_KEY,
  STATISTICS_QUERY_KEY,
} from '../query-keys';
import { FetchUrl } from '../instance';
import type {
  AgesResponse,
  CitiesResponse,
  StatisticsResponse,
} from '../../types';

export const useGetStatistics = () => {
  return useQuery({
    queryKey: STATISTICS_QUERY_KEY,
    queryFn: async () =>
      FetchUrl<StatisticsResponse>('/statistics', {}),
  });
};

export const useGetCities = () => {
  return useQuery({
    queryKey: CITIES_QUETY_KEY,
    queryFn: ({ signal }) =>
      FetchUrl<CitiesResponse>('/cities', { signal }),
  });
};

export const useGetAges = () => {
  return useQuery({
    queryKey: AGES_QUERY_KEY,
    queryFn: ({ signal }) =>
      FetchUrl<AgesResponse>('/ages', { signal }),
  });
};
