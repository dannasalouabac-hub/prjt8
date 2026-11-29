const mongoose = require("mongoose");
const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  session: { type: mongoose.Schema.Types.ObjectId, ref: "Session", required: true },
  status: { type: String, enum: ["Present", "Absent", "Late"], required: true },
  justification: {
    fileUrl: String,
    submittedAt: Date,
    status: { type: String, enum: ["Pending", "Approved", "Rejected"] },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    reviewedAt: Date,
    comment: String
  }
}, { timestamps: true });
// Un étudiant ne peut avoir qu’un enregistrement par séance
attendanceSchema.index({ student: 1, session: 1 }, { unique: true });
module.exports = mongoose.model("Attendance", attendanceSchema);