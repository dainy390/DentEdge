const mongoose = require("mongoose");

const doctorPatientSchema = new mongoose.Schema(
  {
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    name: { type: String, required: true },
    age: { type: Number },
    gender: { type: String },
    phone: { type: String },
    lastVisit: { type: String },
    treatment: { type: String },
    status: {
      type: String,
      enum: ["New", "Ongoing", "Completed"],
      default: "New",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DoctorPatient", doctorPatientSchema);
