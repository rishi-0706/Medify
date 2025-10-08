import express from "express";
import { registerDoctor, loginDoctor } from "../controllers/doctorController.js";

const router = express.Router();

// Auth routes (no admin required)
router.post("/register", registerDoctor);
router.post("/login", loginDoctor);

export default router;
