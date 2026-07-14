const bcrypt = require("bcryptjs");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const DoctorPatient = require("../models/DoctorPatient");
const Schedule = require("../models/Schedule");
const Service = require("../models/Service");
const { generateAccessToken, generateRefreshToken } = require("../utils/generateTokens");

const todayStr = () => new Date().toISOString().slice(0, 10);

// POST /api/doctor/login  { doctorId, password }
const doctorLogin = async (req, res) => {
  try {
    const { doctorId, password } = req.body;

    if (!doctorId || !password) {
      return res.status(400).json({ message: "doctorId and password are required" });
    }

    const doctor = await Doctor.findOne({ doctorId: doctorId.trim() });
    if (!doctor) {
      return res.status(401).json({ message: "Invalid Doctor ID or Password" });
    }

    if (doctor.status === "Inactive") {
      return res.status(403).json({ message: "This account has been deactivated" });
    }

    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid Doctor ID or Password" });
    }

    const payload = { id: doctor._id, role: "doctor", doctorId: doctor.doctorId };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    doctor.refreshToken = refreshToken;
    await doctor.save();

    const { password: _pw, refreshToken: _rt, ...safeDoctor } = doctor.toObject();

    return res.status(200).json({
      message: "Doctor login successful",
      accessToken,
      refreshToken,
      doctor: { ...safeDoctor, role: "doctor" },
    });
  } catch (error) {
    console.error("Doctor login error:", error.message);
    return res.status(500).json({ message: "Something went wrong during login" });
  }
};

// GET /api/doctor/dashboard
const getDashboard = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const today = todayStr();

    const [todayAppointments, totalPatients, pendingCount, recentAppointments] = await Promise.all([
      Appointment.find({ doctor: doctorId, date: today }).sort({ time: 1 }),
      DoctorPatient.countDocuments({ doctor: doctorId }),
      Appointment.countDocuments({ doctor: doctorId, status: "upcoming" }),
      Appointment.find({ doctor: doctorId }).sort({ createdAt: -1 }).limit(10),
    ]);

    // Weekly trend: count appointments per weekday over the last 7 days
    const last7 = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().slice(0, 10);
    });

    const weekAppointments = await Appointment.find({
      doctor: doctorId,
      date: { $in: last7 },
    });

    const weeklyAppointmentsTrend = last7.map((dateStr) => {
      const d = new Date(dateStr);
      const day = d.toLocaleDateString("en-US", { weekday: "short" });
      const count = weekAppointments.filter((a) => a.date === dateStr).length;
      return { day, appointments: count };
    });

    return res.status(200).json({
      stats: {
        todaysAppointments: todayAppointments.length,
        totalPatients,
        pendingRequests: pendingCount,
      },
      todayAppointments,
      recentAppointments,
      weeklyAppointmentsTrend,
    });
  } catch (error) {
    console.error("Dashboard error:", error.message);
    return res.status(500).json({ message: "Could not load dashboard data" });
  }
};

// GET /api/doctor/appointments?status=upcoming|completed|cancelled
const getAppointments = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const { status } = req.query;

    const filter = { doctor: doctorId };
    if (status && status !== "all") filter.status = status;

    const appointments = await Appointment.find(filter).sort({ date: -1, time: 1 });
    return res.status(200).json({ appointments });
  } catch (error) {
    console.error("Appointments error:", error.message);
    return res.status(500).json({ message: "Could not load appointments" });
  }
};

// GET /api/doctor/patients
const getPatients = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const patients = await DoctorPatient.find({ doctor: doctorId }).sort({ createdAt: -1 });
    return res.status(200).json({ patients });
  } catch (error) {
    console.error("Patients error:", error.message);
    return res.status(500).json({ message: "Could not load patients" });
  }
};

// GET /api/doctor/schedule
const getSchedule = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const schedule = await Schedule.find({ doctor: doctorId }).sort({ createdAt: 1 });
    return res.status(200).json({ schedule });
  } catch (error) {
    console.error("Schedule error:", error.message);
    return res.status(500).json({ message: "Could not load schedule" });
  }
};

// PATCH /api/doctor/schedule/:day  (toggle availability)
const updateScheduleDay = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const { day } = req.params;

    const entry = await Schedule.findOne({ doctor: doctorId, day });
    if (!entry) return res.status(404).json({ message: "Schedule day not found" });

    entry.available = !entry.available;
    await entry.save();

    return res.status(200).json({ schedule: entry });
  } catch (error) {
    console.error("Update schedule error:", error.message);
    return res.status(500).json({ message: "Could not update schedule" });
  }
};

// GET /api/doctor/pricing
const getPricing = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const pricing = await Service.find({ doctor: doctorId }).sort({ category: 1 });
    return res.status(200).json({ pricing });
  } catch (error) {
    console.error("Pricing error:", error.message);
    return res.status(500).json({ message: "Could not load pricing" });
  }
};

module.exports = {
  doctorLogin,
  getDashboard,
  getAppointments,
  getPatients,
  getSchedule,
  updateScheduleDay,
  getPricing,
};
