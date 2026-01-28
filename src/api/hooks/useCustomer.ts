import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { Customer, CustomerFilters, PaginatedCustomerResponse } from '../../types';

export const useCustomers = (filters: CustomerFilters) => {
  // Filter out empty strings and undefined values
  const cleanFilters = Object.fromEntries(
    Object.entries(filters).filter(([_, v]) => v !== "" && v !== undefined)
  );

  return useQuery({
    queryKey: ['customers', cleanFilters],
    queryFn: async () => {
      const { data } = await api.get<PaginatedCustomerResponse<Customer>>('/users', {
        params: cleanFilters,
      });
      return data.data;
    },
  });
};

export const useCustomerById = (id: number | undefined | string) => {
  const numericId = typeof id === 'string' ? Number(id) : id;
  
  return useQuery({
    queryKey: ['customer', numericId],
    queryFn: async () => {
      if (!numericId || isNaN(numericId)) return null;
      try {
        const { data } = await api.get<{ success: boolean; data: Customer }>(`/users/${numericId}`);
        console.log('Customer API Response:', data);
        return data.data || null;
      } catch (err) {
        console.error('Error fetching customer:', err);
        throw err;
      }
    },
    enabled: !!numericId && !isNaN(numericId),
  });
};
