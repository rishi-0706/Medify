import express from "express";
import { createPatient, getPatients, getPatientById, updatePatient, deletePatient } from "../controllers/patientController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();
// All routes are protected
router.post("/", auth, createPatient);        // POST /api/patients
router.get("/", auth, getPatients);           // GET /api/patients
router.get("/:id", auth, getPatientById);     // GET /api/patients/:id
router.put("/:id", auth, updatePatient);      // PUT /api/patients/:id
router.delete("/:id", auth, deletePatient);   // DELETE /api/patients/:id

export default router;
