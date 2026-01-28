import React, { useState } from 'react';
import { User, Calendar, Clock, Car } from 'lucide-react';

interface CarStatusData {
  id: number;
  carNo: string;
  customerName: string;
  status: 'in-booking' | 'pickup' | 'returned';
}

const AdminPanel: React.FC = () => {
  const [carNumber, setCarNumber] = useState<string>('');
  const [date, setDate] = useState<string>('Nov 20, 2022');
  const [time, setTime] = useState<string>('10 AM');
  
  const carStatusData: CarStatusData[] = [
    { id: 1, carNo: '6465', customerName: 'Alex Noman', status: 'in-booking' },
    { id: 2, carNo: '5665', customerName: 'Razib Rahman', status: 'pickup' },
    { id: 3, carNo: '1755', customerName: 'Luke Norton', status: 'returned' },
  ];

  const renderStatusIndicator = (status: string) => {
    if (status === 'in-booking') {
      return <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>In booking</div>;
    } else if (status === 'pickup') {
      return <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>Pickup</div>;
    } else {
      return <div className="flex items-center"><div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>Returned</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-xl font-bold">
              <span className="text-black">C A R</span>
              <span className="text-red-700">R A Z O</span>
            </h1>
          </div>
          <button className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-full flex items-center">
            <User size={18} className="mr-2" />
            Log Out
          </button>
        </div>
      </header>

      <div className="container mx-auto p-4 flex">
        {/* Sidebar */}
        <div className="w-64 mr-6">
          <div className="bg-red-700 text-white p-4 rounded-md mb-4 flex items-center">
            <User size={18} className="mr-2" />
            <span>Welcome, Prashant!</span>
          </div>
          
          <div className="bg-red-400 text-white p-4 rounded-md mb-4 text-center hover:bg-red-500 cursor-pointer">
            Dashboard
          </div>
          
          <div className="bg-white p-4 rounded-md mb-4 text-center text-red-700 hover:bg-gray-50 cursor-pointer border border-red-200">
            Add vehicle
          </div>
          
          <div className="bg-white p-4 rounded-md mb-4 text-center text-red-700 hover:bg-gray-50 cursor-pointer border border-red-200">
            Bookings
          </div>
          
          <div className="bg-white p-4 rounded-md mb-4 text-center text-red-700 hover:bg-gray-50 cursor-pointer border border-red-200">
            Customers
          </div>
          
          <div className="bg-white p-4 rounded-md mb-4 text-center text-red-700 hover:bg-gray-50 cursor-pointer border border-red-200">
            Vehicles
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-red-100 p-4 rounded-md">
              <h3 className="text-gray-700 mb-2">Total Cars</h3>
              <div className="text-3xl font-bold">1283</div>
            </div>
            
            <div className="bg-red-700 p-4 rounded-md text-white">
              <h3 className="mb-2">Total Customers</h3>
              <div className="text-3xl font-bold">662</div>
            </div>
            
            <div className="bg-red-100 p-4 rounded-md">
              <h3 className="text-gray-700 mb-2">Total Bookings</h3>
              <div className="text-3xl font-bold">621</div>
            </div>
          </div>

          {/* Car Availability */}
          <div className="bg-white p-6 rounded-md shadow-sm mb-6">
            <h2 className="text-lg font-medium mb-4">Car Availability</h2>
            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-40">
                <div className="flex border border-gray-300 rounded-md items-center px-3 py-2">
                  <Car size={18} className="text-gray-400 mr-2" />
                  <input
                    type="text"
                    placeholder="Car number"
                    className="w-full outline-none"
                    value={carNumber}
                    onChange={(e) => setCarNumber(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="flex-1 min-w-40">
                <div className="flex border border-gray-300 rounded-md items-center px-3 py-2">
                  <Calendar size={18} className="text-gray-400 mr-2" />
                  <input
                    type="text"
                    value={date}
                    className="w-full outline-none"
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="flex-1 min-w-40">
                <div className="flex border border-gray-300 rounded-md items-center px-3 py-2">
                  <Clock size={18} className="text-gray-400 mr-2" />
                  <input
                    type="text"
                    value={time}
                    className="w-full outline-none"
                    onChange={(e) => setTime(e.target.value)}
                  />
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              
              <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-2 rounded-md">
                Check
              </button>
            </div>
          </div>

          {/* Live Car Status */}
          <div className="bg-white p-6 rounded-md shadow-sm">
            <h2 className="text-lg font-medium mb-4">Live Car Status</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-gray-500">
                    <th className="pb-3">No.</th>
                    <th className="pb-3">Car no.</th>
                    <th className="pb-3">Customer name</th>
                    <th className="pb-3">Booking Status</th>
                    <th className="pb-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {carStatusData.map((car) => (
                    <tr key={car.id} className="border-t border-gray-100">
                      <td className="py-3">{String(car.id).padStart(2, '0')}</td>
                      <td className="py-3">
                        <span className="bg-red-200 text-red-800 rounded-full px-3 py-1 text-sm">
                          {car.carNo}
                        </span>
                      </td>
                      <td className="py-3">{car.customerName}</td>
                      <td className="py-3">{renderStatusIndicator(car.status)}</td>
                      <td className="py-3">
                        <button className="bg-red-400 hover:bg-red-500 text-white px-4 py-1 rounded-md">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;