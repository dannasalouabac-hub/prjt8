const Attendance = require("../models/Attendance");
const Session = require("../models/Session");
const Assignment = require("../models/Assignment");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const createNotification = require("../services/notificationService");
const logAction = require("../services/auditService");
const { sessionIdsOf } = require("../services/accessService");
const STATUSES = ["Present", "Absent", "Late"];
// Un enseignant ne peut agir que sur les séances de ses affectations
async function assertCanAccessSession(user, sessionId) {
  const sessionDoc = await Session.findById(sessionId);
  if (!sessionDoc) throw new AppError("Séance introuvable", 404);
  if (user.role === "teacher") {
    const assignment = await Assignment.findById(sessionDoc.assignment);
    if (!assignment || !assignment.teacher.equals(user._id)) {
      throw new AppError("Séance non autorisée", 403);
    }
  }
  return sessionDoc;
}
exports.createAttendance = asyncHandler(async (req, res) => {
  const { student, session, status } = req.body;
  if (!STATUSES.includes(status)) throw new AppError("Statut invalide", 400);
  if (!(await User.exists({ _id: student, role: "student" }))) {
    throw new AppError("Étudiant introuvable", 404);
  }
  await assertCanAccessSession(req.user, session);
  if (await Attendance.exists({ student, session })) {
    throw new AppError("Une présence existe déjà pour cet étudiant et cette séance", 409);
  }
  const record = await Attendance.create({ student, session, status });
  if (status === "Absent") {
    await createNotification(
      student, "Nouvelle absence", "Une absence a été enregistrée pour vous.", "absence"
    );
  }
  await logAction(req.user, "ATTENDANCE_CREATED", "Attendance", record._id, { status });
  res.status(201).json(record);
});
exports.getAttendance = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.user.role === "student") filter.student = req.user._id;
  if (req.user.role === "teacher") {
    filter.session = { $in: await sessionIdsOf(req.user._id) };
  }
  const records = await Attendance.find(filter)
    .populate("student", "firstName lastName email")
    .populate("session")
    .sort({ createdAt: -1 });
  res.json(records);
});
exports.updateAttendance = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!STATUSES.includes(status)) throw new AppError("Statut invalide", 400);
  const record = await Attendance.findById(req.params.id);
  if (!record) throw new AppError("Enregistrement introuvable", 404);
  await assertCanAccessSession(req.user, record.session);
  const previous = record.status;
  record.status = status;
  await record.save();
  await logAction(req.user, "ATTENDANCE_UPDATED", "Attendance", record._id,
    { from: previous, to: status });
  res.json(record);
});
exports.submitJustification = asyncHandler(async (req, res) => {
  const { fileUrl } = req.body;
  if (!fileUrl || typeof fileUrl !== "string") {
    throw new AppError("Le justificatif est obligatoire", 400);
  }
  const record = await Attendance.findOne({
    _id: req.params.id,
    student: req.user._id,
    status: "Absent"
  });
  if (!record) throw new AppError("Absence introuvable", 404);
  const current = record.justification?.status;
  if (current === "Pending" || current === "Approved") {
    throw new AppError("Un justificatif est déjà en cours de traitement ou validé", 409);
  }
  record.justification = { fileUrl, submittedAt: new Date(), status: "Pending" };
  await record.save();
  await logAction(req.user, "JUSTIFICATION_SUBMITTED", "Attendance", record._id);
  res.json({ message: "Justificatif envoyé", attendance: record });
});
exports.reviewJustification = asyncHandler(async (req, res) => {
  const { status, comment } = req.body;
  if (!["Approved", "Rejected"].includes(status)) {
    throw new AppError("Décision invalide", 400);
  }
  const record = await Attendance.findById(req.params.id);
  if (!record || record.justification?.status !== "Pending") {
    throw new AppError("Demande en attente introuvable", 404);
  }
  record.justification.status = status;
  record.justification.reviewedBy = req.user._id;
  record.justification.reviewedAt = new Date();
  record.justification.comment = comment || "";
  await record.save();
  const verdict = status === "Approved" ? "accepté" : "refusé";
  await createNotification(
    record.student,
    "Justificatif " + verdict,
    "Votre justificatif a été traité par le responsable pédagogique.",
    "justification"
  );
  await logAction(req.user, "JUSTIFICATION_REVIEWED", "Attendance", record._id, { status });
  res.json({ message: "Décision enregistrée", attendance: record });
});
