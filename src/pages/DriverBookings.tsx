import { useNavigate } from "react-router-dom";
import { useState, ChangeEvent, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Search, Filter, Eye } from "lucide-react";
import { useDriverBookings } from "../api/hooks/useDriverOrder";

const DriverBookings = () => {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [debouncedSearch, setDebouncedSearch] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<string>("");
    const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>("");
    const itemsPerPage = 10;

    // Debounce logic
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchTerm);
            setCurrentPage(1);
        }, 500);

        return () => clearTimeout(handler);
    }, [searchTerm]);

    // Use the hook with filters
    const { data, isLoading } = useDriverBookings({
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearch,
        status: statusFilter as any,
        paymentStatus: paymentStatusFilter as any,
    });

    const bookings = data?.driverBookings || [];
    const totalPages = data?.totalPages || 1;

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    const handleStatusChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setStatusFilter(e.target.value);
        setCurrentPage(1);
    };

    const handlePaymentStatusChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setPaymentStatusFilter(e.target.value);
        setCurrentPage(1);
    };

    const goToNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage((prev) => prev + 1);
        }
    };

    const goToPreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage((prev) => prev - 1);
        }
    };

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex flex-col flex-1 md:ml-64 pt-16">
                <Header title="Driver Bookings" />

                <main className="p-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <h2 className="text-xl font-bold text-gray-800">All Driver Bookings</h2>

                                <div className="flex flex-wrap items-center gap-3">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Search drivers..."
                                            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all w-64"
                                            value={searchTerm}
                                            onChange={handleSearch}
                                        />
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    </div>

                                    <div className="relative">
                                        <select
                                            className="pl-10 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 appearance-none text-sm font-medium text-gray-600 cursor-pointer"
                                            value={statusFilter}
                                            onChange={handleStatusChange}
                                        >
                                            <option value="">All Status</option>
                                            <option value="Upcoming">Upcoming</option>
                                            <option value="Ongoing">Ongoing</option>
                                            <option value="Completed">Completed</option>
                                        </select>
                                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    </div>

                                    <div className="relative">
                                        <select
                                            className="pl-10 pr-8 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 appearance-none text-sm font-medium text-gray-600 cursor-pointer"
                                            value={paymentStatusFilter}
                                            onChange={handlePaymentStatusChange}
                                        >
                                            <option value="">All Payment Status</option>
                                            <option value="Pending">Pending</option>
                                            <option value="Paid">Paid</option>
                                            <option value="Failed">Failed</option>
                                        </select>
                                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-gray-50/50 text-xs uppercase tracking-wider font-semibold text-gray-500">
                                        <th className="px-6 py-4">ID</th>
                                        <th className="px-6 py-4">Driver</th>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Pickup Date</th>
                                        <th className="px-6 py-4">Amount</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan={7} className="px-6 py-10 text-center">
                                                <div className="flex flex-col items-center gap-3">
                                                    <div className="w-8 h-8 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
                                                    <p className="text-gray-500 font-medium">Loading...</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : bookings.length > 0 ? (
                                        bookings.map((booking) => (
                                            <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4 font-medium text-gray-900">#{booking.id}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center text-rose-500 font-bold">
                                                            {booking.driver?.name?.[0] || 'D'}
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-semibold text-gray-800">{booking.driver?.name}</span>
                                                            <span className="text-xs text-gray-500">{booking.driver?.mobile}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col text-sm text-gray-700">
                                                        <span className="font-medium">{booking.customer?.name}</span>
                                                        <span className="text-xs text-gray-500">{booking.customer?.mobile}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {new Date(booking.pickupDate).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 font-bold text-gray-900 text-sm">
                                                    ₹{booking.amount}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${booking.status === "Completed" ? "bg-green-100 text-green-700" :
                                                            booking.status === "Ongoing" ? "bg-blue-100 text-blue-700" :
                                                                "bg-orange-100 text-orange-700"
                                                        }`}>
                                                        {booking.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <button
                                                        onClick={() => navigate(`/driver-bookings/${booking.id}`)}
                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg text-sm font-medium transition-colors"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={7} className="px-6 py-10 text-center text-gray-500">
                                                No driver bookings found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="p-6 border-t border-gray-100 flex items-center justify-between">
                            <p className="text-sm text-gray-500">
                                Showing {bookings.length} of {data?.totalDriverBookings || 0} bookings
                            </p>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={goToPreviousPage}
                                    disabled={currentPage === 1 || isLoading}
                                    className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 transition-colors"
                                >
                                    Previous
                                </button>
                                <button
                                    onClick={goToNextPage}
                                    disabled={currentPage === totalPages || isLoading}
                                    className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50 transition-colors"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DriverBookings;
