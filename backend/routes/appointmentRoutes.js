import express from "express";
import {
  createAppointment,
  getAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
  getAppointmentsByDoctor,
} from "../controllers/appointmentController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// Create appointment
router.post("/create-appointment", auth, createAppointment);

// Get appointments for the logged-in doctor
router.get("/doctor/me", auth, getAppointmentsByDoctor);

// Get all appointments (with doctor & patient details)
router.get("/", auth, getAppointments);

// Get appointment by ID
router.get("/:id", auth, getAppointmentById);

// Update appointment
router.put("/:id", auth, updateAppointment);

// Delete appointment
router.delete("/:id", auth, deleteAppointment);

export default router;
