const express = require("express");
const { verifyAdmin } = require("../middleware/adminAuth");

const { getDashboard } = require("../controllers/adminDashboardController");
const { getBlogs, createBlog, updateBlog, deleteBlog } = require("../controllers/blogController");
const {
  getBookings,
  updateBookingStatus,
  deleteBooking,
} = require("../controllers/bookingController");
const {
  getContactQueries,
  markResponded,
  deleteContactQuery,
} = require("../controllers/contactController");
const {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/adminUserController");

const router = express.Router();

// Everything below requires a valid admin-panel session
router.use(verifyAdmin);

// Dashboard
router.get("/dashboard", getDashboard);

// Blogs
router.get("/blogs", getBlogs);
router.post("/blogs", createBlog);
router.put("/blogs/:id", updateBlog);
router.delete("/blogs/:id", deleteBlog);

// Bookings
router.get("/bookings", getBookings);
router.patch("/bookings/:id/status", updateBookingStatus);
router.delete("/bookings/:id", deleteBooking);

// Contact queries
router.get("/contacts", getContactQueries);
router.patch("/contacts/:id/respond", markResponded);
router.delete("/contacts/:id", deleteContactQuery);

// Users & Roles
router.get("/users", getUsers);
router.post("/users", createUser);
router.patch("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

module.exports = router;
