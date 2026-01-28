import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Add vehicle", path: "/add-vehicle" },
    { name: "Vehicles", path: "/vehicles" },
    { name: "Vehicle Types", path: "/vehicle-types" },
    { name: "Bookings", path: "/bookings" },
    { name: "Driver Bookings", path: "/driver-bookings" },
    { name: "Customers", path: "/customers" },
    { name: "Drivers", path: "/drivers" },
    { name: "Add Admin", path: "/add-admin" },

  ];

  return (
    <aside className="fixed top-16 left-0 w-64 bg-rose-400 p-6 h-screen flex flex-col z-20 rounded max-sm:relative max-sm:w-full max-sm:h-auto max-sm:rounded-tr-none">
      <div className="bg-red-700 text-white p-3 rounded-lg text-center font-bold mb-6 flex items-center justify-center space-x-2">
        <span>👤</span>
        <span>Welcome, Prashant!</span>
      </div>
      {links.map((link) => (
        <NavLink
          to={link.path}
          key={link.name}
          className={({ isActive }) =>
            `flex items-center justify-center p-2 my-2 rounded text-rose-700 ${isActive ? "bg-rose-500 text-white" : "bg-white hover:bg-pink-200"
            } transition duration-200`
          }
          style={{ minWidth: "100%", height: "40px" }}
        >
          {link.name}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;