import Prescription from "../models/Prescription.js";
import Patient from "../models/Patient.js";

export const createPrescription = async (req, res) => {
  try {
    const { patientId, symptoms, medicines, notes } = req.body;

    const prescription = await Prescription.create({
      doctorId: req.doctor.id,  // from auth middleware
      patientId,
      symptoms,
      medicines,
      notes,
    });

    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ message: "Error creating prescription", error });
  }
};

// READ all for logged-in doctor
export const getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.findAll({
      where: { doctorId: req.doctor.id },
      include: [{ model: Patient, attributes: ["id", "name"] }],
    });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching prescriptions", error });
  }
};

// READ by ID
export const getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findOne({
      where: { id: req.params.id, doctorId: req.doctor.id },
      include: [{ model: Patient, attributes: ["id", "name"] }],
    });

    if (!prescription) return res.status(404).json({ message: "Not found" });

    res.json(prescription);
  } catch (error) {
    res.status(500).json({ message: "Error fetching prescription", error });
  }
};

// READ all for a patient
export const getPrescriptionsByPatient = async (req, res) => {
  try {
    const prescriptions = await Prescription.findAll({
      where: { patientId: req.params.patientId, doctorId: req.doctor.id },
    });

    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching prescriptions", error });
  }
};

// UPDATE
export const updatePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findOne({
      where: { id: req.params.id, doctorId: req.doctor.id },
    });

    if (!prescription) return res.status(404).json({ message: "Not found" });

    await prescription.update(req.body);
    res.json(prescription);
  } catch (error) {
    res.status(500).json({ message: "Error updating prescription", error });
  }
};

// DELETE
export const deletePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findOne({
      where: { id: req.params.id, doctorId: req.doctor.id },
    });

    if (!prescription) return res.status(404).json({ message: "Not found" });

    await prescription.destroy();
    res.json({ message: "Prescription deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting prescription", error });
  }
};
