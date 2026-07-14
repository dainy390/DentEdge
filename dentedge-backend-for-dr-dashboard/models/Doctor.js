const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    doctorId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    specialization: { type: String, default: "General Dentist" },
    password: { type: String, required: true },
    role: { type: String, default: "doctor" },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
    avatarInitials: { type: String },
    refreshToken: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
