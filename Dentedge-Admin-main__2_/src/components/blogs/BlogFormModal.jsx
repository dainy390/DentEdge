import { useState, useCallback, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { toast } from "sonner";

export function BlogFormModal({
  open,
  onClose,
  onSubmit,
  blog = null,
  loading = false,
}) {
  const [form, setForm] = useState({
    title: "",
    slug: "",
    featuredImage: "",
    shortDescription: "",
    content: "",
    author: "",
    status: "draft",
  });

  // Sync form when editing
  useEffect(() => {
    if (blog) {
      setForm({
        title: blog.title || "",
        slug: blog.slug || "",
        featuredImage: blog.featuredImage || "",
        shortDescription: blog.shortDescription || "",
        content: blog.content || "",
        author: blog.author || "",
        status: blog.status || "draft",
      });
    }
  }, [blog]);

  const handleChange = useCallback((field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (field === "title") {
      setForm((prev) => ({
        ...prev,
        slug: value
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      }));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (!form.author.trim()) {
      toast.error("Author is required");
      return;
    }

    onSubmit(form);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {blog ? "Edit Blog" : "Add New Blog"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) =>
                  handleChange("title", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={form.slug}
                onChange={(e) =>
                  handleChange("slug", e.target.value)
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="author">Author *</Label>
              <Input
                id="author"
                value={form.author}
                onChange={(e) =>
                  handleChange("author", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) =>
                  handleChange("status", v)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">
                    Draft
                  </SelectItem>
                  <SelectItem value="published">
                    Published
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="featuredImage">
              Featured Image URL
            </Label>
            <Input
              id="featuredImage"
              value={form.featuredImage}
              onChange={(e) =>
                handleChange("featuredImage", e.target.value)
              }
              placeholder="https://..."
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="shortDescription">
              Short Description
            </Label>
            <Textarea
              id="shortDescription"
              value={form.shortDescription}
              onChange={(e) =>
                handleChange("shortDescription", e.target.value)
              }
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={form.content}
              onChange={(e) =>
                handleChange("content", e.target.value)
              }
              rows={8}
              placeholder="Blog content"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : blog
                ? "Update"
                : "Create"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}