import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';

// =====================
// Types
// =====================

export interface Vehicle {
  id: number;
  name: string;
  number: string;
  typeId?: number;
  type?: VehicleType;
  fuel?: string;
  transmission?: string;
  ac: boolean;
  seats: number;
  available: boolean;
  location?: string;
  latitude?: number;
  longitude?: number;
  features?: string;
  benefits?: string;
  cancellationPolicy?: string;
  pricePerKm?: number;
  pricePerHour?: number;
  pricePerDay?: number;
  driverCharge: number;
  convenienceFee?: number;
  tripProtectionFee?: number;
  deposit?: number;
  images?: { public_id: string; url: string };
  bookings?: { id: number }[];
  createdAt: string;
  updatedAt: string;
}

export interface VehicleType {
  id: number;
  name: string;
  description?: string;
}

export interface VehiclesResponse {
  success: boolean;
  message: string;
  data: {
    cars: Vehicle[];
    totalCar: number;
    totalPage: number;
    currentPage: number;
    count: number;
  };
}

export interface VehicleResponse {
  success: boolean;
  message: string;
  data: Vehicle;
}

export interface VehicleFilters {
  page?: number;
  limit?: number;
  search?: string;
  typeId?: number;
  ac?: boolean;
  seats?: number;
  available?: boolean;
  pricePerKmMax?: number;
  pricePerDayMax?: number;
  driverChargeMax?: number;
  sortBy?: 'seats' | 'pricePerKm' | 'pricePerDay' | 'driverCharge' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

export interface CreateVehicleInput {
  name: string;
  number: string;
  typeId?: number;
  fuel?: string;
  transmission?: string;
  ac?: boolean;
  seats: number;
  available?: boolean;
  location?: string;
  latitude?: number;
  longitude?: number;
  features?: string;
  benefits?: string;
  cancellationPolicy?: string;
  pricePerKm?: number;
  pricePerHour?: number;
  pricePerDay?: number;
  driverCharge: number;
  convenienceFee?: number;
  tripProtectionFee?: number;
  deposit?: number;
  image?: File;
}

// =====================
// API Functions
// =====================

/**
 * Fetch all vehicles with optional filters
 */
const fetchVehicles = async (filters: VehicleFilters = {}): Promise<VehiclesResponse['data']> => {
  const params = new URLSearchParams();
  
  if (filters.page) params.append('page', filters.page.toString());
  if (filters.limit) params.append('limit', filters.limit.toString());
  if (filters.search) params.append('search', filters.search);
  if (filters.typeId !== undefined) params.append('typeId', filters.typeId.toString());
  if (filters.ac !== undefined) params.append('ac', filters.ac.toString());
  if (filters.seats !== undefined) params.append('seats', filters.seats.toString());
  if (filters.available !== undefined) params.append('available', filters.available.toString());
  if (filters.pricePerKmMax !== undefined) params.append('pricePerKmMax', filters.pricePerKmMax.toString());
  if (filters.pricePerDayMax !== undefined) params.append('pricePerDayMax', filters.pricePerDayMax.toString());
  if (filters.driverChargeMax !== undefined) params.append('driverChargeMax', filters.driverChargeMax.toString());
  if (filters.sortBy) params.append('sortBy', filters.sortBy);
  if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);

  const response = await api.get<VehiclesResponse>(`/vehicles?${params.toString()}`);
  return response.data.data;
};

/**
 * Fetch single vehicle by ID
 */
const fetchVehicleById = async (id: number): Promise<Vehicle> => {
  const response = await api.get<VehicleResponse>(`/vehicles/${id}`);
  return response.data.data;
};

/**
 * Create a new vehicle
 */
const createVehicle = async (data: CreateVehicleInput): Promise<Vehicle> => {
  const formData = new FormData();
  
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (key === 'image' && value instanceof File) {
        formData.append('image', value);
      } else if (typeof value === 'boolean') {
        formData.append(key, value.toString());
      } else if (typeof value === 'number') {
        formData.append(key, value.toString());
      } else {
        formData.append(key, value.toString());
      }
    }
  });

  const response = await api.post<VehicleResponse>('/vehicles', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  
  return response.data.data;
};

/**
 * Update an existing vehicle
 */
const updateVehicle = async ({ id, data }: { id: number; data: Partial<CreateVehicleInput> }): Promise<Vehicle> => {
  const formData = new FormData();
  
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (key === 'image' && value instanceof File) {
        formData.append('image', value);
      } else if (typeof value === 'boolean') {
        formData.append(key, value.toString());
      } else if (typeof value === 'number') {
        formData.append(key, value.toString());
      } else {
        formData.append(key, value.toString());
      }
    }
  });

  const response = await api.put<VehicleResponse>(`/vehicles/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  
  return response.data.data;
};

// =====================
// React Query Hooks
// =====================

/**
 * Hook to fetch all vehicles with filters and pagination
 */
export const useVehicles = (filters: VehicleFilters = {}) => {
  return useQuery({
    queryKey: ['vehicles', filters],
    queryFn: () => fetchVehicles(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

/**
 * Hook to fetch a single vehicle by ID
 */
export const useVehicle = (id: number, enabled = true) => {
  return useQuery({
    queryKey: ['vehicle', id],
    queryFn: () => fetchVehicleById(id),
    enabled: enabled && id > 0,
    staleTime: 5 * 60 * 1000,
  });
};

/**
 * Hook to create a new vehicle
 */
export const useCreateVehicle = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createVehicle,
    onSuccess: () => {
      // Invalidate and refetch vehicles list
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['totalCars'] });
    },
  });
};

/**
 * Hook to update an existing vehicle
 */
export const useUpdateVehicle = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateVehicle,
    onSuccess: (data) => {
      // Update the specific vehicle in cache
      queryClient.setQueryData(['vehicle', data.id], data);
      // Invalidate vehicles list to refetch with updated data
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });
};
