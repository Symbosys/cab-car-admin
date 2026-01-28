import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useState } from "react";
import { useVehicle } from "../api/hooks/useVehicles";
import { toast } from "react-toastify";

const VehicleDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [bookingsPerPage] = useState(5);

  const vehicleId = Number(id);

  // Fetch vehicle details using the hook
  const { data: vehicle, isLoading, isError, error } = useVehicle(vehicleId);

  // Placeholder for bookings until we have a dedicated API for fetching full booking details by vehicle
  // The vehicle object only has { id: number }[] for bookings currently.
  const allBookings: any[] = [];

  const totalPages = Math.ceil(allBookings.length / bookingsPerPage);
  const indexOfLastBooking = currentPage * bookingsPerPage;
  const indexOfFirstBooking = indexOfLastBooking - bookingsPerPage;
  const currentBookings = allBookings.slice(indexOfFirstBooking, indexOfLastBooking);

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  if (isNaN(vehicleId)) {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500">
        Invalid Vehicle ID
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1 md:ml-72 pt-12">
        <Header title="Vehicle details" />
        <main className="p-4 pt-6 min-h-screen bg-gray-50">
          <div className="p-6 rounded-lg shadow-xl mb-6 bg-rose-400">
            {/* Header */}
            <div className="p-6 rounded-lg shadow mb-6 bg-white flex justify-between items-center">
              <header className="font-bold text-lg uppercase">Vehicle Details</header>
              <button
                onClick={() => navigate('/vehicles')}
                className="text-gray-500 hover:text-gray-700 text-sm underline"
              >
                Back to List
              </button>
            </div>

            {isLoading ? (
              <div className="bg-white p-12 rounded-lg flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500"></div>
              </div>
            ) : isError ? (
              <div className="bg-white p-12 rounded-lg text-center text-red-500">
                <p>Error loading details: {(error as Error)?.message || "Unknown error"}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 px-4 py-2 bg-rose-500 text-white rounded hover:bg-rose-600"
                >
                  Retry
                </button>
              </div>
            ) : vehicle ? (
              <>
                {/* Vehicle Images and Initial Details */}
                <div className="bg-white p-6 rounded-lg mb-6 shadow-sm">
                  <div className="flex flex-wrap gap-4 mb-6">
                    {vehicle.images?.url ? (
                      <img
                        src={vehicle.images.url}
                        alt={vehicle.name}
                        className="w-full md:w-96 h-64 rounded-lg object-cover border border-gray-200"
                      />
                    ) : (
                      <div className="w-full md:w-96 h-64 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500">
                        No Image Available
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
                    <div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Vehicle Name:</span>
                        <span className="flex-1">{vehicle.name}</span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Vehicle Type:</span>
                        <span className="flex-1">{vehicle.type?.name || "N/A"}</span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Fuel Type:</span>
                        <span className="flex-1">{vehicle.fuel || "N/A"}</span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Cancellation:</span>
                        <span className="flex-1">{vehicle.cancellationPolicy || "Not specified"}</span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Total Seats:</span>
                        <span className="flex-1">{vehicle.seats} Seater</span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Benefits:</span>
                        <span className="flex-1">{vehicle.benefits || "N/A"}</span>
                      </div>
                    </div>
                    <div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Transmission:</span>
                        <span className="flex-1">{vehicle.transmission || "N/A"}</span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Location:</span>
                        <span className="flex-1">{vehicle.location || "N/A"}</span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Vehicle Number:</span>
                        <span className="flex-1 font-mono">{vehicle.number}</span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">AC:</span>
                        <span className="flex-1">{vehicle.ac ? "Yes" : "No"}</span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Availability:</span>
                        <span className={`flex-1 font-medium ${vehicle.available ? "text-green-600" : "text-red-600"}`}>
                          {vehicle.available ? "Available" : "Unavailable"}
                        </span>
                      </div>
                      <div className="mb-3 flex border-b border-gray-100 pb-2">
                        <span className="font-semibold w-1/3">Features:</span>
                        <span className="flex-1">{vehicle.features || "N/A"}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pricing Details */}
                <div className="bg-white p-6 rounded-lg mb-6 shadow-sm">
                  <header className="font-bold text-lg mb-4 pb-2 border-b text-gray-800">Pricing Details</header>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
                    <div className="space-y-3">
                      <div className="flex justify-between border-b border-gray-50 pb-1">
                        <span className="font-semibold">Price per Km:</span>
                        <span>₹{vehicle.pricePerKm}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-50 pb-1">
                        <span className="font-semibold">Price per Day:</span>
                        <span>₹{vehicle.pricePerDay}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-50 pb-1">
                        <span className="font-semibold">Driver Charge:</span>
                        <span>₹{vehicle.driverCharge}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between border-b border-gray-50 pb-1">
                        <span className="font-semibold">Convenience Fee:</span>
                        <span>₹{vehicle.convenienceFee}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-50 pb-1">
                        <span className="font-semibold">Trip Protection Fee:</span>
                        <span>₹{vehicle.tripProtectionFee}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-50 pb-1">
                        <span className="font-semibold">Refundable Deposit:</span>
                        <span>₹{vehicle.deposit}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Booking Status */}
                <div className="bg-white p-6 rounded-lg mb-6 shadow-sm">
                  <header className="font-bold text-lg mb-4 text-gray-800">Booking Status</header>
                  <div className="flex flex-wrap justify-between items-center">
                    <div className="flex items-center mb-2">
                      <div className={`w-3 h-3 rounded-full mr-2 ${vehicle.bookings && vehicle.bookings.length > 0 ? "bg-green-500" : "bg-gray-400"}`}></div>
                      <span className="text-gray-800 font-medium">
                        {vehicle.bookings && vehicle.bookings.length > 0
                          ? `${vehicle.bookings.length} Active Booking(s)`
                          : "No Active Bookings"}
                      </span>
                    </div>
                    {/* <button className="bg-yellow-400 text-white px-6 py-2 rounded-full hover:bg-yellow-500 transition shadow">
                      Live Track
                    </button> */}
                  </div>
                </div>

                {/* Bookings Table - Placeholder until full booking data is available via API */}
                <div className="bg-white p-6 rounded-lg mb-6 shadow-sm">
                  <header className="font-bold text-lg mb-4 text-gray-800">Recent Bookings</header>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-pink-100 text-sm font-semibold text-gray-700 uppercase">
                          <th className="p-3 rounded-tl-lg">Booking ID</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-center rounded-tr-lg">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {vehicle.bookings && vehicle.bookings.length > 0 ? (
                          vehicle.bookings.map((booking, idx) => (
                            <tr key={booking.id} className="border-t hover:bg-pink-50 transition">
                              <td className="p-3">#{booking.id}</td>
                              <td className="p-3">
                                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                  Recorded
                                </span>
                              </td>
                              <td className="p-3 text-center">
                                <span className="text-xs text-gray-400 italic">Details unavailable</span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={3} className="p-6 text-center text-gray-500 italic">
                              No booking history available for this vehicle.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 justify-end mt-8">
                  <button
                    onClick={() => toast.info("Delete functionality coming soon")}
                    className="bg-red-500 text-white px-6 py-2.5 rounded-full hover:bg-red-600 transition shadow hover:shadow-lg transform active:scale-95"
                  >
                    Remove Car
                  </button>
                  <button
                    onClick={() => navigate(`/edit-vehicle/${vehicle.id}`)}
                    className="bg-green-600 text-white px-6 py-2.5 rounded-full hover:bg-green-700 transition shadow hover:shadow-lg transform active:scale-95"
                  >
                    Edit Car Details
                  </button>
                </div>
              </>
            ) : (
              <div className="bg-white p-12 rounded-lg text-center text-gray-500">
                Vehicle not found
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default VehicleDetails;
