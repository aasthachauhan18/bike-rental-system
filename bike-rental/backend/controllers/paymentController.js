import Booking from "../models/Booking.js";
import Payment from "../models/Payment.js";

export const createPayment = async (req, res) => {
  const { bookingId, method, amount } = req.body;

  if (!bookingId || !method || !amount) {
    return res.status(400).json({
      success: false,
      message: "All payment fields are required"
    });
  }

  const booking = await Booking.findOne({ bookingId }).populate("bike");

  if (!booking) {
    return res.status(404).json({
      success: false,
      message: "Booking not found"
    });
  }

  const payment = await Payment.create({
    booking: booking._id,
    bookingId,
    method,
    amount,
    transactionId: "TXN" + Date.now(),
    status: "Paid"
  });

  booking.status = "Pending";
  booking.paidAt = new Date().toLocaleDateString("en-IN");
  await booking.save();

  res.status(201).json({
    success: true,
    message: "Payment successful. Booking sent for admin approval.",
    data: {
      payment,
      booking
    }
  });
};