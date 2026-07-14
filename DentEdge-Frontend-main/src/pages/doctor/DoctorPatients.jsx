import { useEffect, useMemo, useState } from "react";
import { Search, Phone, Loader2 } from "lucide-react";
import { toast } from "react-toastify";

import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { getDoctorPatients } from "../../services/doctorService";

const statusStyles = {
  New: "bg-blue-50 text-blue-700 border-blue-200",
  Ongoing: "bg-amber-50 text-amber-700 border-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function DoctorPatients() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await getDoctorPatients();
        if (mounted) setPatients(res.patients || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Could not load patients");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    return patients.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [patients, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
          <p className="text-sm text-gray-500">
            {patients.length} patients under your care.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patients..."
            className="pl-9 h-10"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-gray-400">
          <Loader2 className="animate-spin mr-2" size={18} />
          Loading patients...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((patient) => (
            <Card key={patient._id} className="border-gray-200">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-blue-600 text-white font-semibold flex items-center justify-center">
                      {patient.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {patient.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {patient.age} yrs • {patient.gender}
                      </p>
                    </div>
                  </div>

                  <Badge variant="outline" className={statusStyles[patient.status]}>
                    {patient.status}
                  </Badge>
                </div>

                <div className="mt-4 space-y-1.5 text-sm">
                  <p className="text-gray-600">
                    <span className="text-gray-400">Treatment: </span>
                    {patient.treatment}
                  </p>
                  <p className="text-gray-600">
                    <span className="text-gray-400">Last Visit: </span>
                    {patient.lastVisit}
                  </p>
                  <p className="text-gray-600 flex items-center gap-1.5">
                    <Phone size={13} className="text-gray-400" />
                    {patient.phone}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}

          {filtered.length === 0 && (
            <p className="text-gray-400 col-span-full text-center py-10">
              No patients found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
