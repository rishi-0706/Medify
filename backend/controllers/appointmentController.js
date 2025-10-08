import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";

/* -------------------- CREATE -------------------- */
export const createAppointment = async (req, res) => {
  try {
    const { patientId, date, time, notes } = req.body;

    const appointment = await Appointment.create({
      doctorId: req.doctor.id, // logged-in doctor
      patientId,
      date,
      time,
      notes,
    });

    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------- READ (All for logged-in doctor) -------------------- */
export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      where: { doctorId: req.doctor.id },
      include: [Doctor, Patient],
    });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------- READ (Single by ID) -------------------- */
export const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      where: { id: req.params.id, doctorId: req.doctor.id },
      include: [Doctor, Patient],
    });

    if (!appointment)
      return res.status(404).json({ error: "Appointment not found" });

    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------- UPDATE -------------------- */
export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      where: { id: req.params.id, doctorId: req.doctor.id },
    });

    if (!appointment)
      return res.status(404).json({ error: "Appointment not found" });

    await appointment.update(req.body);
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------- DELETE -------------------- */
export const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      where: { id: req.params.id, doctorId: req.doctor.id },
    });

    if (!appointment)
      return res.status(404).json({ error: "Appointment not found" });

    await appointment.destroy();
    res.json({ message: "Appointment deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------- GET ALL for Logged-in Doctor -------------------- */
export const getAppointmentsByDoctor = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      where: { doctorId: req.doctor.id },
      include: [Doctor, Patient],
    });

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
