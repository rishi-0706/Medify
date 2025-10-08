import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ========================
// AUTH
// ========================

// Register Doctor
export const registerDoctor = async (req, res) => {
  try {
    const { name, login_id, password, specialization } = req.body;

    // Check if doctor already exists
    const existing = await Doctor.findOne({ where: { login_id } });
    if (existing) {
      return res.status(400).json({ error: "Doctor with this login ID already registered" });
    }

    // Create doctor (password will be hashed by model hook, role defaults to 'doctor')
    const doctor = await Doctor.create({ name, login_id, password, specialization });

    res.status(201).json({ 
    message: "Doctor registered successfully", 
    doctor:{
        id: doctor.id,
        name: doctor.name,
        login_id: doctor.login_id,
        specialization: doctor.specialization,
        role: doctor.role
      } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login Doctor
export const loginDoctor = async (req, res) => {
  try {
    const { login_id, password } = req.body;

    // Find doctor by login_id
    const doctor = await Doctor.findOne({ where: { login_id } });
    if (!doctor) {
      return res.status(401).json({ error: "Invalid login ID or password" });
    }

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid login ID or password" });
    }

    // 🔐 Generate JWT with the doctor's role in the payload
    const token = jwt.sign(
      { id: doctor.id, login_id: doctor.login_id, role: doctor.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token,
      doctor: {
        id: doctor.id,
        name: doctor.name,
        login_id: doctor.login_id,
        specialization: doctor.specialization,
        role: doctor.role
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ========================
// CRUD
// ========================

// Create doctor (not for signup, just for admin use)
export const createDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all doctors (with patients)
export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll({ include: Patient });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single doctor by ID (with patients)
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id, { include: Patient });
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update doctor
export const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id);
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    await doctor.update(req.body);
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete doctor
export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id);
    if (!doctor) return res.status(404).json({ error: "Doctor not found" });
    await doctor.destroy();
    res.json({ message: "Doctor deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};