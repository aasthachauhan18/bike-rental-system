import express from "express";
import {
  getOverview,
  getUsers,
  updateUserStatus
} from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/overview", protect, adminOnly, getOverview);
router.get("/users", protect, adminOnly, getUsers);
router.patch("/users/:id/status", protect, adminOnly, updateUserStatus);

export default router;