const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middlewares/auth");
const ctrl = require("../controllers/assignmentController");
router.use(protect);
router.get("/", ctrl.list);
router.post("/", authorize("admin"), ctrl.create);
module.exports = router;