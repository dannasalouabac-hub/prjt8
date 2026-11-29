function errorHandler(err, req, res, next) {
  let status = err.statusCode || err.status || 500;
  let message = err.message;
  if (err.name === "CastError") {
    status = 400;
    message = "Identifiant invalide";
  } else if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  } else if (err.code === 11000) {
    status = 409;
    message = "Cet enregistrement existe déjà";
  } else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "JSON invalide";
  }
  if (status === 500) {
    console.error(err);
    message = "Erreur serveur";
  }
  res.status(status).json({ message });
}
function notFound(req, res) {
  res.status(404).json({ message: "Route introuvable : " + req.method + " " + req.originalUrl });
}
module.exports = { errorHandler, notFound };