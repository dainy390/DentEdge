require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("../config/db");

const AdminUser = require("../models/AdminUser");
const Blog = require("../models/Blog");
const Booking = require("../models/Booking");
const ContactQuery = require("../models/ContactQuery");

const run = async () => {
  await connectDB();

  console.log("Seeding admin panel demo data...");

  // 1. Super Admin account
  let admin = await AdminUser.findOne({ email: "admin@clinic.com" });
  if (!admin) {
    const hashedPassword = await bcrypt.hash("admin123", 10);
    admin = await AdminUser.create({
      userId: "AD001",
      name: "Super Admin",
      email: "admin@clinic.com",
      role: "Admin",
      password: hashedPassword,
      status: "Active",
    });
    console.log("✅ Created admin account: admin@clinic.com / admin123");
  } else {
    console.log("ℹ️ Admin account already exists, skipping creation");
  }

  // A couple more sample staff accounts for the Users & Roles page
  const sampleStaff = [
    { userId: "DR001", name: "Dr. Sharma", email: "drsharma@clinic.com", role: "Doctor" },
    { userId: "ST001", name: "Priya Singh", email: "priya@clinic.com", role: "Staff" },
  ];

  for (const staff of sampleStaff) {
    const exists = await AdminUser.findOne({ email: staff.email });
    if (!exists) {
      const hashedPassword = await bcrypt.hash("123456", 10);
      await AdminUser.create({ ...staff, password: hashedPassword, status: "Active" });
    }
  }

  // 2. Blogs (clear + reseed samples so re-running stays clean)
  await Blog.deleteMany({ author: { $in: ["Dr. Smith", "Dr. Johnson"] } });
  await Blog.insertMany([
    {
      title: "Dental Hygiene Tips",
      slug: "dental-hygiene-tips",
      shortDescription: "Top tips for oral health",
      content: "Full content here...",
      author: "Dr. Smith",
      status: "published",
    },
    {
      title: "Understanding Root Canals",
      slug: "understanding-root-canals",
      shortDescription: "What to expect during a root canal",
      content: "Full content here...",
      author: "Dr. Johnson",
      status: "draft",
    },
    {
      title: "Teeth Whitening Guide",
      slug: "teeth-whitening-guide",
      shortDescription: "Professional vs at-home whitening",
      content: "Full content here...",
      author: "Dr. Smith",
      status: "published",
    },
  ]);

  // 3. Bookings
  await Booking.deleteMany({ patientName: { $in: ["Alice Johnson", "Bob Smith", "Carol White"] } });
  await Booking.insertMany([
    {
      patientName: "Alice Johnson",
      phone: "+1234567890",
      email: "alice@email.com",
      treatment: "Teeth Cleaning",
      preferredDate: "2026-07-15",
      preferredTime: "10:00 AM",
      message: "First visit",
      status: "pending",
    },
    {
      patientName: "Bob Smith",
      phone: "+1987654321",
      email: "bob@email.com",
      treatment: "Root Canal",
      preferredDate: "2026-07-18",
      preferredTime: "2:00 PM",
      message: "Follow up needed",
      status: "confirmed",
    },
    {
      patientName: "Carol White",
      phone: "+1122334455",
      email: "carol@email.com",
      treatment: "Whitening",
      preferredDate: "2026-07-10",
      preferredTime: "11:00 AM",
      message: "",
      status: "completed",
    },
  ]);

  // 4. Contact queries
  await ContactQuery.deleteMany({ email: { $in: ["john@email.com", "jane@email.com", "mike@email.com"] } });
  await ContactQuery.insertMany([
    {
      name: "John Doe",
      email: "john@email.com",
      phone: "+1234567890",
      subject: "Insurance Query",
      message:
        "I would like to know if you accept my insurance plan XYZ. Can you please provide details about coverage for dental implants?",
      status: "new",
    },
    {
      name: "Jane Miller",
      email: "jane@email.com",
      phone: "+1987654321",
      subject: "Appointment Inquiry",
      message: "Looking for availability next week for a routine checkup.",
      status: "responded",
    },
    {
      name: "Mike Davis",
      email: "mike@email.com",
      phone: "+1555666777",
      subject: "Emergency Contact",
      message: "My tooth is in severe pain. Do you offer emergency appointments on weekends?",
      status: "new",
    },
  ]);

  console.log("✅ Admin seed complete. Login with admin@clinic.com / admin123");
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error("Admin seed failed:", err);
  process.exit(1);
});
