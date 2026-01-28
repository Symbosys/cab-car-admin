import api from "./api";

// Vehicle type interface matching the backend Car model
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
  images: { public_id: string; url: string };
  createdAt: string;
  updatedAt: string;
}

export interface VehicleType {
  id: number;
  name: string;
  description?: string;
}

// Create vehicle input - matches backend CarSchema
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

// API Response interfaces
interface CreateVehicleResponse {
  success: boolean;
  message: string;
  data: Vehicle;
}

interface GetVehicleTypesResponse {
  success: boolean;
  message: string;
  data: {
    vehicleTypes: VehicleType[];
  };
}

// Add vehicle API call
export const addVehicle = async (data: CreateVehicleInput): Promise<Vehicle> => {
  const formData = new FormData();
  
  // Append all fields to FormData
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (key === "image" && value instanceof File) {
        formData.append("image", value);
      } else if (typeof value === 'boolean') {
        formData.append(key, value.toString());
      } else if (typeof value === 'number') {
        formData.append(key, value.toString());
      } else {
        formData.append(key, value.toString());
      }
    }
  });

  const response = await api.post<CreateVehicleResponse>("/vehicles", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  
  return response.data.data;
};

// Get all vehicle types
export const getVehicleTypes = async (): Promise<VehicleType[]> => {
  const response = await api.get<GetVehicleTypesResponse>("/vehicle-types");
  return response.data.data.vehicleTypes;
};

interface SingleVehicleTypeResponse {
  success: boolean;
  message: string;
  data: VehicleType;
}

// Create vehicle type
export const createVehicleType = async (data: { name: string; description?: string }): Promise<VehicleType> => {
  const response = await api.post<SingleVehicleTypeResponse>("/vehicle-types", data);
  return response.data.data;
};

// Update vehicle type
export const updateVehicleType = async (id: number, data: { name: string; description?: string }): Promise<VehicleType> => {
  const response = await api.put<SingleVehicleTypeResponse>(`/vehicle-types/${id}`, data);
  return response.data.data;
};

// Delete vehicle type
export const deleteVehicleType = async (id: number): Promise<void> => {
  await api.delete(`/vehicle-types/${id}`);
};

// Get all vehicles
export const getVehicles = async (params?: {
  page?: number;
  limit?: number;
  search?: string;
  typeId?: number;
  available?: boolean;
}): Promise<{ cars: Vehicle[]; totalCar: number; totalPage: number; currentPage: number }> => {
  const response = await api.get("/vehicles", { params });
  return response.data.data;
};

// Get vehicle by ID
export const getVehicleById = async (id: number): Promise<Vehicle> => {
  const response = await api.get(`/vehicles/${id}`);
  return response.data.data;
};

// Update vehicle
export const updateVehicle = async (id: number, data: Partial<CreateVehicleInput>): Promise<Vehicle> => {
  const formData = new FormData();
  
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (key === "image" && value instanceof File) {
        formData.append("image", value);
      } else if (typeof value === 'boolean') {
        formData.append(key, value.toString());
      } else if (typeof value === 'number') {
        formData.append(key, value.toString());
      } else {
        formData.append(key, value.toString());
      }
    }
  });

  const response = await api.put(`/vehicles/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  
  return response.data.data;
};