const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middlewares/auth");
const ctrl = require("../controllers/attendanceController");
router.use(protect);
router.get("/", ctrl.getAttendance);
router.post("/", authorize("admin", "teacher"), ctrl.createAttendance);
router.put("/:id", authorize("admin", "teacher"), ctrl.updateAttendance);
router.patch("/:id/justification", authorize("student"), ctrl.submitJustification);
router.patch("/:id/justification/review",
  authorize("academic_manager", "admin"), ctrl.reviewJustification);
module.exports = router;