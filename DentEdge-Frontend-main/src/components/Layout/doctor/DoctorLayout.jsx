import { Outlet } from "react-router-dom";
import DoctorSidebar from "./DoctorSidebar";
import DoctorHeader from "./DoctorHeader";

export default function DoctorLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <DoctorSidebar />

      <div className="flex-1 ml-[260px]">
        <DoctorHeader />

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}