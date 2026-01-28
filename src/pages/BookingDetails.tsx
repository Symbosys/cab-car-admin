import { useNavigate, useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useBookingById, useUpdateBookingStatus } from "../api/hooks/useOrder";
import { useDriverBookingById, useUpdateDriverBookingStatus } from "../api/hooks/useDriverOrder";
import { Calendar, Car, User, CreditCard, ChevronLeft, Printer, CheckCircle, Clock, MapPin, ShieldCheck } from "lucide-react";
import { Booking, DriverBooking } from "../types";

interface BookingDetailsProps {
  isDriverBooking?: boolean;
}

const BookingDetails = ({ isDriverBooking = false }: BookingDetailsProps) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const bookingId = Number(id);

  // Conditional hooks based on type
  const carBookingResult = useBookingById(isDriverBooking ? undefined : bookingId);
  const driverBookingResult = useDriverBookingById(isDriverBooking ? bookingId : undefined);

  const carUpdateMutation = useUpdateBookingStatus();
  const driverUpdateMutation = useUpdateDriverBookingStatus();

  // Unified data access
  const booking = isDriverBooking ? driverBookingResult.data : carBookingResult.data;
  const isLoading = isDriverBooking ? driverBookingResult.isLoading : carBookingResult.isLoading;
  const error = isDriverBooking ? driverBookingResult.error : carBookingResult.error;
  const updateMutation = isDriverBooking ? driverUpdateMutation : carUpdateMutation;

  const handleStatusUpdate = async (status: string) => {
    try {
      await updateMutation.mutateAsync({ id: bookingId, status });
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 md:ml-64 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-rose-500 border-t-transparent"></div>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 md:ml-64 flex flex-col items-center justify-center gap-4">
          <p className="text-red-500 font-medium">Error loading booking details</p>
          <button
            onClick={() => navigate(isDriverBooking ? '/driver-bookings' : '/bookings')}
            className="text-rose-600 font-semibold hover:underline flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" /> Back to {isDriverBooking ? 'Driver Bookings' : 'Bookings'}
          </button>
        </div>
      </div>
    );
  }

  // Type-safe accessors
  const customer = booking.customer;
  const status = booking.status;
  const paymentStatus = booking.paymentStatus;
  const amount = booking.amount;
  const pickupDate = booking.pickupDate;
  const returnDate = booking.returnDate;
  const address = booking.address;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 md:ml-64 pt-16">
        <Header title={isDriverBooking ? "Driver Booking Details" : "Car Booking Details"} />

        <main className="p-6">
          <button
            onClick={() => navigate(isDriverBooking ? '/driver-bookings' : '/bookings')}
            className="mb-6 flex items-center gap-2 text-gray-500 hover:text-rose-600 transition-colors font-medium"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to {isDriverBooking ? 'Driver Bookings' : 'Bookings'}
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <span className="text-sm font-semibold text-rose-500 uppercase tracking-wider">
                      {isDriverBooking ? 'Driver Booking ID' : 'Car Booking ID'}
                    </span>
                    <h1 className="text-3xl font-black text-gray-900 mt-1">#{booking.id}</h1>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${status === "Completed" ? "bg-green-100 text-green-700" :
                        status === "Ongoing" ? "bg-blue-100 text-blue-700" :
                          "bg-orange-100 text-orange-700"
                      }`}>
                      {status}
                    </span>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${paymentStatus === "Paid" ? "bg-green-100 text-green-700" :
                        paymentStatus === "Pending" ? "bg-yellow-100 text-yellow-700" :
                          "bg-red-100 text-red-700"
                      }`}>
                      {paymentStatus}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center shrink-0 text-rose-500">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Duration</p>
                      <p className="text-gray-900 font-bold mt-1">
                        {new Date(pickupDate).toLocaleDateString()} - {new Date(returnDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0 text-blue-500">
                      {isDriverBooking ? <ShieldCheck className="w-6 h-6" /> : <Car className="w-6 h-6" />}
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Service Type</p>
                      <p className="text-gray-900 font-bold mt-1">
                        {isDriverBooking ? "Personal Chauffeur" : (booking as Booking).driver ? "Chauffeur Driven" : "Self Drive"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center shrink-0 text-green-500">
                      <CreditCard className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Total Amount</p>
                      <p className="text-2xl font-black text-gray-900 mt-1">₹{amount}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center shrink-0 text-purple-500">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Address</p>
                      <p className="text-gray-900 font-bold mt-1">{address || "Main Branch"}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-wrap gap-4">
                <button
                  onClick={() => handleStatusUpdate('Ongoing')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-200"
                >
                  <Clock className="w-5 h-5" /> Start Service
                </button>
                <button
                  onClick={() => handleStatusUpdate('Completed')}
                  className="px-6 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all flex items-center gap-2 shadow-lg shadow-green-200"
                >
                  <CheckCircle className="w-5 h-5" /> Mark Completed
                </button>
                <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all flex items-center gap-2">
                  <Printer className="w-5 h-5" /> Print Invoice
                </button>
              </div>
            </div>

            {/* Side Details */}
            <div className="space-y-6">
              {/* Asset Card (Car or Driver) */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  {isDriverBooking ? <User className="w-5 h-5 text-rose-500" /> : <Car className="w-5 h-5 text-rose-500" />}
                  {isDriverBooking ? "Driver Information" : "Vehicle Information"}
                </h3>
                <div className="space-y-4">
                  {isDriverBooking ? (
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 text-2xl font-bold uppercase">
                        {(booking as DriverBooking).driver?.name?.[0] || 'D'}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-xl">{(booking as DriverBooking).driver?.name || 'Loading...'}</h4>
                        <p className="text-gray-500 font-medium text-sm">{(booking as DriverBooking).driver?.mobile}</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="w-full h-40 bg-gray-100 rounded-xl overflow-hidden">
                        {(booking as Booking).car?.images?.[0] ? (
                          <img src={`http://localhost:5000/${(booking as Booking).car?.images?.[0]}`} alt={(booking as Booking).car?.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-xl">{(booking as Booking).car?.name}</h4>
                        <p className="text-gray-500 font-medium uppercase tracking-wider text-sm">{(booking as Booking).car?.number}</p>
                      </div>
                    </>
                  )}
                  <button
                    onClick={() => {
                      if (isDriverBooking) {
                        navigate(`/drivers/${(booking as DriverBooking).driverId}`);
                      } else {
                        navigate(`/vehicleDetails/${(booking as Booking).vehicleId}`);
                      }
                    }}
                    className="w-full py-3 border-2 border-rose-500 text-rose-500 rounded-xl font-bold hover:bg-rose-50 transition-all"
                  >
                    View {isDriverBooking ? 'Driver' : 'Vehicle'} Details
                  </button>
                </div>
              </div>

              {/* Customer Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-rose-500" /> Customer Information
                </h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-rose-500 font-bold text-2xl uppercase">
                    {customer?.name?.[0] || '?'}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{customer?.name || 'Loading...'}</h4>
                    <p className="text-gray-500 text-sm">{customer?.mobile}</p>
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/CustomerDetails/${booking.customerId}`)}
                  className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg shadow-gray-200"
                >
                  View Profile
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BookingDetails;