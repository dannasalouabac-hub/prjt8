const mongoose = require("mongoose");
const sessionSchema = new mongoose.Schema({
  assignment: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment", required: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  room: String,
  type: { type: String, default: "course" },
  status: { type: String, enum: ["planned", "completed", "cancelled"], default: "planned" }
}, { timestamps: true });
module.exports = mongoose.model("Session", sessionSchema);
