import { useEffect, useState } from "react";
import { Clock3, Loader2 } from "lucide-react";
import { toast } from "react-toastify";

import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { getDoctorSchedule, toggleScheduleDay } from "../../services/doctorService";

export default function DoctorSchedule() {
  const [loading, setLoading] = useState(true);
  const [schedule, setSchedule] = useState([]);
  const [updatingDay, setUpdatingDay] = useState(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await getDoctorSchedule();
        if (mounted) setSchedule(res.schedule || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Could not load schedule");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const toggleAvailability = async (day) => {
    setUpdatingDay(day);
    try {
      const res = await toggleScheduleDay(day);
      setSchedule((prev) =>
        prev.map((d) => (d.day === day ? res.schedule : d))
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update availability");
    } finally {
      setUpdatingDay(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Weekly Schedule</h1>
        <p className="text-sm text-gray-500">
          Manage your availability for patient bookings.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-gray-400">
          <Loader2 className="animate-spin mr-2" size={18} />
          Loading schedule...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {schedule.map((item) => (
            <Card key={item.day} className="border-gray-200">
              <CardContent className="p-5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Clock3 size={16} className="text-blue-600" />
                    <h3 className="font-semibold text-gray-900">{item.day}</h3>
                  </div>

                  {item.slots?.length > 0 ? (
                    <ul className="mt-3 space-y-1.5">
                      {item.slots.map((slot) => (
                        <li
                          key={slot}
                          className="text-sm text-gray-600 bg-gray-50 border border-gray-100 rounded-lg px-3 py-1.5 inline-block mr-2"
                        >
                          {slot}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm text-gray-400">
                      No slots configured.
                    </p>
                  )}
                </div>

                <button
                  onClick={() => toggleAvailability(item.day)}
                  disabled={updatingDay === item.day}
                >
                  <Badge
                    variant="outline"
                    className={
                      item.available
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200 cursor-pointer"
                        : "bg-gray-100 text-gray-500 border-gray-200 cursor-pointer"
                    }
                  >
                    {updatingDay === item.day
                      ? "Updating..."
                      : item.available
                      ? "Available"
                      : "Unavailable"}
                  </Badge>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
