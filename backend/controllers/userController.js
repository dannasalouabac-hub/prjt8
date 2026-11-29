const bcrypt = require("bcryptjs");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
// Liste blanche : seuls ces champs peuvent venir du client
const EDITABLE_FIELDS = [
  "firstName", "lastName", "email", "phone", "role", "isActive",
  "studentProfile", "teacherProfile"
];
function pickFields(body) {
  return Object.fromEntries(
    Object.entries(body).filter(([key]) => EDITABLE_FIELDS.includes(key))
  );
}
exports.getUsers = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  res.json(await User.find(filter).sort({ lastName: 1 }));
});
exports.getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError("Utilisateur introuvable", 404);
  res.json(user);
});
exports.createUser = asyncHandler(async (req, res) => {
  const { password } = req.body;
  const data = pickFields(req.body);
  if (!data.firstName || !data.lastName || !data.email || !password || !data.role) {
    throw new AppError("Champs obligatoires manquants", 400);
  }
  data.email = String(data.email).trim().toLowerCase();
  if (await User.exists({ email: data.email })) throw new AppError("Email déjà utilisé", 409);
  data.password = await bcrypt.hash(password, 10);
  const user = await User.create(data);
  res.status(201).json(user);
});
exports.updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    pickFields(req.body),
     { new: true, runValidators: true }
  );
  if (!user) throw new AppError("Utilisateur introuvable", 404);
  res.json(user);
});
// Seule route qui modifie le mot de passe : il est toujours haché
exports.resetPassword = asyncHandler(async (req, res) => {
  const { password } = req.body;
  if (typeof password !== "string" || password.length < 8) {
    throw new AppError("Mot de passe trop court (8 caractères minimum)", 400);
  }
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { password: await bcrypt.hash(password, 10) }
  );
  if (!user) throw new AppError("Utilisateur introuvable", 404);
  res.json({ message: "Mot de passe mis à jour" });
});
exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw new AppError("Utilisateur introuvable", 404);
  res.json({ message: "Utilisateur supprimé" });
});