const { validationResult } = require("express-validator");
const Booking = require("../models/Booking");

// POST /api/bookings  (public - submitted from the patient-facing site)
const createBooking = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    const { patientName, phone, email, treatment, preferredDate, preferredTime, message } = req.body;

    const booking = await Booking.create({
      patientName,
      phone,
      email,
      treatment,
      preferredDate,
      preferredTime,
      message,
    });

    return res.status(201).json({ success: true, message: "Booking request received", booking });
  } catch (error) {
    console.error("Create booking error:", error.message);
    return res.status(500).json({ success: false, message: "Could not submit booking" });
  }
};

// GET /api/admin/bookings?search=&status=&date=&page=&limit=
const getBookings = async (req, res) => {
  try {
    const { search = "", status, date, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (search) {
      filter.$or = [
        { patientName: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
      ];
    }
    if (status && status !== "all") filter.status = status;
    if (date) filter.preferredDate = date;

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.max(parseInt(limit, 10) || 10, 1);

    const [bookings, total] = await Promise.all([
      Booking.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Booking.countDocuments(filter),
    ]);

    return res.status(200).json({
      bookings,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
    });
  } catch (error) {
    console.error("Get bookings error:", error.message);
    return res.status(500).json({ message: "Could not load bookings" });
  }
};

// PATCH /api/admin/bookings/:id/status  { status }
const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ["pending", "confirmed", "completed", "cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const booking = await Booking.findByIdAndUpdate(id, { status }, { new: true });
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    return res.status(200).json({ message: "Status updated", booking });
  } catch (error) {
    console.error("Update booking status error:", error.message);
    return res.status(500).json({ message: "Could not update status" });
  }
};

// DELETE /api/admin/bookings/:id
const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByIdAndDelete(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    return res.status(200).json({ message: "Booking deleted" });
  } catch (error) {
    console.error("Delete booking error:", error.message);
    return res.status(500).json({ message: "Could not delete booking" });
  }
};

module.exports = { createBooking, getBookings, updateBookingStatus, deleteBooking };
