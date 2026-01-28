import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Search, Filter } from "lucide-react";
import { useVehicles } from "../api/hooks/useVehicles";

const Vehicles = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [vehiclesPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterValue, setFilterValue] = useState<string | undefined>(undefined);

  // Use the custom hook for fetching vehicles
  const { data, isLoading, error, isError } = useVehicles({
    page: currentPage,
    limit: vehiclesPerPage,
    search: searchTerm,
    available: filterValue === "available" ? true : filterValue === "booked" ? false : undefined,
  });

  const vehicles = data?.cars || [];
  const totalPages = data?.totalPage || 1;

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setFilterValue(value === "" ? undefined : value);
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1 md:ml-72 pt-12">
        <Header title="Vehicles" />
        <main className="p-4 pt-6 min-h-screen bg-white">
          <div className="p-6 rounded-lg shadow-xl/30 mb-6 bg-rose-400">
            <div className="p-6 rounded-lg shadow mb-6 bg-white">
              <header className="font-bold">ALL VEHICLES</header>
            </div>
            <div className="flex justify-between mb-4 items-center gap-4 flex-wrap">
              <div className="relative w-full md:w-1/3">
                <input
                  type="text"
                  placeholder="Search Vehicle (Name or Number)"
                  className="border rounded-full px-4 py-2 pl-10 w-full focus:outline-none focus:ring-2 focus:ring-rose-300"
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              <div className="relative w-full md:w-auto">
                <select
                  title="Filter by availability"
                  className="border rounded-full px-4 py-2 pl-10 w-full md:w-48 appearance-none focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white"
                  value={filterValue || ""}
                  onChange={handleFilterChange}
                >
                  <option value="">All Vehicles</option>
                  <option value="available">Available</option>
                  <option value="booked">Booked</option>
                </select>
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center h-64 bg-white rounded-lg">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500"></div>
              </div>
            ) : isError ? (
              <div className="p-6 bg-white rounded-lg text-center text-red-500">
                <p>Error loading vehicles: {(error as Error)?.message || "Unknown error"}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 px-4 py-2 bg-rose-500 text-white rounded hover:bg-rose-600"
                >
                  Retry
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-pink-100 text-sm font-semibold text-gray-700 uppercase tracking-wider">
                        <th className="p-4 border-b">Vehicle Name</th>
                        <th className="p-4 border-b">Vehicle Number</th>
                        <th className="p-4 border-b">Availability</th>
                        <th className="p-4 border-b">Total Bookings</th>
                        <th className="p-4 border-b text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {vehicles.length > 0 ? (
                        vehicles.map((vehicle) => (
                          <tr key={vehicle.id} className="hover:bg-pink-50 transition-colors">
                            <td className="p-4 font-medium text-gray-900">{vehicle.name}</td>
                            <td className="p-4 text-gray-600">{vehicle.number}</td>
                            <td className="p-4">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 ${vehicle.available
                                    ? "bg-green-100 text-green-700 border border-green-200"
                                    : "bg-red-100 text-red-700 border border-red-200"
                                  }`}
                              >
                                <span className={`w-2 h-2 rounded-full ${vehicle.available ? "bg-green-500" : "bg-red-500"}`}></span>
                                {vehicle.available ? "Available" : "Booked"}
                              </span>
                            </td>
                            <td className="p-4 text-gray-600">{vehicle.bookings?.length || 0}</td>
                            <td className="p-4 text-center">
                              <button
                                onClick={() => navigate(`/vehicleDetails/${vehicle.id}`)}
                                className="bg-rose-600 text-white px-4 py-1.5 rounded-full text-xs font-medium hover:bg-rose-700 transition shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-rose-500"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-gray-500">
                            No vehicles found matching your criteria.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {vehicles.length > 0 && (
                  <div className="flex justify-between items-center p-4 border-t bg-gray-50">
                    <div className="text-sm text-gray-500">
                      Page {currentPage} of {totalPages}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        className={`px-3 py-1 rounded-md text-sm font-medium transition ${currentPage === 1
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                            : "bg-white text-gray-700 hover:bg-rose-50 border border-gray-300"
                          }`}
                        onClick={goToPreviousPage}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>
                      <button
                        className={`px-3 py-1 rounded-md text-sm font-medium transition ${currentPage === totalPages
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                            : "bg-white text-gray-700 hover:bg-rose-50 border border-gray-300"
                          }`}
                        onClick={goToNextPage}
                        disabled={currentPage === totalPages}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Vehicles;