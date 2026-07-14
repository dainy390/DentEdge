import { useEffect, useState } from "react";
import { Calendar, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { Avatar, AvatarFallback } from "../components/ui/avatar";
import TreatmentHistory from "../components/TreatmentHistory";
import { api } from "../config/axios";

const Dashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("===== DASHBOARD MOUNTED =====");

    const token = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");
    const storedUser = localStorage.getItem("user");

    console.log("Token from localStorage:", token);
    console.log("Refresh token:", refreshToken);
    console.log("Stored user:", storedUser);
    console.log("Current React user state:", user);

    // ✅ only redirect if token truly missing
    if (!token) {
      console.warn("❌ No access token found → redirecting to /login");
      navigate("/login");
      return;
    }

    const fetchDashboard = async () => {
      console.log("📡 Fetching dashboard data...");

      try {
        const data = await api.get("/dashboard");

        console.log("✅ Dashboard API success");
        console.log("Full response data:", data);
        console.log("Patient object:", data?.patient);

        setUser(data?.patient);

        console.log("✅ User state updated");
      } catch (error) {
        console.error("===== DASHBOARD ERROR =====");
        console.error("Error object:", error);
        console.error("Error response:", error.response);
        console.error("Error status:", error.response?.status);
        console.error("Error data:", error.response?.data);

        if (error.response?.status === 401) {
          console.warn("❌ Unauthorized → clearing localStorage");

          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("user");

          navigate("/login");
        }
      } finally {
        console.log("✅ Dashboard loading complete");
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f8fafc]">
        <div className="text-slate-400 animate-pulse font-medium">
          Preparing your health suite...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        {/* Welcome Header */}
        <section className="space-y-1">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Hello, {user?.firstName || "Patient"}
          </h1>
          <p className="text-slate-500 text-lg">
            Your dental wellness at a glance.
          </p>
        </section>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-10">
            {/* Upcoming Appointments */}
            <div className="bg-white rounded-3xl shadow-sm p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Calendar size={20} />
                  </div>
                  Upcoming Visits
                </h2>

                <Link to="/booking">
                  <button className="text-sm font-semibold text-primary hover:text-primary/80 flex items-center gap-1 transition-all">
                    Book New <ArrowRight size={14} />
                  </button>
                </Link>
              </div>

              <div className="py-10 text-center bg-slate-50 rounded-2xl">
                <p className="text-slate-400 text-sm font-medium">
                  No appointments scheduled this week.
                </p>
              </div>
            </div>

            {/* Treatment History */}
            <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
              <TreatmentHistory />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl shadow-sm p-8 sticky top-28 space-y-8 border border-slate-100">
              {/* Profile */}
              <div className="flex flex-col items-center text-center space-y-4">
                <Avatar className="w-24 h-24 shadow-inner ring-4 ring-slate-50">
                  <AvatarFallback className="text-4xl bg-gradient-to-br from-primary bg-green text-white font-bold">
                    {user?.firstName?.slice(0, 1)}
                    {user?.lastName?.slice(0, 1)}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {user?.firstName} {user?.lastName}
                  </h3>

                  <span className="inline-block px-3 py-1 mt-2 text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-500 rounded-full">
                    {user?.role || "Patient"}
                  </span>
                </div>
              </div>

              {/* Dynamic Information Grid - Only displays fields that have data populated */}
              <div className="space-y-4 border-t border-b border-slate-50 py-5">
                {user?.gender && (
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                      Gender
                    </span>
                    <span className="text-sm font-medium text-slate-700 mt-0.5">
                      {user.gender}
                    </span>
                  </div>
                )}

                {user?.dateOfBirth && (
                  <>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                        Date of Birth
                      </span>
                      <span className="text-sm font-medium text-slate-700 mt-0.5">
                        {(() => {
                          // Standardize the ISO string to prevent timezone shifting issues
                          const dateObj = new Date(
                            user.dateOfBirth.split("T")[0],
                          );

                          // Format using built-in localization
                          return new Intl.DateTimeFormat("en-GB", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }).format(dateObj);
                        })()}
                      </span>
                    </div>

                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                        Age
                      </span>
                      <span className="text-sm font-medium text-slate-700 mt-0.5">
                        {(() => {
                          const today = new Date();
                          const birthDate = new Date(user.dateOfBirth);
                          let calculatedAge =
                            today.getFullYear() - birthDate.getFullYear();
                          const m = today.getMonth() - birthDate.getMonth();
                          if (
                            m < 0 ||
                            (m === 0 && today.getDate() < birthDate.getDate())
                          ) {
                            calculatedAge--;
                          }
                          return calculatedAge < 0 ? 0 : calculatedAge;
                        })()}{" "}
                        years
                      </span>
                    </div>
                  </>
                )}

                {user?.email && (
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                      Email
                    </span>
                    <span className="text-sm font-medium text-slate-700 mt-0.5 truncate">
                      {user.email}
                    </span>
                  </div>
                )}

                {user?.phone && (
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                      Phone
                    </span>
                    <span className="text-sm font-medium text-slate-700 mt-0.5">
                      {user.phone}
                    </span>
                  </div>
                )}

                {user?.bloodGroup && (
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                      Blood Group
                    </span>
                    <span className="text-sm font-medium text-slate-700 mt-0.5">
                      {user.bloodGroup}
                    </span>
                  </div>
                )}

                {/* Emergency Contact Block */}
                {(user?.emergencyContact?.name ||
                  user?.emergencyContact?.phone) && (
                  <div className="p-3 bg-slate-200 rounded-2xl space-y-2 border border-slate-100">
                    <span className="text-[12px] uppercase font-bold text-green tracking-widest block">
                      Emergency Contact
                    </span>
                    {user.emergencyContact.name && (
                      <p className="text-xs font-semibold text-slate-700">
                        {user.emergencyContact.name}{" "}
                        {user.emergencyContact.relationship
                          ? `(${user.emergencyContact.relationship})`
                          : ""}
                      </p>
                    )}
                    {user.emergencyContact.phone && (
                      <p className="text-xs text-slate-600 font-medium">
                        {user.emergencyContact.phone}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Profile Workflow Action Controls */}
              <Link to="/patientform" className="block">
                {(() => {
                  const isProfileComplete =
                    user?.firstName?.trim() &&
                    user?.lastName?.trim() &&
                    user?.email?.trim() &&
                    user?.phone?.trim() &&
                    user?.dateOfBirth;

                  return isProfileComplete ? (
                    <button className="w-full py-4 bg-green hover:bg-green-hover text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-slate-100">
                      Edit Profile
                    </button>
                  ) : (
                    <button className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-amber-50 flex items-center justify-center gap-2 animate-pulse hover:animate-none">
                      Complete Profile
                    </button>
                  );
                })()}
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
