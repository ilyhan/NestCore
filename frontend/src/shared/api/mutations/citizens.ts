import type { Citizens, UpdateCitizenType } from '@/shared/types';
import {
  CITIZENS_QUERY_KEY,
  STATISTICS_QUERY_KEY,
} from '../query-keys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FetchUrl } from '../instance';

export const useUpdateCitizen = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: UpdateCitizenType) =>
      FetchUrl<Citizens>(`/citizens/update/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }),

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: CITIZENS_QUERY_KEY,
        }),
        queryClient.invalidateQueries({
          queryKey: STATISTICS_QUERY_KEY,
        }),
      ]);
    },
  });
};
