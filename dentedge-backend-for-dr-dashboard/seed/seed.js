require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("../config/db");

const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const DoctorPatient = require("../models/DoctorPatient");
const Schedule = require("../models/Schedule");
const Service = require("../models/Service");

const todayStr = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

const run = async () => {
  await connectDB();

  console.log("Seeding demo doctor + dashboard data...");

  // 1. Doctor
  const hashedPassword = await bcrypt.hash("doctor123", 10);

  let doctor = await Doctor.findOne({ doctorId: "DR001" });
  if (!doctor) {
    doctor = await Doctor.create({
      doctorId: "DR001",
      name: "Dr. Riya Sharma",
      email: "riya.sharma@dentedge.com",
      specialization: "General Dentist",
      password: hashedPassword,
      avatarInitials: "RS",
    });
    console.log("✅ Created doctor DR001 / doctor123");
  } else {
    console.log("ℹ️ Doctor DR001 already exists, skipping creation");
  }

  // Clear old sample data tied to this doctor so re-seeding stays clean
  await Promise.all([
    Appointment.deleteMany({ doctor: doctor._id }),
    DoctorPatient.deleteMany({ doctor: doctor._id }),
    Schedule.deleteMany({ doctor: doctor._id }),
    Service.deleteMany({ doctor: doctor._id }),
  ]);

  // 2. Appointments
  await Appointment.insertMany([
    { doctor: doctor._id, patientName: "Aditya Verma", treatment: "Root Canal - Session 2", date: todayStr(0), time: "10:00 AM", status: "upcoming" },
    { doctor: doctor._id, patientName: "Meera Kapoor", treatment: "Teeth Whitening", date: todayStr(0), time: "11:30 AM", status: "upcoming" },
    { doctor: doctor._id, patientName: "Sanjay Rathi", treatment: "Dental Implant Consultation", date: todayStr(0), time: "01:00 PM", status: "upcoming" },
    { doctor: doctor._id, patientName: "Ishita Nair", treatment: "Braces Adjustment", date: todayStr(-1), time: "03:30 PM", status: "completed" },
    { doctor: doctor._id, patientName: "Karan Malhotra", treatment: "Routine Checkup", date: todayStr(-1), time: "09:15 AM", status: "completed" },
    { doctor: doctor._id, patientName: "Priya Desai", treatment: "Gum Treatment", date: todayStr(-2), time: "04:00 PM", status: "cancelled" },
    { doctor: doctor._id, patientName: "Rohit Bansal", treatment: "Routine Checkup", date: todayStr(-3), time: "10:30 AM", status: "completed" },
    { doctor: doctor._id, patientName: "Neha Joshi", treatment: "Cavity Filling", date: todayStr(-4), time: "12:00 PM", status: "completed" },
  ]);

  // 3. Patients
  await DoctorPatient.insertMany([
    { doctor: doctor._id, name: "Aditya Verma", age: 34, gender: "Male", phone: "+91 98765 43210", lastVisit: todayStr(-7), treatment: "Root Canal", status: "Ongoing" },
    { doctor: doctor._id, name: "Meera Kapoor", age: 27, gender: "Female", phone: "+91 91234 56780", lastVisit: todayStr(-12), treatment: "Teeth Whitening", status: "Ongoing" },
    { doctor: doctor._id, name: "Sanjay Rathi", age: 45, gender: "Male", phone: "+91 99887 66554", lastVisit: todayStr(-20), treatment: "Implant Consultation", status: "New" },
    { doctor: doctor._id, name: "Ishita Nair", age: 19, gender: "Female", phone: "+91 90909 80808", lastVisit: todayStr(-1), treatment: "Braces", status: "Ongoing" },
    { doctor: doctor._id, name: "Karan Malhotra", age: 52, gender: "Male", phone: "+91 98123 45670", lastVisit: todayStr(-1), treatment: "Routine Checkup", status: "Completed" },
  ]);

  // 4. Schedule
  await Schedule.insertMany([
    { doctor: doctor._id, day: "Monday", slots: ["09:00 AM - 01:00 PM", "03:00 PM - 06:00 PM"], available: true },
    { doctor: doctor._id, day: "Tuesday", slots: ["09:00 AM - 01:00 PM", "03:00 PM - 06:00 PM"], available: true },
    { doctor: doctor._id, day: "Wednesday", slots: ["09:00 AM - 01:00 PM"], available: true },
    { doctor: doctor._id, day: "Thursday", slots: ["09:00 AM - 01:00 PM", "03:00 PM - 06:00 PM"], available: true },
    { doctor: doctor._id, day: "Friday", slots: ["09:00 AM - 01:00 PM", "03:00 PM - 06:00 PM"], available: true },
    { doctor: doctor._id, day: "Saturday", slots: ["10:00 AM - 02:00 PM"], available: true },
    { doctor: doctor._id, day: "Sunday", slots: [], available: false },
  ]);

  // 5. Pricing
  await Service.insertMany([
    { doctor: doctor._id, service: "Routine Checkup", category: "General", price: 500 },
    { doctor: doctor._id, service: "Teeth Whitening", category: "Cosmetic", price: 3500 },
    { doctor: doctor._id, service: "Root Canal Treatment", category: "Restorative", price: 6000 },
    { doctor: doctor._id, service: "Dental Implant", category: "Surgical", price: 25000 },
    { doctor: doctor._id, service: "Braces (Full Set)", category: "Orthodontic", price: 45000 },
    { doctor: doctor._id, service: "Gum Treatment", category: "Periodontal", price: 4000 },
    { doctor: doctor._id, service: "Bridges", category: "Restorative", price: 12000 },
    { doctor: doctor._id, service: "Kids Dental Care", category: "Pediatric", price: 800 },
  ]);

  console.log("✅ Seed complete. Login with Doctor ID: DR001 / Password: doctor123");
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
