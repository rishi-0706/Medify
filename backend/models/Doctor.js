import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import bcrypt from "bcryptjs"; 

const Doctor = sequelize.define("Doctor", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  login_id: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  specialization: {
    type: DataTypes.STRING,
  },
  role: {
    type: DataTypes.STRING,
    defaultValue: "doctor", // Default role is 'doctor'
  },
});

// 🔐 Hook to hash password before saving
Doctor.beforeCreate(async (doctor) => {
  const salt = await bcrypt.genSalt(10);
  doctor.password = await bcrypt.hash(doctor.password, salt);
});

export default Doctor;