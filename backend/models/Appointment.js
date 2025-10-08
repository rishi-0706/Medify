import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Doctor from "./Doctor.js";
import Patient from "./Patient.js";

const Appointment = sequelize.define("Appointment", {
  date: { type: DataTypes.DATEONLY, allowNull: false },
  time: { type: DataTypes.TIME, allowNull: false },
  notes: { type: DataTypes.TEXT },
});

// Associations
Doctor.hasMany(Appointment, { foreignKey: "doctorId" });
Appointment.belongsTo(Doctor, { foreignKey: "doctorId" });

Patient.hasMany(Appointment, { foreignKey: "patientId" });
Appointment.belongsTo(Patient, { foreignKey: "patientId" });

export default Appointment;
