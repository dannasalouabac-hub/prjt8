// Transmet automatiquement les erreurs des fonctions async à next()
module.exports = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);