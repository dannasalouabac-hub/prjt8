const express = require("express");
const router = express.Router();
const Notification = require("../models/Notification");
const { protect } = require("../middlewares/auth");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
router.use(protect);
router.get("/", asyncHandler(async (req, res) => {
  const items = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(items);
}));
router.patch("/read-all", asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true });
  res.json({ message: "Notifications marquées comme lues" });
}));
// Le filtre sur user garantit qu’on ne lit que ses propres notifications
router.patch("/:id/read", asyncHandler(async (req, res) => {
  const item = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { isRead: true },
    { new: true }
  );
  if (!item) throw new AppError("Notification introuvable", 404);
  res.json(item);
}));
module.exports = router;