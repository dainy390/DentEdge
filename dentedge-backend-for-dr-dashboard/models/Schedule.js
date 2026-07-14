const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema(
  {
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    day: { type: String, required: true },
    slots: [{ type: String }],
    available: { type: Boolean, default: true },
  },
  { timestamps: true }
);

scheduleSchema.index({ doctor: 1, day: 1 }, { unique: true });

module.exports = mongoose.model("Schedule", scheduleSchema);
