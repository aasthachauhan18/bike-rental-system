import express from "express";
import {
  createBooking,
  getMyBookings,
  cancelBooking,
  getAllBookingsAdmin,
  getPendingBookings,
  approveBooking,
  rejectBooking,
} from "../controllers/bookingController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/my", protect, getMyBookings);
router.patch("/:bookingId/cancel", protect, cancelBooking);

router.get("/admin/all", protect, adminOnly, getAllBookingsAdmin);
router.get("/admin/pending", protect, adminOnly, getPendingBookings);
router.patch("/admin/:bookingId/approve", protect, adminOnly, approveBooking);
router.patch("/admin/:bookingId/reject", protect, adminOnly, rejectBooking);

export default router;