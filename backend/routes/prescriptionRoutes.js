// routes/prescriptionRoutes.js
import express from "express";
import {
  createPrescription,
  getPrescriptions,
  getPrescriptionById,
  getPrescriptionsByPatient,
  updatePrescription,
  deletePrescription,
} from "../controllers/prescriptionController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Create
router.post("/", auth, createPrescription); // POST /api/prescriptions

// ✅ Read all (for logged-in doctor)
router.get("/", auth, getPrescriptions); // GET /api/prescriptions

// ✅ Read one by ID
router.get("/:id", auth, getPrescriptionById); // GET /api/prescriptions/:id

// ✅ Read prescriptions for a patient
router.get("/patient/:patientId", auth, getPrescriptionsByPatient); // GET /api/prescriptions/patient/:patientId

// ✅ Update
router.put("/:id", auth, updatePrescription); // PUT /api/prescriptions/:id

// ✅ Delete
router.delete("/:id", auth, deletePrescription); // DELETE /api/prescriptions/:id

export default router;
