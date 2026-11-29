const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middlewares/auth");
const ctrl = require("../controllers/sessionController");
router.use(protect);
router.get("/", ctrl.getSessions);
router.post("/", authorize("admin", "teacher"), ctrl.createSession);
module.exports = router;