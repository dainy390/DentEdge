import { useState, useMemo, useCallback } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { PageHeader } from "../components/shared/PageHeader";
import { SearchInput } from "../components/shared/SearchInput";
import { StatusBadge } from "../components/shared/StatusBadge";
import { Pagination } from "../components/shared/Pagination";
import { ConfirmModal } from "../components/shared/ConfirmModal";
import { BlogFormModal } from "../components/blogs/BlogFormModal";
import { toast } from "sonner";
import { useDebounce } from "../hooks/use-debounce";
import { format } from "date-fns";

// Mock data for demonstration — will be replaced with API calls
const mockBlogs = [
  {
    _id: "1",
    title: "Dental Hygiene Tips",
    slug: "dental-hygiene-tips",
    featuredImage: "",
    shortDescription: "Top tips for oral health",
    content: "Full content here...",
    author: "Dr. Smith",
    status: "published",
    createdAt: "2025-12-01T10:00:00Z",
    updatedAt: "2025-12-01T10:00:00Z",
  },
  {
    _id: "2",
    title: "Understanding Root Canals",
    slug: "understanding-root-canals",
    featuredImage: "",
    shortDescription: "What to expect during a root canal",
    content: "Full content here...",
    author: "Dr. Johnson",
    status: "draft",
    createdAt: "2025-11-20T10:00:00Z",
    updatedAt: "2025-11-20T10:00:00Z",
  },
  {
    _id: "3",
    title: "Teeth Whitening Guide",
    slug: "teeth-whitening-guide",
    featuredImage: "",
    shortDescription: "Professional vs at-home whitening",
    content: "Full content here...",
    author: "Dr. Smith",
    status: "published",
    createdAt: "2025-11-15T10:00:00Z",
    updatedAt: "2025-11-15T10:00:00Z",
  },
];

const ITEMS_PER_PAGE = 10;

export default function BlogsPage() {
  const [blogs, setBlogs] = useState(mockBlogs);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editBlog, setEditBlog] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const debouncedSearch = useDebounce(search);

  const filtered = useMemo(() => {
    if (!debouncedSearch) return blogs;
    const q = debouncedSearch.toLowerCase();
    return blogs.filter((b) =>
      b.title.toLowerCase().includes(q)
    );
  }, [blogs, debouncedSearch]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const paginated = useMemo(
    () =>
      filtered.slice(
        (page - 1) * ITEMS_PER_PAGE,
        page * ITEMS_PER_PAGE
      ),
    [filtered, page]
  );

  const handleCreate = useCallback((data) => {
    const newBlog = {
      ...data,
      _id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setBlogs((prev) => [newBlog, ...prev]);
    setFormOpen(false);
    toast.success("Blog created successfully");
  }, []);

  const handleUpdate = useCallback(
    (data) => {
      if (!editBlog) return;

      setBlogs((prev) =>
        prev.map((b) =>
          b._id === editBlog._id
            ? {
                ...b,
                ...data,
                updatedAt: new Date().toISOString(),
              }
            : b
        )
      );

      setEditBlog(null);
      toast.success("Blog updated successfully");
    },
    [editBlog]
  );

  const handleDelete = useCallback(() => {
    if (!deleteId) return;

    setBlogs((prev) =>
      prev.filter((b) => b._id !== deleteId)
    );

    setDeleteId(null);
    toast.success("Blog deleted");
  }, [deleteId]);

  return (
    <div>
      <PageHeader
        title="Blogs"
        description="Manage your dental blog posts"
        action={
          <Button onClick={() => setFormOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add New Blog
          </Button>
        }
      />

      <div className="bg-card rounded-lg  card-shadow">
        <div className="p-4 ">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search by title..."
          />
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Author</TableHead>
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
                  No blogs found
                </TableCell>
              </TableRow>
            ) : (
              paginated.map((blog) => (
                <TableRow key={blog._id}>
                  <TableCell>
                    <div className="w-10 h-10 rounded bg-muted flex items-center justify-center overflow-hidden">
                      {blog.featuredImage ? (
                        <img
                          src={blog.featuredImage}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          No img
                        </span>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="font-medium">
                    {blog.title}
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {blog.author}
                  </TableCell>

                  <TableCell className="text-muted-foreground">
                    {format(
                      new Date(blog.createdAt),
                      "MMM d, yyyy"
                    )}
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={blog.status} />
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditBlog(blog)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteId(blog._id)}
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

      {formOpen && (
        <BlogFormModal
          open={formOpen}
          onClose={() => setFormOpen(false)}
          onSubmit={handleCreate}
        />
      )}

      {editBlog && (
        <BlogFormModal
          open={!!editBlog}
          onClose={() => setEditBlog(null)}
          onSubmit={handleUpdate}
          blog={editBlog}
        />
      )}

      <ConfirmModal
        open={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Blog"
        description="This will permanently delete this blog post."
      />
    </div>
  );
}