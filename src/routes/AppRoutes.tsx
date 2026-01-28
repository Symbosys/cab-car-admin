import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import AddVehicle from "../pages/AddVehicle";
import Bookings from "../pages/Bookings";
import Customers from "../pages/Customers";
import Vehicles from "../pages/Vehicles";
import BookingDetails from "../pages/BookingDetails";
import CustomerDetails from "../pages/CustomerDetails";
import DriverDetails from "../pages/DriverDetails";
import VehicleDetails from "../pages/VehicleDetails";
import Login from "../pages/Login";
import ProtectedRoute from "../components/ProtectedRoute";
import PublicRoute from "../components/PublicRoute";
import ResetPassword from "../pages/ResetPassword";
import AddAdmin from "../pages/AddAdmin";
import VehicleTypes from "../pages/VehicleTypes";
import DriverBookings from "../pages/DriverBookings";
import Drivers from "../pages/Drivers";


const AppRoutes = () => (
  <Router>
    <Routes>
      {/* Public routes - only accessible when NOT logged in */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/reset-password"
        element={
          <PublicRoute>
            <ResetPassword />
          </PublicRoute>
        }
      />

      {/* Protected routes - only accessible when logged in */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-vehicle"
        element={
          <ProtectedRoute>
            <AddVehicle />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bookings"
        element={
          <ProtectedRoute>
            <Bookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/driver-bookings"
        element={
          <ProtectedRoute>
            <DriverBookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/driver-bookings/:id"
        element={
          <ProtectedRoute>
            <BookingDetails isDriverBooking={true} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/customers"
        element={
          <ProtectedRoute>
            <Customers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/drivers"
        element={
          <ProtectedRoute>
            <Drivers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vehicles"
        element={
          <ProtectedRoute>
            <Vehicles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vehicle-types"
        element={
          <ProtectedRoute>
            <VehicleTypes />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bookings/:id"
        element={
          <ProtectedRoute>
            <BookingDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/CustomerDetails/:id"
        element={
          <ProtectedRoute>
            <CustomerDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/DriverDetails/:id"
        element={
          <ProtectedRoute>
            <DriverDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vehicleDetails/:id"
        element={
          <ProtectedRoute>
            <VehicleDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-admin"
        element={
          <ProtectedRoute>
            <AddAdmin />
          </ProtectedRoute>
        }
      />
    </Routes>
  </Router>
);

export default AppRoutes;

