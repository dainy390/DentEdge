import { Bell } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

export default function DoctorHeader() {
  const { user } = useAuth();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const firstName = (user?.name || "Doctor").split(" ").slice(-1)[0];

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      <div>
        <h1 className="font-semibold text-gray-800">
          Welcome back, Dr. {firstName}
        </h1>
        <p className="text-xs text-gray-500">{today}</p>
      </div>

      <button className="relative w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition">
        <Bell size={20} className="text-gray-600" />
        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
      </button>
    </header>
  );
}
