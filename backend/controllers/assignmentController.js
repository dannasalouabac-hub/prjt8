const Assignment = require("../models/Assignment");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
exports.list = asyncHandler(async (req, res) => {
  const filter = req.user.role === "teacher" ? { teacher: req.user._id } : {};
  res.json(await Assignment.find(filter).populate("teacher", "firstName lastName"));
});
exports.create = asyncHandler(async (req, res) => {
  const { teacher, moduleId, groupId, semesterId, academicYearId } = req.body;
  if (!(await User.exists({ _id: teacher, role: "teacher" }))) {
    throw new AppError("Enseignant introuvable", 404);
  }
  const item = await Assignment.create({ teacher, moduleId, groupId, semesterId, academicYearId });
  res.status(201).json(item);
});