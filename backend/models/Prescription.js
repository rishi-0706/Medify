// models/Prescription.js
import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Doctor from "./Doctor.js";
import Patient from "./Patient.js";

const Prescription = sequelize.define(
  "Prescription",
  {
    symptoms: {
      type: DataTypes.JSON, // Store symptoms as an array
      allowNull: false,
    },
    medicines: {
      type: DataTypes.JSON, // Store medicines as an array
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
    },
    doctorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Doctor,
        key: "id",
      },
    },
    patientId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Patient,
        key: "id",
      },
    },
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);

// Associations with cascade delete
Doctor.hasMany(Prescription, { foreignKey: "doctorId", onDelete: "CASCADE" });
Prescription.belongsTo(Doctor, { foreignKey: "doctorId" });

Patient.hasMany(Prescription, { foreignKey: "patientId", onDelete: "CASCADE" });
Prescription.belongsTo(Patient, { foreignKey: "patientId" });

export default Prescription;
