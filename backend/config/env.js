const REQUIRED = ["MONGO_URI", "JWT_SECRET"];
function checkEnv() {
  const missing = REQUIRED.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error("Variables d’environnement manquantes : " + missing.join(", "));
  }
}
module.exports = checkEnv;