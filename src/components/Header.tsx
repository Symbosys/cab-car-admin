import { useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";
import { useAuth } from "../store";

interface HeaderProps {
  title: string;
}

const Header = ({ title }: HeaderProps) => {
  const navigate = useNavigate();
  const { userName, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-10 h-16 flex items-center justify-between px-6">
      <div className="flex items-center">
        <span
          className="flex text-xl font-bold mr-4 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <h1 className="text-black">CA</h1>
          <h1 className="text-red-700">RR</h1>
          <h1 className="text-black">AZO</h1>
        </span>
        <h1 className="text-2xl font-bold text-rose-400">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        {userName && (
          <div className="flex items-center gap-2 text-gray-700">
            <User size={20} className="text-rose-500" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold">{userName}</span>
              <span className="text-xs text-gray-500">{user?.role}</span>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="bg-red-700 text-white px-4 py-2 rounded flex items-center hover:bg-red-800 transition"
        >
          <LogOut className="mr-2" size={20} /> Log Out
        </button>
      </div>
    </header>
  );
};

export default Header;
