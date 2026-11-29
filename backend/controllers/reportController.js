const Attendance = require("../models/Attendance");
const Session = require("../models/Session");
const asyncHandler = require("../utils/asyncHandler");
// Répartition par statut, filtrable par date de séance (?from=2026-09-01&to=2026-12-31)
exports.byStatus = asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  const match = {};
  if (from || to) {
    const sessions = await Session.find({
      date: { $gte: new Date(from || 0), $lte: new Date(to || Date.now()) }
    }).select("_id");
    match.session = { $in: sessions.map((s) => s._id) };
  }
  const rows = await Attendance.aggregate([
    { $match: match },
    { $group: { _id: "$status", total: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]);
  res.json(rows);
});
const ExcelJS = require("exceljs");
exports.exportExcel = asyncHandler(async (req, res) => {
  const rows = await Attendance.find()
    .populate("student", "firstName lastName")
    .populate("session");
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Assiduité");
  sheet.columns = [
    { header: "Étudiant", key: "student", width: 28 },
    { header: "Date", key: "date", width: 14 },
    { header: "Statut", key: "status", width: 12 }
  ];
  rows.forEach((r) => sheet.addRow({
    student: `${r.student?.firstName ?? ""} ${r.student?.lastName ?? ""}`.trim(),
    date: r.session?.date ? r.session.date.toISOString().slice(0, 10) : "",
    status: r.status
  }));
  res.setHeader("Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
  res.setHeader("Content-Disposition", "attachment; filename=assiduite.xlsx");
  await workbook.xlsx.write(res);
  res.end();
});