import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";

import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { getDoctorPricing } from "../../services/doctorService";

export default function DoctorPricing() {
  const [loading, setLoading] = useState(true);
  const [pricing, setPricing] = useState([]);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await getDoctorPricing();
        if (mounted) setPricing(res.pricing || []);
      } catch (error) {
        toast.error(error.response?.data?.message || "Could not load pricing");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Service Pricing</h1>
        <p className="text-sm text-gray-500">
          Reference pricing for treatments you offer.
        </p>
      </div>

      <Card className="border-gray-200">
        <CardContent className="p-0 overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center py-16 text-gray-400">
              <Loader2 className="animate-spin mr-2" size={18} />
              Loading pricing...
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b bg-gray-50">
                  <th className="py-3 px-4 font-medium">Service</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">Price</th>
                </tr>
              </thead>
              <tbody>
                {pricing.map((item) => (
                  <tr key={item._id} className="border-b last:border-0">
                    <td className="py-3 px-4 font-medium text-gray-900">
                      {item.service}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="bg-gray-50 text-gray-600 border-gray-200">
                        {item.category}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-700 font-medium">
                      ₹{item.price.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}

                {pricing.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-8 text-center text-gray-400">
                      No pricing configured yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
