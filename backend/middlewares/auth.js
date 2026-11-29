const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
// 401 : non authentifié (token absent, invalide ou compte désactivé)
const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) throw new AppError("Token manquant", 401);
  let decoded;
  try {
    decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
  } catch {
    throw new AppError("Token invalide ou expiré", 401);
  }
  const user = await User.findById(decoded.id);
  if (!user || !user.isActive) throw new AppError("Compte introuvable ou désactivé", 401);
  req.user = user;
  next();
});
// 403 : identifié, mais rôle insuffisant
const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new AppError("Accès interdit", 403));
  }
  next();
};
module.exports = { protect, authorize };
