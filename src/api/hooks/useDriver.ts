import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import { Driver, DriverFilters, PaginatedDriversResponse } from '../../types';

export const useDrivers = (filters: DriverFilters) => {
  // Filter out empty strings and undefined values
  const cleanFilters = Object.fromEntries(
    Object.entries(filters).filter(([_, v]) => v !== "" && v !== undefined)
  );

  return useQuery({
    queryKey: ['drivers', cleanFilters],
    queryFn: async () => {
      const { data } = await api.get<PaginatedDriversResponse>('/drivers', {
        params: cleanFilters,
      });
      return data.data;
    },
  });
};

export const useDriverById = (id: number | undefined | string) => {
  const numericId = typeof id === 'string' ? Number(id) : id;

  return useQuery({
    queryKey: ['driver', numericId],
    queryFn: async () => {
      if (!numericId || isNaN(numericId)) return null;
      try {
        const { data } = await api.get<{ success: boolean; data: Driver }>(`/drivers/${numericId}`);
        return data.data || null;
      } catch (err) {
        console.error('Error fetching driver:', err);
        throw err;
      }
    },
    enabled: !!numericId && !isNaN(numericId),
  });
};
export const useCreateDriver = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await api.post('/drivers', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['drivers'] });
    },
  });
};
