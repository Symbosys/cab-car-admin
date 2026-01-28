import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import { DriverBooking, DriverBookingFilters, PaginatedDriverResponse } from '../../types';

export const useDriverBookings = (filters: DriverBookingFilters) => {
  // Filter out empty strings and undefined values
  const cleanFilters = Object.fromEntries(
    Object.entries(filters).filter(([_, v]) => v !== "" && v !== undefined)
  );

  return useQuery({
    queryKey: ['driverBookings', cleanFilters],
    queryFn: async () => {
      const { data } = await api.get<PaginatedDriverResponse<DriverBooking>>('/driver-booking/all', {
        params: cleanFilters,
      });
      return data.data;
    },
  });
};

export const useUpdateDriverBookingStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number; status?: string; paymentStatus?: string; paymentMethod?: string }) => {
      // Clean undefined/empty values
      const body = Object.fromEntries(
        Object.entries(updates).filter(([_, v]) => v !== "" && v !== undefined)
      );
      const { data } = await api.put(`/driver-booking/${id}`, body);
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['driverBookings'] });
      queryClient.invalidateQueries({ queryKey: ['driverBooking', variables.id] });
    },
  });
};

export const useDriverBookingById = (id: number | undefined) => {
  return useQuery({
    queryKey: ['driverBooking', id],
    queryFn: async () => {
      if (!id) return null;
      const { data } = await api.get<{ success: boolean; data: DriverBooking }>(`/driver-booking/${id}`);
      return data.data;
    },
    enabled: !!id,
  });
};
