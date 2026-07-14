const mongoose = require("mongoose");

const ROLE_PREFIX = {
  Admin: "AD",
  Doctor: "DR",
  Staff: "ST",
  Receptionist: "RC",
};

const adminUserSchema = new mongoose.Schema(
  {
    userId: { type: String, unique: true }, // e.g. AD001, DR002
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["Admin", "Doctor", "Staff", "Receptionist"],
      default: "Staff",
    },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
    refreshToken: { type: String },
  },
  { timestamps: true }
);

// Auto-generate a human friendly userId like DR003 based on role + running count
adminUserSchema.statics.generateUserId = async function (role) {
  const prefix = ROLE_PREFIX[role] || "US";
  const count = await this.countDocuments({ role });
  return `${prefix}${String(count + 1).padStart(3, "0")}`;
};

module.exports = mongoose.model("AdminUser", adminUserSchema);
