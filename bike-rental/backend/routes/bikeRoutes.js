import express from "express";
import {
  getBikes,
  createBike,
  updateBike,
  deleteBike,
  seedDefaultBikes
} from "../controllers/bikeController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getBikes);
router.post("/", protect, adminOnly, createBike);
router.put("/:id", protect, adminOnly, updateBike);
router.delete("/:id", protect, adminOnly, deleteBike);
router.post("/seed/default", seedDefaultBikes);

export default router;