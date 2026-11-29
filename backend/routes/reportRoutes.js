const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middlewares/auth");
const ctrl = require("../controllers/reportController");
router.get("/attendance-by-status", protect,
  authorize("academic_manager", "admin"), ctrl.byStatus);
module.exports = router;