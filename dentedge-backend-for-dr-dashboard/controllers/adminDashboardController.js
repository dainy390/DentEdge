const Blog = require("../models/Blog");
const Booking = require("../models/Booking");
const ContactQuery = require("../models/ContactQuery");

// GET /api/admin/dashboard
const getDashboard = async (req, res) => {
  try {
    const [
      totalBlogs,
      publishedBlogs,
      pendingBookings,
      newQueries,
      recentBookings,
      recentQueries,
    ] = await Promise.all([
      Blog.countDocuments(),
      Blog.countDocuments({ status: "published" }),
      Booking.countDocuments({ status: "pending" }),
      ContactQuery.countDocuments({ status: "new" }),
      Booking.find().sort({ createdAt: -1 }).limit(5),
      ContactQuery.find().sort({ createdAt: -1 }).limit(5),
    ]);

    return res.status(200).json({
      stats: {
        totalBlogs,
        publishedBlogs,
        pendingBookings,
        newQueries,
      },
      recentBookings,
      recentQueries,
    });
  } catch (error) {
    console.error("Admin dashboard error:", error.message);
    return res.status(500).json({ message: "Could not load dashboard data" });
  }
};

module.exports = { getDashboard };
