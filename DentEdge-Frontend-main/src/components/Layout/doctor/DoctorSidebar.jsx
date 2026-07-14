import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Clock3,
  BadgeDollarSign,
  LogOut,
  Stethoscope,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

const menus = [
  {
    name: "Overview",
    path: "/doctor/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Appointments",
    path: "/doctor/appointments",
    icon: CalendarDays,
  },
  {
    name: "Patients",
    path: "/doctor/patients",
    icon: Users,
  },
  {
    name: "Schedule",
    path: "/doctor/schedule",
    icon: Clock3,
  },
  {
    name: "Pricing",
    path: "/doctor/pricing",
    icon: BadgeDollarSign,
  },
];

export default function DoctorSidebar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const doctorName = user?.name || "Doctor";
  const specialization = user?.specialization || "Dentist";
  const initials =
    user?.avatarInitials ||
    doctorName
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b">
        <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center">
          <Stethoscope className="text-white" size={22} />
        </div>

        <div className="ml-3">
          <h2 className="font-bold text-lg">DentEdge</h2>

          <p className="text-xs text-gray-500">Doctor Portal</p>
        </div>
      </div>

      {/* Menu */}

      <div className="flex-1 py-5 px-4 space-y-2">
        {menus.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Doctor Card */}

      <div className="border-t p-4">
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            {initials}
          </div>

          <div className="ml-3 overflow-hidden">
            <h3 className="font-semibold truncate">{doctorName}</h3>

            <p className="text-sm text-gray-500 truncate">{specialization}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-5 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500 text-white hover:bg-red-600 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
