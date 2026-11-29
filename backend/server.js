require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const checkEnv = require("./config/env");
const { errorHandler, notFound } = require("./middlewares/errorHandler");
checkEnv();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:3000" }));
app.use(express.json({ limit: "100kb" }));
app.get("/api/health", (req, res) => {
  res.json({ message: "API School Attendance opérationnelle" });
});
// Routes ajoutées ici (étapes 24, 28, 31, 34, 40, 51 et 55)
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);
const sessionRoutes = require("./routes/sessionRoutes");
app.use("/api/sessions", sessionRoutes);
const attendanceRoutes = require("./routes/attendanceRoutes");
app.use("/api/attendance", attendanceRoutes);
const notificationRoutes = require("./routes/notificationRoutes");
app.use("/api/notifications", notificationRoutes);
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 5000;
async function startServer() {
  await connectDB();
  app.listen(PORT, () => console.log("Serveur démarré sur le port " + PORT));
}
startServer();