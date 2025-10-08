import express from "express";
import {
  createDoctor,
  getDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
} from "../controllers/doctorController.js";
import auth from "../middleware/authMiddleware.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// 🔐 Only admins can manage doctors
router.post("/", adminAuth, createDoctor);
router.get("/", auth, getDoctors);       // All authenticated doctors can view the list
router.get("/:id", auth, getDoctorById);
router.put("/:id", adminAuth, updateDoctor);
router.delete("/:id", adminAuth, deleteDoctor);

export default router;
