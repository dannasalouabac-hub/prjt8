const mongoose = require("mongoose");
const assignmentSchema = new mongoose.Schema({
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  moduleId: { type: String, required: true },
  groupId: { type: String, required: true },
  semesterId: { type: String, required: true },
  academicYearId: { type: mongoose.Schema.Types.ObjectId, ref: "Academic", required: true }
}, { timestamps: true });
module.exports = mongoose.model("Assignment", assignmentSchema);