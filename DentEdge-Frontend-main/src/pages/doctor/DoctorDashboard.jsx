import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Users,
  Clock3,
  IndianRupee,
  Loader2,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { toast } from "react-toastify";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { useAuth } from "../../context/AuthContext";
import { getDoctorDashboard } from "../../services/doctorService";

const statusStyles = {
  upcoming: "bg-blue-50 text-blue-700 border-blue-200",
  completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

export default function DoctorDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await getDoctorDashboard();
        if (mounted) setData(res);
      } catch (error) {
        toast.error(error.response?.data?.message || "Could not load dashboard");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">
        <Loader2 className="animate-spin mr-2" size={20} />
        Loading dashboard...
      </div>
    );
  }

  const stats = [
    {
      label: "Today's Appointments",
      value: data?.stats?.todaysAppointments ?? 0,
      icon: CalendarCheck,
      accent: "bg-blue-50 text-blue-600",
    },
    {
      label: "Total Patients",
      value: data?.stats?.totalPatients ?? 0,
      icon: Users,
      accent: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Pending Requests",
      value: data?.stats?.pendingRequests ?? 0,
      icon: Clock3,
      accent: "bg-amber-50 text-amber-600",
    },
    {
      label: "This Month's Revenue",
      value: "₹1,86,400",
      icon: IndianRupee,
      accent: "bg-violet-50 text-violet-600",
    },
  ];

  const todayAppointments = data?.todayAppointments || [];
  const recentAppointments = data?.recentAppointments || [];
  const weeklyAppointmentsTrend = data?.weeklyAppointmentsTrend || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name || "Doctor"} 👋
        </h1>
        <p className="text-sm text-gray-500">
          Here's what's happening in your practice today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-gray-200">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.accent}`}
                >
                  <Icon size={22} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2 border-gray-200">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Weekly Appointments
            </CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyAppointmentsTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                />
                <YAxis tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip cursor={{ fill: "rgba(37,99,235,0.06)" }} />
                <Bar
                  dataKey="appointments"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Today's appointments */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayAppointments.length === 0 && (
              <p className="text-sm text-gray-500">
                No appointments scheduled for today.
              </p>
            )}

            {todayAppointments.map((apt) => (
              <div
                key={apt._id}
                className="flex items-start justify-between p-3 rounded-xl border border-gray-100 hover:border-gray-200 transition"
              >
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    {apt.patientName}
                  </p>
                  <p className="text-xs text-gray-500">{apt.treatment}</p>
                  <p className="text-xs text-gray-400 mt-1">{apt.time}</p>
                </div>
                <Badge variant="outline" className={statusStyles[apt.status]}>
                  {apt.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent activity table */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Recent Appointments
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2 pr-4 font-medium">Patient</th>
                <th className="py-2 pr-4 font-medium">Treatment</th>
                <th className="py-2 pr-4 font-medium">Date</th>
                <th className="py-2 pr-4 font-medium">Time</th>
                <th className="py-2 pr-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentAppointments.map((apt) => (
                <tr key={apt._id} className="border-b last:border-0">
                  <td className="py-3 pr-4 font-medium text-gray-900">
                    {apt.patientName}
                  </td>
                  <td className="py-3 pr-4 text-gray-600">{apt.treatment}</td>
                  <td className="py-3 pr-4 text-gray-600">{apt.date}</td>
                  <td className="py-3 pr-4 text-gray-600">{apt.time}</td>
                  <td className="py-3 pr-4">
                    <Badge variant="outline" className={statusStyles[apt.status]}>
                      {apt.status}
                    </Badge>
                  </td>
                </tr>
              ))}

              {recentAppointments.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-gray-400">
                    No appointments yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
