import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { CitizensFilterParam } from '@/shared/types';
import type {
  Citizens,
  CitizensResponse,
} from '@/shared/types/citizens';
import { FetchUrl } from '../instance';
import { getCitizenByIdKey, getCitizensKey } from '../query-keys';

export const useGetCitizens = (params: CitizensFilterParam) => {
  return useQuery({
    queryKey: getCitizensKey(params),
    placeholderData: keepPreviousData,
    queryFn: ({ signal }) =>
      FetchUrl<CitizensResponse>('/citizens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
        signal,
      }),
  });
};

export const useGetCitizenById = (id?: string) => {
  return useQuery({
    queryKey: getCitizenByIdKey(id),
    enabled: Boolean(id),
    queryFn: ({ signal }) => {
      return FetchUrl<Citizens>(`/citizens/${id}`, {
        signal,
      });
    },
  });
};
