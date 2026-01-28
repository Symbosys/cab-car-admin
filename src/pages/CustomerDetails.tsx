import { useQuery } from "@tanstack/react-query";
import { Calendar, ChevronLeft, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCustomerById } from "../api/hooks/useCustomer";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import api from "../lib/api";

// Define Booking type locally for this view's history
interface QuickBooking {
  id: number;
  car: { name: string; number: string };
  pickupDate: string;
  returnDate: string;
  status: string;
  amount: number;
}

interface QuickBookingsResponse {
  success: boolean;
  data: {
    bookings: QuickBooking[];
    totalBookings: number;
    totalPages: number;
  };
}

const CustomerDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const bookingsPerPage = 5;

  // Use current customer hook
  const { data: customer, isLoading: customerLoading, error: customerError } = useCustomerById(id);

  // Debug log
  useEffect(() => {
    if (customer) {
      console.log('Rendering details for customer:', customer);
    }
  }, [customer]);

  // Fetch customer bookings
  const { data: bookingsData, isLoading: bookingsLoading } = useQuery({
    queryKey: ["customerBookings", id, currentPage],
    queryFn: async () => {
      const { data } = await api.get<QuickBookingsResponse>(`/order/all`, {
        params: {
          customerId: id,
          page: currentPage,
          limit: bookingsPerPage
        }
      });
      return data.data;
    },
    enabled: !!id && id !== 'total',
  });

  if (customerLoading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 md:ml-64 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-500 font-medium">Fetching customer profile...</p>
        </div>
      </div>
    );
  }

  if (customerError || !customer || !customer.name) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 md:ml-64 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mb-6">
            <User className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Profile Not Found</h2>
          <p className="text-gray-500 mb-8 max-w-xs">We couldn't retrieve the details for this customer. They may have been removed or the ID is invalid.</p>
          <button
            onClick={() => navigate('/customers')}
            className="px-8 py-3 bg-rose-500 text-white font-bold rounded-xl shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" /> Back to Directory
          </button>
          {customerError && (
            <p className="mt-4 text-xs text-red-400 font-mono">
              Error: {(customerError as any).message || 'Unknown error'}
            </p>
          )}
        </div>
      </div>
    );
  }

  const bookings = bookingsData?.bookings || [];
  const totalPages = bookingsData?.totalPages || 1;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 md:ml-64 pt-16">
        <Header title="Customer Profile" />

        <main className="p-6 max-w-7xl mx-auto w-full">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => navigate('/customers')}
              className="flex items-center gap-2 text-gray-400 hover:text-rose-600 transition-colors font-bold text-sm uppercase tracking-wider"
            >
              <ChevronLeft className="w-5 h-5" /> Back to Customers
            </button>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-rose-100 text-rose-600 rounded-full text-[10px] font-black uppercase">Active Member</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Profile Statistics Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col items-center">
                <div className="relative mb-6">
                  <div className="w-32 h-32 bg-rose-500 rounded-[2.5rem] flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-rose-200 overflow-hidden transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                    {customer.photo ? (
                      <img src={customer.photo} alt={customer.name} className="w-full h-full object-cover" />
                    ) : (
                      customer.name[0]?.toUpperCase() || '?'
                    )}
                  </div>
                </div>

                <h2 className="text-2xl font-black text-gray-900 mb-1">{customer.name}</h2>
                <p className="text-gray-400 font-bold text-xs uppercase tracking-[0.2em] mb-8">Member since {new Date(customer.createdAt).getFullYear()}</p>

                <div className="grid grid-cols-2 gap-4 w-full mb-8">
                  <div className="bg-gray-50 p-4 rounded-2xl text-center">
                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Loyalty</p>
                    <p className="text-xl font-black text-rose-500">{customer.loyaltyPoints || 0}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl text-center">
                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Bookings</p>
                    <p className="text-xl font-black text-gray-900">{bookingsData?.totalBookings || 0}</p>
                  </div>
                </div>

                <div className="w-full space-y-3">
                  <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <div className="text-left overflow-hidden">
                      <p className="text-[10px] text-gray-400 font-black uppercase">Email Address</p>
                      <p className="text-sm font-bold text-gray-700 truncate">{customer.email || 'Not verified'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <div className="text-left">
                      <p className="text-[10px] text-gray-400 font-black uppercase">Contact number</p>
                      <p className="text-sm font-bold text-gray-700">{customer.mobile}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-50 hover:bg-gray-50 transition-colors">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <div className="text-left">
                      <p className="text-[10px] text-gray-400 font-black uppercase">Assigned City</p>
                      <p className="text-sm font-bold text-gray-700">{customer.city || 'Global'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Documents */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Verifications</h3>
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                </div>
                <div className="space-y-4">
                  <div className={`p-4 rounded-2xl flex items-center justify-between ${customer.documents?.aadhaarNumber ? 'bg-green-50/50 border border-green-100' : 'bg-gray-50 border border-gray-100'}`}>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400">Aadhaar Verification</p>
                      <p className="text-xs font-bold text-gray-700 mt-1">{customer.documents?.aadhaarNumber ? customer.documents.aadhaarNumber : 'Not Submitted'}</p>
                    </div>
                    {customer.documents?.aadhaarNumber && <span className="text-green-600 font-bold text-[10px]">Verified ✓</span>}
                  </div>
                  <div className={`p-4 rounded-2xl flex items-center justify-between ${customer.documents?.drivingLicenseNumber ? 'bg-blue-50/50 border border-blue-100' : 'bg-gray-50 border border-gray-100'}`}>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400">Driver's License</p>
                      <p className="text-xs font-bold text-gray-700 mt-1">{customer.documents?.drivingLicenseNumber ? customer.documents.drivingLicenseNumber : 'Not Submitted'}</p>
                    </div>
                    {customer.documents?.drivingLicenseNumber && <span className="text-blue-600 font-bold text-[10px]">Verified ✓</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Booking History Table Column */}
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-white">
                  <div>
                    <h3 className="text-xl font-black text-gray-900">Rental History</h3>
                    <p className="text-sm text-gray-400 font-medium">Tracking all car rental activity</p>
                  </div>
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400">
                    <Clock className="w-6 h-6" />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50/30 text-[10px] uppercase tracking-[0.2em] font-black text-gray-400">
                        <th className="px-8 py-5">Vehicle</th>
                        <th className="px-8 py-5">Rental Timeline</th>
                        <th className="px-8 py-5 text-center">Status</th>
                        <th className="px-8 py-5 text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {bookingsLoading ? (
                        <tr><td colSpan={4} className="p-20 text-center"><div className="flex justify-center"><div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin"></div></div></td></tr>
                      ) : bookings.length > 0 ? (
                        bookings.map((booking) => (
                          <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors group">
                            <td className="px-8 py-6">
                              <div className="flex flex-col">
                                <span className="font-black text-gray-900 group-hover:text-rose-600 transition-colors">{booking.car.name}</span>
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">{booking.car.number}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <div className="flex flex-col gap-1">
                                <span className="text-xs font-bold text-gray-600 flex items-center gap-2">
                                  <Calendar className="w-3 h-3" />
                                  {new Date(booking.pickupDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                                <span className="text-[10px] font-medium text-gray-400 ml-5">until {new Date(booking.returnDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6 text-center">
                              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${booking.status === "Completed" ? "bg-green-100 text-green-700" :
                                  booking.status === "Ongoing" ? "bg-blue-100 text-blue-700" :
                                    "bg-orange-100 text-orange-700"
                                }`}>
                                {booking.status}
                              </span>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <button
                                onClick={() => navigate(`/bookings/${booking.id}`)}
                                className="w-10 h-10 bg-gray-50 text-gray-400 group-hover:bg-rose-500 group-hover:text-white rounded-xl flex items-center justify-center transition-all shadow-sm"
                              >
                                <ChevronLeft className="w-5 h-5 rotate-180" />
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="px-8 py-20 text-center">
                            <div className="flex flex-col items-center opacity-20">
                              <Clock className="w-12 h-12 mb-2" />
                              <p className="font-black uppercase tracking-widest text-xs">No activity yet</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="p-8 border-t border-gray-50 flex items-center justify-between bg-gray-50/20">
                    <p className="text-xs font-bold text-gray-400 uppercase">Total {bookingsData?.totalBookings || 0} Records</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-gray-600 disabled:opacity-30 hover:shadow-md transition-all"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <div className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-xs font-black text-gray-900 shadow-sm">
                        {currentPage}
                      </div>
                      <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-gray-600 disabled:opacity-30 hover:shadow-md transition-all"
                      >
                        <ChevronLeft className="w-5 h-5 rotate-180" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Actions / Balance */}
              <div className="bg-linear-to-r from-gray-900 to-gray-800 rounded-3xl p-8 text-white relative overflow-hidden group shadow-xl">
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div>
                    <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.25em] mb-2">Member Account</h4>
                    <p className="text-xl font-bold">Standard Profile</p>
                    <p className="text-gray-400 text-xs mt-1">Verified via Mobile {customer.mobile}</p>
                  </div>
                  <button className="px-6 py-3 bg-white text-gray-900 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all shadow-lg active:scale-95">
                    Manage Documents
                  </button>
                </div>
                <ShieldCheck className="absolute -right-6 -bottom-6 w-32 h-32 text-white opacity-[0.03] group-hover:scale-110 transition-transform duration-700" />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

// Local User icon since lucide might not have been imported correctly or for safety
const User = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

export default CustomerDetails;