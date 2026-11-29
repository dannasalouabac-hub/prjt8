const Session = require("../models/Session");
const Assignment = require("../models/Assignment");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const { assignmentIdsOf } = require("../services/accessService");
exports.createSession = asyncHandler(async (req, res) => {
  const { assignment, date, startTime, endTime, room, type } = req.body;
  const found = await Assignment.findById(assignment);
   if (!found) throw new AppError("Affectation introuvable", 404);
  if (req.user.role === "teacher" && !found.teacher.equals(req.user._id)) {
    throw new AppError("Cette affectation ne vous appartient pas", 403);
  }
  const session = await Session.create({ assignment, date, startTime, endTime, room, type });
  res.status(201).json(session);
});
exports.getSessions = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.user.role === "teacher") {
    filter.assignment = { $in: await assignmentIdsOf(req.user._id) };
  }
  const sessions = await Session.find(filter).populate("assignment").sort({ date: -1 });
  res.json(sessions);
});