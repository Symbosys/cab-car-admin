import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { ChevronLeft, User, MapPin, Briefcase, Calendar, Shield, Clock, Star, ExternalLink } from "lucide-react";
import { useDriverById } from "../api/hooks/useDriver";
import { useQuery } from "@tanstack/react-query";
import api from "../lib/api";

interface QuickDriverBooking {
    id: number;
    pickupDate: string;
    returnDate: string;
    status: string;
    amount: number;
    customer: {
        name: string;
        mobile: string;
    };
}

interface QuickDriverBookingsResponse {
    success: boolean;
    data: {
        driverBookings: QuickDriverBooking[];
        totalDriverBookings: number;
        totalPages: number;
    };
}

const DriverDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState<number>(1);
    const bookingsPerPage = 5;

    const { data: driver, isLoading: driverLoading, error: driverError } = useDriverById(id);

    // Fetch driver's booking history
    const { data: bookingsData, isLoading: bookingsLoading } = useQuery({
        queryKey: ["driverBookingHistory", id, currentPage],
        queryFn: async () => {
            const { data } = await api.get<QuickDriverBookingsResponse>(`/driver-booking/all`, {
                params: {
                    driverId: id,
                    page: currentPage,
                    limit: bookingsPerPage
                }
            });
            return data.data;
        },
        enabled: !!id,
    });

    if (driverLoading) {
        return (
            <div className="flex min-h-screen bg-gray-50">
                <Sidebar />
                <div className="flex-1 md:ml-64 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-500 font-medium">Loading driver profile...</p>
                </div>
            </div>
        );
    }

    if (driverError || !driver) {
        return (
            <div className="flex min-h-screen bg-gray-50">
                <Sidebar />
                <div className="flex-1 md:ml-64 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mb-6">
                        <User className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Driver Not Found</h2>
                    <p className="text-gray-500 mb-8 max-w-xs">The driver profile you're looking for doesn't exist or has been removed.</p>
                    <button
                        onClick={() => navigate('/drivers')}
                        className="px-8 py-3 bg-rose-500 text-white font-bold rounded-xl shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all flex items-center gap-2"
                    >
                        <ChevronLeft className="w-5 h-5" /> Back to Drivers
                    </button>
                </div>
            </div>
        );
    }

    const bookings = bookingsData?.driverBookings || [];
    const totalPages = bookingsData?.totalPages || 1;

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex flex-col flex-1 md:ml-64 pt-16">
                <Header title="Driver Profile" />

                <main className="p-6">
                    <button
                        onClick={() => navigate('/drivers')}
                        className="mb-8 flex items-center gap-2 text-gray-400 hover:text-rose-600 transition-colors font-bold text-sm uppercase tracking-widest"
                    >
                        <ChevronLeft className="w-5 h-5" /> Back to Fleet
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Info Column */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${driver.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                        }`}>
                                        {driver.isActive ? "Active Account" : "Suspended"}
                                    </span>
                                </div>

                                <div className="flex flex-col items-center text-center">
                                    <div className="w-32 h-32 rounded-[2.5rem] bg-rose-50 flex items-center justify-center text-rose-500 text-4xl font-black mb-6 border-4 border-white shadow-xl overflow-hidden group">
                                        {driver.image?.url ? (
                                            <img src={driver.image.url} alt={driver.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        ) : (
                                            driver.name[0].toUpperCase()
                                        )}
                                    </div>

                                    <h2 className="text-2xl font-black text-gray-900 mb-2">{driver.name}</h2>
                                    <div className="flex items-center gap-2 mb-8 bg-gray-50 px-4 py-1.5 rounded-full">
                                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                        <span className="text-sm font-black text-gray-700">4.9</span>
                                        <span className="text-xs text-gray-400 font-bold uppercase tracking-tighter">(120 Reviews)</span>
                                    </div>

                                    <div className="w-full grid grid-cols-2 gap-4 mb-8">
                                        <div className="bg-gray-50 p-4 rounded-3xl text-center">
                                            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Experience</p>
                                            <p className="text-xl font-black text-rose-600">{driver.experienceYears}y</p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-3xl text-center">
                                            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Status</p>
                                            <p className={`text-sm font-black uppercase ${driver.available ? "text-green-600" : "text-orange-500"}`}>
                                                {driver.available ? "Available" : "On Duty"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="w-full space-y-2">
                                        <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors text-left border border-transparent hover:border-gray-100">
                                            <Shield className="w-5 h-5 text-gray-400" />
                                            <div>
                                                <p className="text-[10px] text-gray-400 font-black uppercase">License Number</p>
                                                <p className="text-sm font-bold text-gray-800 font-mono">{driver.licenseNumber}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors text-left border border-transparent hover:border-gray-100">
                                            <MapPin className="w-5 h-5 text-gray-400" />
                                            <div>
                                                <p className="text-[10px] text-gray-400 font-black uppercase">Current Location</p>
                                                <p className="text-sm font-bold text-gray-800">{driver.location || "Central Terminal"}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Cards */}
                            <div className="bg-rose-500 rounded-4xl p-8 text-white shadow-xl shadow-rose-200">
                                <h3 className="text-lg font-black mb-2 italic">Driver Efficiency</h3>
                                <p className="text-rose-100 text-xs mb-6 font-medium">Maintaining a 98% punctuality rate over the last 30 days.</p>
                                <div className="h-2 bg-rose-400 rounded-full mb-2 overflow-hidden">
                                    <div className="h-full bg-white w-[98%] rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                                </div>
                                <div className="flex justify-between text-[10px] font-black uppercase">
                                    <span>Performance</span>
                                    <span>Excellent</span>
                                </div>
                            </div>
                        </div>

                        {/* Content Column */}
                        <div className="lg:col-span-8 space-y-8">
                            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                                <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                                    <div>
                                        <h3 className="text-xl font-black text-gray-900">Ride History</h3>
                                        <p className="text-sm text-gray-400 font-medium">Comprehensive log of all customer assignments</p>
                                    </div>
                                    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
                                        <Clock className="w-6 h-6 text-gray-400" />
                                    </div>
                                </div>

                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-gray-50/50 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                                                <th className="px-8 py-5">Customer assignment</th>
                                                <th className="px-8 py-5">Schedule</th>
                                                <th className="px-8 py-5 text-center">Status</th>
                                                <th className="px-8 py-5 text-right">Details</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {bookingsLoading ? (
                                                <tr><td colSpan={4} className="p-20 text-center"><div className="w-8 h-8 border-3 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto"></div></td></tr>
                                            ) : bookings.length > 0 ? (
                                                bookings.map((booking) => (
                                                    <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors group">
                                                        <td className="px-8 py-6">
                                                            <div className="flex flex-col">
                                                                <span className="font-black text-gray-900 group-hover:text-rose-600 transition-colors">{booking.customer.name}</span>
                                                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">{booking.customer.mobile}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-8 py-6">
                                                            <div className="flex flex-col gap-1">
                                                                <span className="text-xs font-bold text-gray-700 flex items-center gap-2">
                                                                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                                                                    {new Date(booking.pickupDate).toLocaleDateString()}
                                                                </span>
                                                                <span className="text-[10px] font-medium text-gray-400 ml-[1.35rem]">Ends {new Date(booking.returnDate).toLocaleDateString()}</span>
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
                                                                onClick={() => navigate(`/driver-bookings/${booking.id}`)}
                                                                className="w-10 h-10 bg-gray-50 text-gray-400 group-hover:bg-rose-500 group-hover:text-white rounded-xl flex items-center justify-center transition-all shadow-sm"
                                                            >
                                                                <ExternalLink className="w-4 h-4" />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={4} className="px-8 py-20 text-center">
                                                        <div className="flex flex-col items-center opacity-20">
                                                            <Briefcase className="w-12 h-12 mb-3" />
                                                            <p className="font-black uppercase tracking-[0.2em] text-xs">No assignments recorded</p>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {totalPages > 1 && (
                                    <div className="p-8 bg-gray-50/30 border-t border-gray-50 flex justify-center gap-3">
                                        <button
                                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                            disabled={currentPage === 1}
                                            className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-500 disabled:opacity-30 hover:scale-105 transition-all shadow-sm"
                                        >
                                            <ChevronLeft className="w-5 h-5" />
                                        </button>
                                        <div className="w-12 h-12 bg-rose-500 text-white rounded-2xl flex items-center justify-center text-sm font-black shadow-lg shadow-rose-100">
                                            {currentPage}
                                        </div>
                                        <button
                                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                            disabled={currentPage === totalPages}
                                            className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-500 disabled:opacity-30 hover:scale-105 transition-all shadow-sm"
                                        >
                                            <ChevronLeft className="w-5 h-5 rotate-180" />
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:border-rose-200 transition-colors">
                                    <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-500 mb-6 group-hover:scale-110 transition-transform">
                                        <Star className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-2xl font-black text-gray-900 mb-1">4.9 / 5.0</h4>
                                    <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">Average Driver Rating</p>
                                </div>
                                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:border-rose-200 transition-colors">
                                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                                        <Star className="w-6 h-6 fill-blue-500" />
                                    </div>
                                    <h4 className="text-2xl font-black text-gray-900 mb-1">0%</h4>
                                    <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">Assignment Rejection Rate</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DriverDetails;
