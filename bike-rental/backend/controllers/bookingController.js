import Bike from "../models/Bike.js";
import Booking from "../models/Booking.js";

const getEndDate = (startDate, days) => {
  const d = new Date(startDate);
  d.setDate(d.getDate() + Number(days));
  return d.toISOString().split("T")[0];
};

export const createBooking = async (req, res) => {
  try {
    const { bikeId, startDate, duration, pickupLocation } = req.body;

    if (!bikeId || !startDate || !duration || !pickupLocation) {
      return res.status(400).json({
        success: false,
        message: "All booking fields are required",
      });
    }

    const bike = await Bike.findById(bikeId);

    if (!bike) {
      return res.status(404).json({
        success: false,
        message: "Bike not found",
      });
    }

    if (!bike.available) {
      return res.status(400).json({
        success: false,
        message: "Bike is not available",
      });
    }

    const days = Number(duration);
    const subtotal = bike.price * days;
    const gst = Math.round(subtotal * 0.18);
    const grandTotal = subtotal + gst;

    const bookingId = "BK" + Date.now();

    const booking = await Booking.create({
      bookingId,
      user: req.user._id,
      bike: bike._id,
      days,
      startDate,
      endDate: getEndDate(startDate, days),
      pickupLocation,
      subtotal,
      gst,
      grandTotal,
      status: "Pending",
      bookedAt: new Date().toLocaleDateString("en-IN"),
    });

    const populated = await Booking.findById(booking._id)
      .populate("bike")
      .populate("user", "name email");

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: populated,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("bike")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "My bookings fetched",
      data: bookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findOne({
      bookingId,
      user: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    booking.status = "Cancelled";
    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: booking,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllBookingsAdmin = async (req, res) => {
  try {
    const { search = "", page = 1, limit = 10, status = "" } = req.query;

    const query = {};
    if (status) query.status = status;

    const bookingsRaw = await Booking.find(query)
      .populate("bike")
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    const filtered = bookingsRaw.filter((b) => {
      const q = search.toLowerCase();
      return (
        b.bookingId?.toLowerCase().includes(q) ||
        b.user?.name?.toLowerCase().includes(q) ||
        b.bike?.name?.toLowerCase().includes(q)
      );
    });

    const start = (Number(page) - 1) * Number(limit);
    const paginated = filtered.slice(start, start + Number(limit));

    return res.status(200).json({
      success: true,
      message: "All bookings fetched",
      data: {
        bookings: paginated,
        pagination: {
          total: filtered.length,
          page: Number(page),
          pages: Math.ceil(filtered.length / Number(limit)),
          limit: Number(limit),
        },
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPendingBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ status: "Pending" })
      .populate("bike")
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Pending bookings fetched",
      data: bookings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const approveBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      bookingId: req.params.bookingId,
    }).populate("bike");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    booking.status = "Active";
    await booking.save();

    if (booking.bike) {
      booking.bike.available = false;
      await booking.bike.save();
    }

    return res.status(200).json({
      success: true,
      message: "Booking approved",
      data: booking,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const rejectBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      bookingId: req.params.bookingId,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    booking.status = "Rejected";
    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking rejected",
      data: booking,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};