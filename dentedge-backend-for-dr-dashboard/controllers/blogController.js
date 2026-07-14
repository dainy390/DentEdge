const Blog = require("../models/Blog");

const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

// GET /api/admin/blogs?search=&status=&page=&limit=
const getBlogs = async (req, res) => {
  try {
    const { search = "", status, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (search) filter.title = { $regex: search, $options: "i" };
    if (status && status !== "all") filter.status = status;

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);

    const [blogs, total] = await Promise.all([
      Blog.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Blog.countDocuments(filter),
    ]);

    return res.status(200).json({
      blogs,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    });
  } catch (error) {
    console.error("Get blogs error:", error.message);
    return res.status(500).json({ message: "Could not load blogs" });
  }
};

// POST /api/admin/blogs
const createBlog = async (req, res) => {
  try {
    const { title, featuredImage, shortDescription, content, author, status } = req.body;

    if (!title) return res.status(400).json({ message: "title is required" });

    let slug = slugify(title);
    const existing = await Blog.findOne({ slug });
    if (existing) slug = `${slug}-${Date.now()}`;

    const blog = await Blog.create({
      title,
      slug,
      featuredImage,
      shortDescription,
      content,
      author,
      status: status || "draft",
    });

    return res.status(201).json({ message: "Blog created successfully", blog });
  } catch (error) {
    console.error("Create blog error:", error.message);
    return res.status(500).json({ message: "Could not create blog" });
  }
};

// PUT /api/admin/blogs/:id
const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    if (updates.title) {
      const newSlug = slugify(updates.title);
      const existing = await Blog.findOne({ slug: newSlug, _id: { $ne: id } });
      updates.slug = existing ? `${newSlug}-${Date.now()}` : newSlug;
    }

    const blog = await Blog.findByIdAndUpdate(id, updates, { new: true });
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    return res.status(200).json({ message: "Blog updated successfully", blog });
  } catch (error) {
    console.error("Update blog error:", error.message);
    return res.status(500).json({ message: "Could not update blog" });
  }
};

// DELETE /api/admin/blogs/:id
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findByIdAndDelete(id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    return res.status(200).json({ message: "Blog deleted" });
  } catch (error) {
    console.error("Delete blog error:", error.message);
    return res.status(500).json({ message: "Could not delete blog" });
  }
};

module.exports = { getBlogs, createBlog, updateBlog, deleteBlog };
