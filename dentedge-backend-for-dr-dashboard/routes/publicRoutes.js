const express = require("express");
const { body } = require("express-validator");
const { createContactQuery } = require("../controllers/contactController");
const { createBooking } = require("../controllers/bookingController");

const router = express.Router();

// POST /api/contact
router.post(
  "/contact",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").trim().isEmail().withMessage("A valid email is required"),
    body("phone").optional({ checkFalsy: true }).trim(),
    body("subject")
      .trim()
      .notEmpty()
      .withMessage("Subject is required")
      .isLength({ max: 200 })
      .withMessage("Subject must be less than 200 characters"),
    body("message")
      .trim()
      .notEmpty()
      .withMessage("Message is required")
      .isLength({ max: 2000 })
      .withMessage("Message must be less than 2000 characters"),
  ],
  createContactQuery
);

// POST /api/bookings
router.post(
  "/bookings",
  [
    body("patientName").trim().notEmpty().withMessage("Name is required"),
    body("phone").trim().notEmpty().withMessage("Phone is required"),
    body("email").optional({ checkFalsy: true }).trim().isEmail().withMessage("A valid email is required"),
    body("treatment").trim().notEmpty().withMessage("Treatment is required"),
    body("preferredDate").trim().notEmpty().withMessage("Preferred date is required"),
    body("preferredTime").trim().notEmpty().withMessage("Preferred time is required"),
    body("message").optional({ checkFalsy: true }).trim(),
  ],
  createBooking
);

module.exports = router;
