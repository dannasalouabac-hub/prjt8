const mongoose = require("mongoose");
const moduleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: String
});
const groupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});
const trackSchema = new mongoose.Schema({
  name: { type: String, required: true },
  levels: [{ name: String, groups: [groupSchema] }],
  modules: [moduleSchema]
});
const semesterSchema = new mongoose.Schema({
  name: String,
  tracks: [trackSchema]
});
const academicSchema = new mongoose.Schema({
  academicYear: { type: String, required: true },
  semesters: [semesterSchema]
}, { timestamps: true });
module.exports = mongoose.model("Academic", academicSchema);