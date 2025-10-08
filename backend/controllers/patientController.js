import Patient from "../models/Patient.js";
import Doctor from "../models/Doctor.js";

// Create Patient (linked to logged-in doctor)
export const createPatient = async (req, res) => {
  try {
    const { name, age, condition } = req.body;

    const patient = await Patient.create({
      name,
      age,
      condition,
      doctorId: req.doctor.id, // from JWT
    });

    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all patients of logged-in doctor
export const getPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({ where: { doctorId: req.doctor.id } });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single patient
export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      where: { id: req.params.id, doctorId: req.doctor.id },
    });
    if (!patient) return res.status(404).json({ error: "Patient not found" });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update patient
export const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      where: { id: req.params.id, doctorId: req.doctor.id },
    });
    if (!patient) return res.status(404).json({ error: "Patient not found" });

    await patient.update(req.body);
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete patient
export const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      where: { id: req.params.id, doctorId: req.doctor.id },
    });
    if (!patient) return res.status(404).json({ error: "Patient not found" });

    await patient.destroy();
    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
