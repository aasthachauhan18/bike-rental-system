import bcrypt from "bcryptjs";
import crypto from "crypto";
import nodemailer from "nodemailer";
import User from "../models/User.js";
import ResetToken from "../models/ResetToken.js";
import generateToken from "../utils/generateToken.js";

export const registerUser = async (req, res) => {
  const { firstName, lastName, email, phone, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ success: false, message: "Please fill all required fields" });
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(400).json({ success: false, message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    firstName,
    lastName,
    name: `${firstName} ${lastName}`,
    email: email.toLowerCase(),
    phone,
    password: hashedPassword,
    role: "user"
  });

  const token = generateToken(user);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: {
      token,
      user: {
        _id: user._id,
        name: user.name,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    }
  });
};

export const loginUser = async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  if (role && user.role !== role) {
    return res.status(401).json({ success: false, message: "Role mismatch" });
  }

  if (user.status === "suspended") {
    return res.status(403).json({ success: false, message: "Account suspended by admin" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({ success: false, message: "Invalid credentials" });
  }

  const token = generateToken(user);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    }
  });
};

export const getProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile fetched",
    data: req.user
  });
};

export const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ success: false, message: "Both passwords are required" });
  }

  const user = await User.findById(req.user._id);
  const isMatch = await bcrypt.compare(currentPassword, user.password);

  if (!isMatch) {
    return res.status(400).json({ success: false, message: "Current password is incorrect" });
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  res.status(200).json({
    success: true,
    message: "Password changed successfully"
  });
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email: email?.toLowerCase() });

  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  const rawToken = crypto.randomBytes(32).toString("hex");

  await ResetToken.deleteMany({ userId: user._id });

  await ResetToken.create({
    userId: user._id,
    token: rawToken,
    expiresAt: new Date(Date.now() + 15 * 60 * 1000)
  });

  const resetLink = `${process.env.CLIENT_URL}/reset-password/${rawToken}`;

  try {
    if (process.env.MAIL_USER && process.env.MAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.MAIL_USER,
          pass: process.env.MAIL_PASS
        }
      });

      await transporter.sendMail({
        from: process.env.MAIL_USER,
        to: user.email,
        subject: "Bike Rental Password Reset",
        html: `
          <h2>Password Reset</h2>
          <p>Click the link below to reset your password:</p>
          <a href="${resetLink}">${resetLink}</a>
          <p>This link expires in 15 minutes.</p>
        `
      });
    }

    return res.status(200).json({
      success: true,
      message: "Reset link sent successfully",
      data: { resetLink }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Email sending failed",
      error: error.message
    });
  }
};

export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  const tokenDoc = await ResetToken.findOne({ token });

  if (!tokenDoc) {
    return res.status(400).json({ success: false, message: "Invalid reset token" });
  }

  if (new Date() > tokenDoc.expiresAt) {
    await ResetToken.deleteOne({ _id: tokenDoc._id });
    return res.status(400).json({ success: false, message: "Reset token expired" });
  }

  const user = await User.findById(tokenDoc.userId);
  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  await ResetToken.deleteOne({ _id: tokenDoc._id });

  res.status(200).json({
    success: true,
    message: "Password reset successful"
  });
};