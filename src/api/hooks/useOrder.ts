import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import { Booking, BookingFilters, PaginatedResponse } from '../../types';

export const useBookings = (filters: BookingFilters) => {
  // Filter out empty strings and undefined values
  const cleanFilters = Object.fromEntries(
    Object.entries(filters).filter(([_, v]) => v !== "" && v !== undefined)
  );

  return useQuery({
    queryKey: ['bookings', cleanFilters],
    queryFn: async () => {
      const { data } = await api.get<PaginatedResponse<Booking>>('/order/all', {
        params: cleanFilters,
      });
      return data.data;
    },
  });
};

export const useUpdateBookingStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number; status?: string; paymentStatus?: string; paymentMethod?: string }) => {
      // Clean undefined/empty values
      const body = Object.fromEntries(
        Object.entries(updates).filter(([_, v]) => v !== "" && v !== undefined)
      );
      const { data } = await api.put(`/order/${id}`, body);
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      queryClient.invalidateQueries({ queryKey: ['booking', variables.id] });
    },
  });
};

export const useBookingById = (id: number | undefined) => {
  return useQuery({
    queryKey: ['booking', id],
    queryFn: async () => {
      if (!id) return null;
      const { data } = await api.get<{ success: boolean; data: Booking }>(`/order/${id}`);
      return data.data;
    },
    enabled: !!id,
  });
};
