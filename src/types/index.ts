// Re-export vehicle types from vehicleApi for compatibility
export type { Vehicle, VehicleType, CreateVehicleInput } from '../lib/vehicleApi';

export interface Booking {
  id: number;
  vehicleId: number;
  customerId: number;
  pickupDate: string;
  returnDate: string;
  amount: number;
  driver: boolean;
  address?: string;
  status: "Upcoming" | "Ongoing" | "Completed";
  paymentStatus: "Pending" | "Paid" | "Failed" | "Refunded";
  paymentMethod: "Cash" | "Razapay";
  razarPayId?: string;
  car?: {
    id: number;
    name: string;
    number: string;
    images?: string[];
  };
  customer?: {
    id: number;
    name: string;
    mobile: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: number;
  name: string;
  mobile: string;
  email?: string;
  city?: string;
  photo?: string;
  joinedDate: string;
  loyaltyPoints: number;
  createdAt: string;
  updatedAt: string;
  documents?: {
    id: number;
    aadhaarNumber: string | null;
    drivingLicenseNumber: string | null;
    aadhaarVerified: boolean;
    drivingLicenseVerified: boolean;
  };
}

export interface BookingFilters {
  page?: number;
  limit?: number;
  vehicleId?: number;
  customerId?: number;
  customerName?: string;
  status?: "Upcoming" | "Ongoing" | "Completed";
  paymentStatus?: "Pending" | "Paid" | "Failed" | "Refunded";
  paymentMethod?: "Cash" | "Razapay";
  search?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: {
    bookings: T[];
    totalBookings: number;
    totalPages: number;
    currentPage: number;
    count: number;
  };
}

export interface DriverBooking {
  id: number;
  driverId: number;
  customerId: number;
  pickupDate: string;
  returnDate: string;
  amount: number;
  address?: string;
  status: "Upcoming" | "Ongoing" | "Completed";
  paymentStatus: "Pending" | "Paid" | "Failed" | "Refunded";
  paymentMethod: "Cash" | "Razapay";
  razarPayId?: string;
  driver?: {
    id: number;
    name: string;
    mobile: string;
    photo?: string;
  };
  customer?: {
    id: number;
    name: string;
    mobile: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface DriverBookingFilters {
  page?: number;
  limit?: number;
  driverId?: number;
  customerId?: number;
  status?: "Upcoming" | "Ongoing" | "Completed";
  paymentStatus?: "Pending" | "Paid" | "Failed" | "Refunded";
  search?: string;
}

export interface PaginatedDriverResponse<T> {
  success: boolean;
  message: string;
  data: {
    driverBookings: T[];
    totalDriverBookings: number;
    totalPages: number;
    currentPage: number;
    count: number;
  };
}
export interface CustomerFilters {
  page?: number;
  limit?: number;
  search?: string;
}

export interface PaginatedCustomerResponse<T> {
  success: boolean;
  message: string;
  data: {
    users: T[];
    totalUser: number;
    totalPages: number;
    currentPage: number;
    count: number;
  };
}

export interface Driver {
  id: number;
  name: string;
  licenseNumber: string;
  location: string;
  experienceYears: number;
  image?: {
    public_id?: string;
    url?: string;
  };
  available: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DriverFilters {
  page?: number;
  limit?: number;
  search?: string;
  available?: boolean;
  isActive?: boolean;
  experienceYearsMin?: number;
  experienceYearsMax?: number;
}

export interface PaginatedDriversResponse {
  success: boolean;
  message: string;
  data: {
    drivers: Driver[];
    totalDrivers: number;
    totalPages: number;
    currentPage: number;
    count: number;
  };
}
export interface Admin {
  id: number;
  name: string;
  email: string;
  role: "admin" | "sub_admin";
  createdAt: string;
  updatedAt: string;
}

export interface CreateAdminInput {
  name: string;
  email: string;
  password?: string;
  role?: "admin" | "sub_admin";
}
