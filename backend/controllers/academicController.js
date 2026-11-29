const Academic = require("../models/Academic");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
exports.list = asyncHandler(async (req, res) => {
  res.json(await Academic.find().sort({ academicYear: -1 }));
});
exports.getOne = asyncHandler(async (req, res) => {
  const item = await Academic.findById(req.params.id);
  if (!item) throw new AppError("Organisation introuvable", 404);
  res.json(item);
});
exports.create = asyncHandler(async (req, res) => {
  const item = await Academic.create(req.body);
  res.status(201).json(item);
});
// Sous-document : ajouter un semestre à une année universitaire
exports.addSemester = asyncHandler(async (req, res) => {
  const item = await Academic.findById(req.params.id);
  if (!item) throw new AppError("Organisation introuvable", 404);
  item.semesters.push({ name: req.body.name, tracks: [] });
  await item.save();
  res.status(201).json(item);
});
exports.remove = asyncHandler(async (req, res) => {
  const item = await Academic.findByIdAndDelete(req.params.id);
  if (!item) throw new AppError("Organisation introuvable", 404);
  res.json({ message: "Organisation supprimée" });
});
