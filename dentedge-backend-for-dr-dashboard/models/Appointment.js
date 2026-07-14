const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    patientName: { type: String, required: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient" },
    treatment: { type: String, required: true },
    date: { type: String, required: true }, // stored as YYYY-MM-DD for simple filtering
    time: { type: String, required: true },
    status: {
      type: String,
      enum: ["upcoming", "completed", "cancelled"],
      default: "upcoming",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
