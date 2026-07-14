import { useState, useMemo, useCallback } from "react";
import { Trash2, Eye, CheckCircle } from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { PageHeader } from "../components/shared/PageHeader";
import { SearchInput } from "../components/shared/SearchInput";
import { StatusBadge } from "../components/shared/StatusBadge";
import { Pagination } from "../components/shared/Pagination";
import { ConfirmModal } from "../components/shared/ConfirmModal";
import { toast } from "sonner";
import { useDebounce } from "../hooks/use-debounce";
import { format } from "date-fns";

const mockContacts = [
  {
    _id: "1",
    name: "John Doe",
    email: "john@email.com",
    phone: "+1234567890",
    subject: "Insurance Query",
    message:
      "I would like to know if you accept my insurance plan XYZ. Can you please provide details about coverage for dental implants?",
    status: "new",
    createdAt: "2025-12-12T10:00:00Z",
  },
  {
    _id: "2",
    name: "Jane Miller",
    email: "jane@email.com",
    phone: "+1987654321",
    subject: "Appointment Inquiry",
    message:
      "Looking for availability next week for a routine checkup.",
    status: "responded",
    createdAt: "2025-12-11T10:00:00Z",
  },
  {
    _id: "3",
    name: "Mike Davis",
    email: "mike@email.com",
    phone: "+1555666777",
    subject: "Emergency Contact",
    message:
      "My tooth is in severe pain. Do you offer emergency appointments on weekends?",
    status: "new",
    createdAt: "2025-12-10T10:00:00Z",
  },
];

const ITEMS_PER_PAGE = 10;

export default function ContactQueriesPage() {
  const [contacts, setContacts] = useState(mockContacts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [deleteId, setDeleteId] = useState(null);
  const [viewContact, setViewContact] = useState(null);

  const debouncedSearch = useDebounce(search);

  const filtered = useMemo(() => {
    let result = contacts;

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== "all") {
      result = result.filter(
        (c) => c.status === statusFilter
      );
    }

    return result;
  }, [contacts, debouncedSearch, statusFilter]);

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

  const handleMarkResponded = useCallback((id) => {
    setContacts((prev) =>
      prev.map((c) =>
        c._id === id
          ? { ...c, status: "responded" }
          : c
      )
    );
    toast.success("Marked as responded");
  }, []);

  const handleDelete = useCallback(() => {
    if (!deleteId) return;

    setContacts((prev) =>
      prev.filter((c) => c._id !== deleteId)
    );

    setDeleteId(null);
    toast.success("Query deleted");
  }, [deleteId]);

  return (
    <div>
      <PageHeader
        title="Contact Queries"
        description="View and manage contact form submissions"
      />

      <div className="bg-card rounded-lg  card-shadow">
        <div className="p-4  flex flex-wrap gap-3 items-center">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search name or email..."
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
              <SelectItem value="new">
                New
              </SelectItem>
              <SelectItem value="responded">
                Responded
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Date</TableHead>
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
                  colSpan={6}
                  className="text-center py-8 text-muted-foreground"
                >
                  No queries found
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((contact) => (
                <TableRow key={contact._id}>
                  <TableCell className="font-medium">
                    {contact.name}
                  </TableCell>

                  <TableCell>
                    {contact.subject}
                  </TableCell>

                  <TableCell>
                    <div className="text-sm">
                      {contact.email}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {contact.phone}
                    </div>
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {format(
                      new Date(contact.createdAt),
                      "MMM d, yyyy"
                    )}
                  </TableCell>

                  <TableCell>
                    <StatusBadge
                      status={contact.status}
                    />
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setViewContact(contact)
                        }
                      >
                        <Eye className="h-4 w-4" />
                      </Button>

                      {contact.status === "new" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleMarkResponded(
                              contact._id
                            )
                          }
                          className="text-success hover:text-success"
                        >
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      )}

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setDeleteId(contact._id)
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
        open={!!viewContact}
        onOpenChange={(v) =>
          !v && setViewContact(null)
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Contact Query
            </DialogTitle>
          </DialogHeader>

          {viewContact && (
            <div className="space-y-3 text-sm">
              {[
                ["Name", viewContact.name],
                ["Email", viewContact.email],
                ["Phone", viewContact.phone],
                ["Subject", viewContact.subject],
                [
                  "Date",
                  format(
                    new Date(
                      viewContact.createdAt
                    ),
                    "MMM d, yyyy h:mm a"
                  ),
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex"
                >
                  <span className="w-24 text-muted-foreground font-medium">
                    {label}
                  </span>
                  <span>{value}</span>
                </div>
              ))}

              <div>
                <span className="text-muted-foreground font-medium block mb-1">
                  Message
                </span>
                <p className="bg-muted rounded-lg p-3">
                  {viewContact.message}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-muted-foreground font-medium">
                  Status
                </span>
                <StatusBadge
                  status={viewContact.status}
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Query"
        description="This will permanently remove this contact query."
      />
    </div>
  );
}