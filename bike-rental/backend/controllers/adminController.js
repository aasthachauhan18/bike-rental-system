import User from "../models/User.js";
import Bike from "../models/Bike.js";
import Booking from "../models/Booking.js";

export const getOverview = async (req, res) => {
  const totalUsers = await User.countDocuments({ role: "user" });
  const totalBikes = await Bike.countDocuments();
  const totalBookings = await Booking.countDocuments();
  const pendingBookings = await Booking.countDocuments({ status: "Pending" });

  res.status(200).json({
    success: true,
    message: "Admin overview fetched",
    data: {
      totalUsers,
      totalBikes,
      totalBookings,
      pendingBookings
    }
  });
};

export const getUsers = async (req, res) => {
  const { search = "", page = 1, limit = 10 } = req.query;

  const query = {
    role: "user",
    $or: [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } }
    ]
  };

  const skip = (Number(page) - 1) * Number(limit);

  const total = await User.countDocuments(query);
  const users = await User.find(query)
    .select("-password")
    .skip(skip)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Users fetched",
    data: {
      users,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        limit: Number(limit)
      }
    }
  });
};

export const updateUserStatus = async (req, res) => {
  const { status } = req.body;

  const user = await User.findById(req.params.id).select("-password");

  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  user.status = status || user.status;
  await user.save();

  res.status(200).json({
    success: true,
    message: "User status updated",
    data: user
  });
};