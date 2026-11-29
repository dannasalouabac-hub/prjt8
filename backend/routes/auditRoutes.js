const express = require("express");
const router = express.Router();
const AuditLog = require("../models/AuditLog");
const { protect, authorize } = require("../middlewares/auth");
const asyncHandler = require("../utils/asyncHandler");
router.get("/", protect, authorize("admin", "academic_manager"), asyncHandler(async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 50, 200);
  const page = Math.max(Number(req.query.page) || 1, 1);
  const logs = await AuditLog.find()
    .populate("user", "firstName lastName role")
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);
  res.json(logs);
}));
module.exports = router;