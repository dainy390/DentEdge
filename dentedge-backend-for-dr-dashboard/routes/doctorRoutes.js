const express = require("express");
const {
  doctorLogin,
  getDashboard,
  getAppointments,
  getPatients,
  getSchedule,
  updateScheduleDay,
  getPricing,
} = require("../controllers/doctorController");
const { verifyToken, requireRole } = require("../middleware/auth");

const router = express.Router();

// Public
router.post("/login", doctorLogin);

// Protected (doctor only, from here down)
router.use(verifyToken, requireRole("doctor"));

router.get("/dashboard", getDashboard);
router.get("/appointments", getAppointments);
router.get("/patients", getPatients);
router.get("/schedule", getSchedule);
router.patch("/schedule/:day", updateScheduleDay);
router.get("/pricing", getPricing);

module.exports = router;
