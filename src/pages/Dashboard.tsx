import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Car, Users, Calendar, Clock, ChevronRight, CheckCircle2 } from "lucide-react";
import api from "../lib/api";

const fetchSummary = async () => {
  const [cars, users, bookings] = await Promise.all([
    api.get("/vehicles/total"),
    api.get("/users/total"),
    api.get("/order/all", { params: { limit: 1 } }),
  ]);
  return {
    totalCars: cars.data.data.count,
    totalCustomers: users.data.data.count,
    totalBookings: bookings.data.data.totalBookings,
  };
};

const fetchRecentBookings = async () => {
  const { data } = await api.get("/order/all", { params: { limit: 5 } });
  return data.data.bookings;
};

const Dashboard = () => {
  const navigate = useNavigate();

  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ["dashboardSummary"],
    queryFn: fetchSummary,
  });

  const { data: recentBookings, isLoading: bookingsLoading } = useQuery({
    queryKey: ["recentBookings"],
    queryFn: fetchRecentBookings,
  });

  const stats = [
    {
      label: "Total Cars",
      count: summary?.totalCars,
      icon: Car,
      color: "from-rose-500 to-rose-600",
      bg: "bg-rose-50",
      textColor: "text-rose-600",
    },
    {
      label: "Total Customers",
      count: summary?.totalCustomers,
      icon: Users,
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50",
      textColor: "text-blue-600",
    },
    {
      label: "Total Bookings",
      count: summary?.totalBookings,
      icon: Calendar,
      color: "from-emerald-500 to-emerald-600",
      bg: "bg-emerald-50",
      textColor: "text-emerald-600",
    },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 md:ml-64 pt-16">
        <Header title="Dashboard Overview" />

        <main className="p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.textColor} flex items-center justify-center`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-3xl font-black text-gray-900">
                    {summaryLoading ? "..." : stat.count ?? 0}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Bookings */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-black text-gray-900">Recent Activity</h3>
                  <p className="text-sm text-gray-400 font-medium">Latest bookings from customers</p>
                </div>
                <button
                  onClick={() => navigate('/bookings')}
                  className="text-rose-500 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="p-2">
                {bookingsLoading ? (
                  <div className="p-10 text-center text-gray-400">Loading bookings...</div>
                ) : recentBookings && recentBookings.length > 0 ? (
                  recentBookings.map((booking: any) => (
                    <div key={booking.id} className="p-4 hover:bg-gray-50 rounded-2xl transition-colors flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
                          <Calendar className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{booking.customer?.name || "Guest"}</p>
                          <p className="text-xs text-gray-400 font-medium">{booking.car?.name} • {new Date(booking.pickupDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${booking.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                          }`}>
                          {booking.status}
                        </span>
                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-rose-500" />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-10 text-center">
                    <Clock className="w-12 h-12 text-gray-200 mx-auto mb-2" />
                    <p className="text-gray-400 font-medium">No recent bookings</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions / System Health */}
            <div className="space-y-6">
              <div className="bg-linear-to-br from-rose-500 to-rose-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-rose-200">
                <h3 className="text-xl font-black mb-2 italic">System Status</h3>
                <p className="text-rose-100 text-xs mb-8 font-medium italic">Operational & Secure</p>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-rose-200" />
                      <span className="font-bold text-sm">Database Sync</span>
                    </div>
                    <span className="text-[10px] bg-rose-400/30 px-2 py-1 rounded-full font-black uppercase tracking-tighter">Active</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-rose-200" />
                      <span className="font-bold text-sm">Payment Gateway</span>
                    </div>
                    <span className="text-[10px] bg-rose-400/30 px-2 py-1 rounded-full font-black uppercase tracking-tighter">Connected</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                <h3 className="text-lg font-black text-gray-900 mb-6">Staff Access</h3>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-rose-500 border-4 border-white shadow-lg flex items-center justify-center text-white font-black">A</div>
                  <div>
                    <p className="font-black text-gray-900">Admin Session</p>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Active Now • Location Tracked</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;