import { useState, useMemo, useCallback } from "react";
import { Trash2, Eye } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Input } from "../components/ui/input";
import { PageHeader } from "../components/shared/PageHeader";
import { SearchInput } from "../components/shared/SearchInput";
import { StatusBadge } from "../components/shared/StatusBadge";
import { Pagination } from "../components/shared/Pagination";
import { ConfirmModal } from "../components/shared/ConfirmModal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { toast } from "sonner";
import { useDebounce } from "../hooks/use-debounce";
import { format } from "date-fns";

const mockBookings = [
  {
    _id: "1",
    patientName: "Alice Johnson",
    phone: "+1234567890",
    email: "alice@email.com",
    treatment: "Teeth Cleaning",
    preferredDate: "2026-03-01",
    preferredTime: "10:00 AM",
    message: "First visit",
    status: "pending",
    createdAt: "2025-12-10T10:00:00Z",
  },
  {
    _id: "2",
    patientName: "Bob Smith",
    phone: "+1987654321",
    email: "bob@email.com",
    treatment: "Root Canal",
    preferredDate: "2026-03-05",
    preferredTime: "2:00 PM",
    message: "Follow up needed",
    status: "confirmed",
    createdAt: "2025-12-09T10:00:00Z",
  },
  {
    _id: "3",
    patientName: "Carol White",
    phone: "+1122334455",
    email: "carol@email.com",
    treatment: "Whitening",
    preferredDate: "2026-02-28",
    preferredTime: "11:00 AM",
    message: "",
    status: "completed",
    createdAt: "2025-12-08T10:00:00Z",
  },
];

const ITEMS_PER_PAGE = 10;
const statusOptions = ["pending", "confirmed", "completed", "cancelled"];

export default function BookingsPage() {
  const [bookings, setBookings] = useState(mockBookings);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);
  const [viewBooking, setViewBooking] = useState(null);

  const debouncedSearch = useDebounce(search);

  const filtered = useMemo(() => {
    let result = bookings;

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (b) =>
          b.patientName.toLowerCase().includes(q) ||
          b.phone.includes(q)
      );
    }

    if (statusFilter !== "all") {
      result = result.filter((b) => b.status === statusFilter);
    }

    if (dateFilter) {
      result = result.filter(
        (b) => b.preferredDate === dateFilter
      );
    }

    return result;
  }, [bookings, debouncedSearch, statusFilter, dateFilter]);

  const totalPages = Math.ceil(
    filtered.length / ITEMS_PER_PAGE
  );

  const paginated = useMemo(
    () =>
      filtered.slice(
        (page - 1) * ITEMS_PER_PAGE,
        page * ITEMS_PER_PAGE
      ),
    [filtered, page]
  );

  const handleStatusChange = useCallback((id, status) => {
    setBookings((prev) =>
      prev.map((b) =>
        b._id === id ? { ...b, status } : b
      )
    );
    toast.success("Status updated");
  }, []);

  const handleDelete = useCallback(() => {
    if (!deleteId) return;

    setBookings((prev) =>
      prev.filter((b) => b._id !== deleteId)
    );

    setDeleteId(null);
    toast.success("Booking deleted");
  }, [deleteId]);

  return (
    <div>
      <PageHeader
        title="Bookings"
        description="Manage appointment bookings"
      />

      <div className="bg-card rounded-lg  card-shadow">
        <div className="p-4  flex flex-wrap gap-3 items-center">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search name or phone..."
          />

          <Select
            value={statusFilter}
            onValueChange={setStatusFilter}
          >
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                All Status
              </SelectItem>
              {statusOptions.map((s) => (
                <SelectItem
                  key={s}
                  value={s}
                  className="capitalize"
                >
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            type="date"
            value={dateFilter}
            onChange={(e) =>
              setDateFilter(e.target.value)
            }
            className="w-[160px]"
          />
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Patient</TableHead>
              <TableHead>Treatment</TableHead>
              <TableHead>Date & Time</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginated.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-8 text-muted-foreground"
                >
                  No bookings found
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((booking) => (
                <TableRow key={booking._id}>
                  <TableCell>
                    <div className="font-medium">
                      {booking.patientName}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {booking.email}
                    </div>
                  </TableCell>

                  <TableCell>
                    {booking.treatment}
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {booking.preferredDate} ·{" "}
                    {booking.preferredTime}
                  </TableCell>

                  <TableCell>
                    <Select
                      value={booking.status}
                      onValueChange={(v) =>
                        handleStatusChange(
                          booking._id,
                          v
                        )
                      }
                    >
                      <SelectTrigger className="w-[130px] h-8">
                        <StatusBadge
                          status={booking.status}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((s) => (
                          <SelectItem
                            key={s}
                            value={s}
                            className="capitalize"
                          >
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setViewBooking(booking)
                        }
                      >
                        <Eye className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setDeleteId(booking._id)
                        }
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        <div className="p-4 ">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>

      <Dialog
        open={!!viewBooking}
        onOpenChange={(v) =>
          !v && setViewBooking(null)
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Booking Details
            </DialogTitle>
          </DialogHeader>

          {viewBooking && (
            <div className="space-y-3 text-sm">
              {[
                ["Patient", viewBooking.patientName],
                ["Phone", viewBooking.phone],
                ["Email", viewBooking.email],
                ["Treatment", viewBooking.treatment],
                [
                  "Preferred Date",
                  viewBooking.preferredDate,
                ],
                [
                  "Preferred Time",
                  viewBooking.preferredTime,
                ],
                [
                  "Message",
                  viewBooking.message || "—",
                ],
                [
                  "Booked On",
                  format(
                    new Date(
                      viewBooking.createdAt
                    ),
                    "MMM d, yyyy"
                  ),
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex"
                >
                  <span className="w-32 text-muted-foreground font-medium">
                    {label}
                  </span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Booking"
        description="This will permanently remove this booking."
      />
    </div>
  );
}