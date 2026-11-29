const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middlewares/auth");
const ctrl = require("../controllers/userController");
// Toutes les routes exigent un token d’administrateur
router.use(protect, authorize("admin"));
router.get("/", ctrl.getUsers);
router.get("/:id", ctrl.getUserById);
router.post("/", ctrl.createUser);
router.put("/:id", ctrl.updateUser);
router.patch("/:id/password", ctrl.resetPassword);
router.delete("/:id", ctrl.deleteUser);
module.exports = router;