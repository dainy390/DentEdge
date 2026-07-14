import { FileText, Calendar, MessageSquare, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { PageHeader } from "../components/shared/PageHeader";
import { StatusBadge } from "../components/shared/StatusBadge";
import { useNavigate } from "react-router-dom";

const stats = [
  { label: "Total Blogs", value: 12, icon: FileText, route: "/blogs", color: "text-primary" },
  { label: "Published", value: 8, icon: CheckCircle, route: "/blogs", color: "text-success" },
  { label: "Pending Bookings", value: 5, icon: Clock, route: "/bookings", color: "text-warning" },
  { label: "New Queries", value: 3, icon: AlertCircle, route: "/contacts", color: "text-info" },
];

const recentBookings = [
  { name: "Alice Johnson", treatment: "Teeth Cleaning", date: "Mar 1, 2026", status: "pending" },
  { name: "Bob Smith", treatment: "Root Canal", date: "Mar 5, 2026", status: "confirmed" },
  { name: "Carol White", treatment: "Whitening", date: "Feb 28, 2026", status: "completed" },
];

const recentQueries = [
  { name: "John Doe", subject: "Insurance Query", date: "Dec 12, 2025", status: "new" },
  { name: "Mike Davis", subject: "Emergency Contact", date: "Dec 10, 2025", status: "new" },
  { name: "Jane Miller", subject: "Appointment Inquiry", date: "Dec 11, 2025", status: "responded" },
];

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of your dental practice admin" />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card
            key={stat.label}
            className="cursor-pointer hover:card-shadow-hover transition-shadow"
            onClick={() => navigate(stat.route)}
          >
            <CardContent className="flex items-center gap-4 p-5">
              <div className="w-11 h-11 rounded-lg bg-muted flex items-center justify-center shrink-0">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-semibold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              Recent Bookings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentBookings.map((b, i) => (
              <div key={i} className="flex items-center justify-between py-2 ">
                <div>
                  <p className="text-sm font-medium">{b.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {b.treatment} · {b.date}
                  </p>
                </div>
                <StatusBadge status={b.status} />
              </div>
            ))}
            <button
              onClick={() => navigate("/bookings")}
              className="text-sm text-primary hover:underline pt-1"
            >
              View all bookings →
            </button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              Recent Contact Queries
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentQueries.map((q, i) => (
              <div key={i} className="flex items-center justify-between py-2 ">
                <div>
                  <p className="text-sm font-medium">{q.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {q.subject} · {q.date}
                  </p>
                </div>
                <StatusBadge status={q.status} />
              </div>
            ))}
            <button
              onClick={() => navigate("/contacts")}
              className="text-sm text-primary hover:underline pt-1"
            >
              View all queries →
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}