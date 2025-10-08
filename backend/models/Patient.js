import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Doctor from "./Doctor.js";

const Patient = sequelize.define("Patient", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  condition: {
    type: DataTypes.STRING,
    allowNull: true,
  }
});

// Association: one doctor → many patients
Doctor.hasMany(Patient, { foreignKey: "doctorId" });
Patient.belongsTo(Doctor, { foreignKey: "doctorId" });

export default Patient;
