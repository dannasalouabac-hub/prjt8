const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
// L’inscription publique crée toujours un compte étudiant
exports.register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  if (!firstName || !lastName || !email || !password) {
    throw new AppError("Champs obligatoires manquants", 400);
  }
  if (typeof password !== "string" || password.length < 8) {
    throw new AppError("Le mot de passe doit contenir au moins 8 caractères", 400);
  }
  const normalizedEmail = String(email).trim().toLowerCase();
  if (await User.exists({ email: normalizedEmail })) {
    throw new AppError("Email déjà utilisé", 409);
  }
  const user = await User.create({
    firstName,
    lastName,
    email: normalizedEmail,
    password: await bcrypt.hash(password, 10),
    role: "student"
  });
  res.status(201).json({ message: "Compte créé", user });
});
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== "string" || typeof password !== "string") {
    throw new AppError("Email et mot de passe requis", 400);
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  const valid = user && user.isActive && (await bcrypt.compare(password, user.password));
  if (!valid) throw new AppError("Identifiants incorrects", 401);
  res.json({ token: generateToken(user), user });
});
exports.me = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});
