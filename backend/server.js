// server.js
import express from "express";
import cors from "cors";
import sequelize from "./db.js";
import Doctor from "./models/Doctor.js";
import Patient from "./models/Patient.js";
import Appointment from "./models/Appointment.js";

// Import your route files
import prescriptionRoutes from "./routes/prescriptionRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors()); 

/* ------------------- TEST ROUTE ------------------- */
app.get("/", (req, res) => {
  res.send("✅ Sequelize + MySQL backend running");
});

/* ------------------- MOUNT ALL ROUTES ------------------- */

app.use("/api/auth", authRoutes);// Auth
app.use("/api/doctors", doctorRoutes);// Doctor CRUD
app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/prescriptions", prescriptionRoutes);


/* ------------------- DB SYNC + SERVER ------------------- */
sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("✅ Database synced");
    app.listen(5000, () => console.log("🚀 Server running on port 5000"));
  })
  .catch((err) => console.error("❌ DB Error:", err));