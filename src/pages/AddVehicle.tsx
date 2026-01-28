import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addVehicle, getVehicleTypes, CreateVehicleInput } from "../lib/vehicleApi";
import { useState } from "react";
import { toast } from "react-toastify";

// Form data interface - all string values from HTML inputs
interface VehicleFormValues {
  name: string;
  number: string;
  typeId: string;
  fuel: string;
  transmission: string;
  ac: string;
  seats: string;
  available: string;
  location: string;
  features: string;
  benefits: string;
  cancellationPolicy: string;
  pricePerKm: string;
  pricePerHour: string;
  pricePerDay: string;
  driverCharge: string;
  convenienceFee: string;
  tripProtectionFee: string;
  deposit: string;
}

const AddVehicle = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Fetch vehicle types
  const { data: vehicleTypes, isLoading: typesLoading } = useQuery({
    queryKey: ["vehicleTypes"],
    queryFn: getVehicleTypes,
  });

  // Form setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VehicleFormValues>({
    defaultValues: {
      name: "",
      number: "",
      typeId: "",
      fuel: "Petrol",
      transmission: "Manual",
      available: "true",
      ac: "false",
      seats: "5",
      location: "",
      features: "",
      benefits: "",
      cancellationPolicy: "",
      pricePerKm: "0",
      pricePerHour: "0",
      pricePerDay: "0",
      driverCharge: "0",
      convenienceFee: "0",
      tripProtectionFee: "0",
      deposit: "0",
    },
  });

  // Mutation for adding vehicle
  const mutation = useMutation({
    mutationFn: (data: CreateVehicleInput) => addVehicle(data),
    onSuccess: () => {
      toast.success("Vehicle added successfully!");
      queryClient.invalidateQueries({ queryKey: ["vehicles"] });
      queryClient.invalidateQueries({ queryKey: ["totalCars"] });
      reset();
      setSelectedImage(null);
      setImagePreview(null);
      setTimeout(() => navigate("/vehicles"), 1500);
    },
    onError: (error: unknown) => {
      const axiosError = error as { response?: { data?: { message?: string } } };
      const message = axiosError.response?.data?.message || "Failed to add vehicle";
      toast.error(message);
    },
  });

  // Handle image selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Form submission - transform and validate
  const onSubmit = (formData: VehicleFormValues) => {
    // Validate required fields
    if (!formData.name.trim()) {
      toast.error("Vehicle name is required");
      return;
    }

    if (!formData.number.trim()) {
      toast.error("Vehicle number is required");
      return;
    }

    if (!selectedImage) {
      toast.error("Please select an image for the vehicle");
      return;
    }

    const seats = parseInt(formData.seats, 10);
    if (isNaN(seats) || seats < 1 || seats > 50) {
      toast.error("Seats must be between 1 and 50");
      return;
    }

    const driverCharge = parseFloat(formData.driverCharge);
    if (isNaN(driverCharge) || driverCharge < 0) {
      toast.error("Driver charge cannot be negative");
      return;
    }

    // Build the API payload
    const payload: CreateVehicleInput = {
      name: formData.name.trim(),
      number: formData.number.trim().toUpperCase(),
      typeId: formData.typeId ? parseInt(formData.typeId, 10) : undefined,
      fuel: formData.fuel || undefined,
      transmission: formData.transmission || undefined,
      ac: formData.ac === "true",
      seats: seats,
      available: formData.available === "true",
      location: formData.location.trim() || undefined,
      features: formData.features.trim() || undefined,
      benefits: formData.benefits.trim() || undefined,
      cancellationPolicy: formData.cancellationPolicy.trim() || undefined,
      pricePerKm: formData.pricePerKm ? parseFloat(formData.pricePerKm) : 0,
      pricePerHour: formData.pricePerHour ? parseFloat(formData.pricePerHour) : 0,
      pricePerDay: formData.pricePerDay ? parseFloat(formData.pricePerDay) : 0,
      driverCharge: driverCharge,
      convenienceFee: formData.convenienceFee ? parseFloat(formData.convenienceFee) : 0,
      tripProtectionFee: formData.tripProtectionFee ? parseFloat(formData.tripProtectionFee) : 0,
      deposit: formData.deposit ? parseFloat(formData.deposit) : undefined,
      image: selectedImage,
    };

    mutation.mutate(payload);
  };

  // Handle reset
  const handleReset = () => {
    reset();
    setSelectedImage(null);
    setImagePreview(null);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1 md:ml-72 pt-12">
        <Header title="Add Vehicle" />
        <main className="p-4 pt-6 min-h-screen bg-gray-50">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Vehicle Details Section */}
            <div className="p-6 rounded-xl shadow-lg mb-6 bg-white border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-rose-500 rounded-full"></span>
                Vehicle Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Vehicle Name */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Vehicle Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition ${errors.name ? "border-red-500 bg-red-50" : "border-gray-300"
                      }`}
                    placeholder="e.g., Maruti Swift"
                    {...register("name", { required: "Vehicle name is required" })}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Vehicle Number */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Vehicle Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition uppercase ${errors.number ? "border-red-500 bg-red-50" : "border-gray-300"
                      }`}
                    placeholder="e.g., MH-01-AB-1234"
                    {...register("number", { required: "Vehicle number is required" })}
                  />
                  {errors.number && (
                    <p className="text-red-500 text-xs mt-1">{errors.number.message}</p>
                  )}
                </div>

                {/* Vehicle Type */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Vehicle Type
                  </label>
                  {typesLoading ? (
                    <div className="border rounded-lg px-4 py-2.5 bg-gray-100 text-gray-500">
                      Loading types...
                    </div>
                  ) : (
                    <select
                      className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                      {...register("typeId")}
                    >
                      <option value="">Select type</option>
                      {vehicleTypes?.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.name}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {/* Fuel Type */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">Fuel Type</label>
                  <select
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    {...register("fuel")}
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="CNG">CNG</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>

                {/* Transmission */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">Transmission</label>
                  <select
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    {...register("transmission")}
                  >
                    <option value="Manual">Manual</option>
                    <option value="Automatic">Automatic</option>
                  </select>
                </div>

                {/* Seats */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Total Seats <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition ${errors.seats ? "border-red-500 bg-red-50" : "border-gray-300"
                      }`}
                    placeholder="e.g., 5"
                    {...register("seats", { required: "Seats is required" })}
                  />
                  {errors.seats && (
                    <p className="text-red-500 text-xs mt-1">{errors.seats.message}</p>
                  )}
                </div>

                {/* AC */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">AC</label>
                  <select
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    {...register("ac")}
                  >
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>

                {/* Availability */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">Availability</label>
                  <select
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    {...register("available")}
                  >
                    <option value="true">Available</option>
                    <option value="false">Unavailable</option>
                  </select>
                </div>

                {/* Location */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">Location</label>
                  <input
                    type="text"
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    placeholder="e.g., Mumbai Central"
                    {...register("location")}
                  />
                </div>

                {/* Features - Full Width */}
                <div className="flex flex-col md:col-span-2 lg:col-span-3">
                  <label className="mb-2 text-sm font-semibold text-gray-700">Features</label>
                  <textarea
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition resize-none"
                    rows={2}
                    placeholder="e.g., Bluetooth, GPS, USB Charging, Sunroof"
                    {...register("features")}
                  />
                </div>

                {/* Benefits - Full Width */}
                <div className="flex flex-col md:col-span-2 lg:col-span-3">
                  <label className="mb-2 text-sm font-semibold text-gray-700">Benefits</label>
                  <textarea
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition resize-none"
                    rows={2}
                    placeholder="e.g., Free cancellation, 24/7 support, Insurance included"
                    {...register("benefits")}
                  />
                </div>

                {/* Cancellation Policy - Full Width */}
                <div className="flex flex-col md:col-span-2 lg:col-span-3">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Cancellation Policy
                  </label>
                  <textarea
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition resize-none"
                    rows={2}
                    placeholder="e.g., Full refund if cancelled 24 hours before pickup"
                    {...register("cancellationPolicy")}
                  />
                </div>

                {/* Image Upload */}
                <div className="flex flex-col md:col-span-2 lg:col-span-3">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Vehicle Image <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-start gap-4">
                    <div className="flex-1">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="border border-gray-300 rounded-lg px-4 py-2.5 w-full focus:outline-none focus:ring-2 focus:ring-rose-400 transition file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-rose-50 file:text-rose-700 hover:file:bg-rose-100"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Supported formats: JPG, PNG, WebP. Max size: 5MB
                      </p>
                    </div>
                    {imagePreview && (
                      <div className="relative">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-24 h-24 object-cover rounded-lg border border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedImage(null);
                            setImagePreview(null);
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing Details Section */}
            <div className="p-6 rounded-xl shadow-lg mb-6 bg-white border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-green-500 rounded-full"></span>
                Pricing Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Price Per Km */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Price Per Km (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    placeholder="e.g., 12"
                    {...register("pricePerKm")}
                  />
                </div>

                {/* Price Per Hour */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Price Per Hour (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    placeholder="e.g., 100"
                    {...register("pricePerHour")}
                  />
                </div>

                {/* Price Per Day */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Price Per Day (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    placeholder="e.g., 1500"
                    {...register("pricePerDay")}
                  />
                </div>

                {/* Driver Charge */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Driver Charge (₹) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className={`border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition ${errors.driverCharge ? "border-red-500 bg-red-50" : "border-gray-300"
                      }`}
                    placeholder="e.g., 500"
                    {...register("driverCharge", { required: "Driver charge is required" })}
                  />
                  {errors.driverCharge && (
                    <p className="text-red-500 text-xs mt-1">{errors.driverCharge.message}</p>
                  )}
                </div>

                {/* Convenience Fee */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Convenience Fee (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    placeholder="e.g., 50"
                    {...register("convenienceFee")}
                  />
                </div>

                {/* Trip Protection Fee */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Trip Protection Fee (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    placeholder="e.g., 100"
                    {...register("tripProtectionFee")}
                  />
                </div>

                {/* Refundable Deposit */}
                <div className="flex flex-col">
                  <label className="mb-2 text-sm font-semibold text-gray-700">
                    Refundable Deposit (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
                    placeholder="e.g., 2000"
                    {...register("deposit")}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-end mt-8 gap-3">
                <button
                  type="button"
                  className="px-6 py-2.5 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition focus:outline-none focus:ring-2 focus:ring-gray-400"
                  onClick={() => navigate("/vehicles")}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="px-6 py-2.5 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  onClick={handleReset}
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className={`px-8 py-2.5 bg-rose-500 text-white font-semibold rounded-lg shadow-lg hover:bg-rose-600 transition focus:outline-none focus:ring-2 focus:ring-rose-400 ${mutation.isPending ? "opacity-60 cursor-not-allowed" : ""
                    }`}
                >
                  {mutation.isPending ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Adding...
                    </span>
                  ) : (
                    "Add Vehicle"
                  )}
                </button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default AddVehicle;